import React, { useState, useCallback, ChangeEvent, useMemo } from 'react';
import ControlPanel from './components/ControlPanel';
import EditorCanvas from './components/EditorCanvas';
import ResultPanel from './components/ResultPanel';
import { Prompt, ProductTransform, HistoryItem, AppMode, ProductEditorMode, AspectRatio } from './types';
import { removeBackground, generateScene, editImage, generateImageFromText, generateSceneFromReference, upscaleImage } from './services/geminiService';
import { ASPECT_RATIOS } from './constants';

const fileToBase64 = (file: File): Promise<{ base64: string; mimeType: string }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const [header, data] = result.split(',');
      const mimeType = header.match(/:(.*?);/)?.[1] || 'application/octet-stream';
      resolve({ base64: data, mimeType });
    };
    reader.onerror = error => reject(error);
  });
};

const getCompositeImage = async (
  productImage: string,
  transform: ProductTransform,
  aspectRatioData: AspectRatio
): Promise<string> => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error("Could not create canvas context");

    canvas.width = aspectRatioData.width;
    canvas.height = aspectRatioData.height;

    const img = new Image();
    img.src = productImage;
    await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
    });

    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.translate(transform.x, transform.y);
    ctx.scale(transform.scale, transform.scale);
    ctx.drawImage(img, -img.width / 2, -img.height / 2);

    return canvas.toDataURL('image/png').split(',')[1];
};


function App() {
  const [mode, setMode] = useState<AppMode>('productEditor');
  const [productEditorMode, setProductEditorMode] = useState<ProductEditorMode>('scene');
  
  const [scenePrompt, setScenePrompt] = useState<Prompt>({ scene: '', lighting: '', style: '', elements: '' });
  const [imageEditingPrompt, setImageEditingPrompt] = useState<string>('');
  const [imageGenerationPrompt, setImageGenerationPrompt] = useState<string>('');
  
  const [productImage, setProductImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState({ removeBg: false, generate: false, suggestPrompt: false, upscale: false });
  const [error, setError] = useState<string | null>(null);
  const [activeAspectRatio, setActiveAspectRatio] = useState<string>('1:1');
  const [transform, setTransform] = useState<ProductTransform>({ x: 0, y: 0, scale: 1 });
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const activeAspectRatioData = useMemo(() => {
    return ASPECT_RATIOS.find(r => r.value === activeAspectRatio) || ASPECT_RATIOS[0];
  }, [activeAspectRatio]);

  const handleImageUpload = useCallback(async (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setProductImage(null);
      setGeneratedImage(null);
      setError(null);
      setIsLoading({ removeBg: true, generate: false, suggestPrompt: false, upscale: false });
      
      try {
        const { base64, mimeType } = await fileToBase64(file);
        const transparentBgBase64 = await removeBackground(base64, mimeType);
        setProductImage(`data:image/png;base64,${transparentBgBase64}`);
      } catch (err: any) {
        setError(err.message || 'An unknown error occurred');
      } finally {
        setIsLoading(prev => ({...prev, removeBg: false }));
      }
    }
  }, []);

  const handleReferenceImageUpload = useCallback(async (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        
        if (!productImage) {
            setError("Please upload a product image first before generating a scene from a reference.");
            e.target.value = '';
            return;
        }
        
        setError(null);
        setIsLoading(prev => ({ ...prev, generate: true, suggestPrompt: true }));

        try {
            const compositeProductImageBase64 = await getCompositeImage(productImage, transform, activeAspectRatioData);
            const { base64: referenceImageBase64, mimeType: referenceMimeType } = await fileToBase64(file);
            
            const resultBase64 = await generateSceneFromReference(
                compositeProductImageBase64, 
                referenceImageBase64, 
                referenceMimeType
            );

            const resultDataUrl = `data:image/png;base64,${resultBase64}`;
            setGeneratedImage(resultDataUrl);
            
            const newHistoryItem: HistoryItem = {
                id: crypto.randomUUID(),
                prompt: { scene: `Scene from reference: ${file.name}`, lighting: '', style: '', elements: '' },
                mode: 'scene',
                productImage,
                generatedImage: resultDataUrl,
                timestamp: new Date().toISOString(),
                aspectRatio: activeAspectRatio,
            };
            setHistory(prev => [newHistoryItem, ...prev]);
            setShowHistory(false);
            setScenePrompt({ scene: '', lighting: '', style: '', elements: '' });

        } catch (err: any) {
            setError(err.message || 'An unknown error occurred while generating from reference image.');
        } finally {
            setIsLoading(prev => ({ ...prev, generate: false, suggestPrompt: false }));
            e.target.value = '';
        }
    }
  }, [productImage, activeAspectRatio, activeAspectRatioData, transform]);

  const handleGenerate = useCallback(async () => {
    setError(null);
    setIsLoading(prev => ({ ...prev, generate: true }));

    try {
      let resultBase64: string;
      let newHistoryItem: HistoryItem;

      if (mode === 'imageGenerator') {
        if (!imageGenerationPrompt.trim()) throw new Error("Please enter a prompt to generate an image.");
        resultBase64 = await generateImageFromText(imageGenerationPrompt, activeAspectRatio);
        newHistoryItem = {
          id: crypto.randomUUID(),
          prompt: imageGenerationPrompt,
          mode: 'generate',
          generatedImage: `data:image/png;base64,${resultBase64}`,
          timestamp: new Date().toISOString(),
          aspectRatio: activeAspectRatio
        };
      } else {
        if (!productImage) throw new Error("Please upload a product image first.");
        
        const compositeImageBase64 = await getCompositeImage(productImage, transform, activeAspectRatioData);
        
        if (productEditorMode === 'scene') {
          const fullPrompt = `${scenePrompt.scene}. Lighting should be ${scenePrompt.lighting}. The photographic style is ${scenePrompt.style}. ${scenePrompt.elements}`;
          if (!scenePrompt.scene.trim()) throw new Error("Please describe the scene and setting.");
          resultBase64 = await generateScene(compositeImageBase64, fullPrompt);
          newHistoryItem = {
            id: crypto.randomUUID(), prompt: scenePrompt, mode: 'scene', productImage,
            generatedImage: `data:image/png;base64,${resultBase64}`,
            timestamp: new Date().toISOString(), aspectRatio: activeAspectRatio,
          };
        } else { // 'edit' mode
          if (!imageEditingPrompt.trim()) throw new Error("Please enter an editing instruction.");
          resultBase64 = await editImage(compositeImageBase64, imageEditingPrompt);
          newHistoryItem = {
            id: crypto.randomUUID(), prompt: imageEditingPrompt, mode: 'edit', productImage,
            generatedImage: `data:image/png;base64,${resultBase64}`,
            timestamp: new Date().toISOString(), aspectRatio: activeAspectRatio,
          };
        }
      }
      
      const resultDataUrl = `data:image/png;base64,${resultBase64}`;
      setGeneratedImage(resultDataUrl);
      setHistory(prev => [{ ...newHistoryItem, generatedImage: resultDataUrl }, ...prev]);
      setShowHistory(false);

    } catch (err: any) {
        setError(err.message || 'An unknown error occurred during generation.');
    } finally {
        setIsLoading(prev => ({ ...prev, generate: false }));
    }

  }, [
    mode, productEditorMode, productImage, scenePrompt, imageEditingPrompt, imageGenerationPrompt, 
    activeAspectRatioData, transform, activeAspectRatio
  ]);
  
  const handleHistoryClick = (item: HistoryItem) => {
    setGeneratedImage(item.generatedImage);
    setProductImage(item.productImage || null);
    setActiveAspectRatio(item.aspectRatio);

    if (item.mode === 'generate') {
      setMode('imageGenerator');
      setImageGenerationPrompt(item.prompt as string);
    } else {
      setMode('productEditor');
      if (item.mode === 'scene') {
        setProductEditorMode('scene');
        setScenePrompt(item.prompt as Prompt);
      } else {
        setProductEditorMode('edit');
        setImageEditingPrompt(item.prompt as string);
      }
    }
    setShowHistory(false);
  };

  const handleUpscale = useCallback(async () => {
    if (!generatedImage) {
      setError("No image to upscale.");
      return;
    }
    setError(null);
    setIsLoading(prev => ({ ...prev, upscale: true }));
    try {
      const pureBase64 = generatedImage.split(',')[1];
      if (!pureBase64) throw new Error("Invalid image format.");
      
      const upscaledBase64 = await upscaleImage(pureBase64);
      const resultDataUrl = `data:image/png;base64,${upscaledBase64}`;
      setGeneratedImage(resultDataUrl);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred during upscaling.');
    } finally {
      setIsLoading(prev => ({ ...prev, upscale: false }));
    }
  }, [generatedImage]);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 flex flex-col">
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-4 h-[calc(100vh-2rem)]">
        <div className="lg:col-span-3 h-full">
            <ControlPanel
              scenePrompt={scenePrompt}
              setScenePrompt={setScenePrompt}
              imageEditingPrompt={imageEditingPrompt}
              setImageEditingPrompt={setImageEditingPrompt}
              imageGenerationPrompt={imageGenerationPrompt}
              setImageGenerationPrompt={setImageGenerationPrompt}
              handleImageUpload={handleImageUpload}
              handleReferenceImageUpload={handleReferenceImageUpload}
              handleGenerate={handleGenerate}
              isGenerating={isLoading.generate}
              isSuggesting={isLoading.suggestPrompt}
              activeAspectRatio={activeAspectRatio}
              setActiveAspectRatio={setActiveAspectRatio}
              toggleHistory={() => setShowHistory(!showHistory)}
              mode={mode}
              setMode={setMode}
              productEditorMode={productEditorMode}
              setProductEditorMode={setProductEditorMode}
            />
        </div>
        
        {mode === 'productEditor' ? (
          <>
            <div className="lg:col-span-6 h-full">
                <EditorCanvas 
                  productImage={productImage} 
                  aspectRatio={activeAspectRatioData}
                  isLoading={isLoading.removeBg}
                  transform={transform}
                  setTransform={setTransform}
                />
            </div>
            <div className="lg:col-span-3 h-full">
                <ResultPanel
                    generatedImage={generatedImage}
                    isLoading={isLoading.generate}
                    history={history}
                    showHistory={showHistory}
                    onHistoryItemClick={handleHistoryClick}
                    onUpscale={handleUpscale}
                    isUpscaling={isLoading.upscale}
                />
            </div>
          </>
        ) : (
          <div className="lg:col-span-9 h-full">
             <ResultPanel
                generatedImage={generatedImage}
                isLoading={isLoading.generate}
                history={history}
                showHistory={showHistory}
                onHistoryItemClick={handleHistoryClick}
                onUpscale={handleUpscale}
                isUpscaling={isLoading.upscale}
            />
          </div>
        )}

      </main>
      {error && (
        <div className="fixed bottom-4 right-4 bg-red-600 text-white p-4 rounded-lg shadow-lg z-50">
          <p><strong>Error:</strong> {error}</p>
          <button onClick={() => setError(null)} className="absolute top-1 right-2 text-xl font-bold">&times;</button>
        </div>
      )}
    </div>
  );
}

export default App;