import React from 'react';
import { HistoryItem } from '../types';
import { DownloadIcon, SparkleIcon, UpscaleIcon } from './icons';

type ResultPanelProps = {
  generatedImage: string | null;
  isLoading: boolean;
  history: HistoryItem[];
  showHistory: boolean;
  onHistoryItemClick: (item: HistoryItem) => void;
  onUpscale: () => void;
  isUpscaling: boolean;
};

const ResultPanel: React.FC<ResultPanelProps> = ({ generatedImage, isLoading, history, showHistory, onHistoryItemClick, onUpscale, isUpscaling }) => {

  const downloadImage = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `ai-product-image-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  if (showHistory) {
      return (
          <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl flex flex-col gap-4 overflow-y-auto h-full">
              <h2 className="text-xl font-bold text-white">History</h2>
              {history.length === 0 ? (
                  <div className="flex-grow flex items-center justify-center text-gray-400">
                      <p>Your generated images will appear here.</p>
                  </div>
              ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {history.map(item => (
                          <div key={item.id} className="group relative cursor-pointer" onClick={() => onHistoryItemClick(item)}>
                              <img src={item.generatedImage} alt="Generated scene from history" className="aspect-square w-full rounded-lg object-cover" />
                               <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
                                  <p className="text-xs text-white text-center">Reuse Prompt</p>
                              </div>
                          </div>
                      ))}
                  </div>
              )}
          </div>
      );
  }

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl flex flex-col items-center justify-center h-full">
      {isLoading ? (
        <div className="text-center">
          <SparkleIcon className="w-16 h-16 text-indigo-400 mx-auto animate-pulse" />
          <h3 className="mt-4 text-lg font-semibold text-white">Generating your scene...</h3>
          <p className="text-sm text-gray-400 mt-1">The AI is working its magic. This can take a moment.</p>
        </div>
      ) : generatedImage ? (
        <div className="w-full h-full flex flex-col">
          <div className="flex-grow relative rounded-lg overflow-hidden">
             <img src={generatedImage} alt="AI generated scene" className="w-full h-full object-contain" />
          </div>
          <div className="mt-4 flex gap-2">
            <button
                onClick={downloadImage}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-500 transition-colors"
            >
                <DownloadIcon className="w-5 h-5" />
                <span>Download</span>
            </button>
            <button
                onClick={onUpscale}
                disabled={isUpscaling || isLoading}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-500 disabled:bg-gray-500 transition-colors"
            >
                {isUpscaling ? (
                <>
                    <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
                    <span>Upscaling...</span>
                </>
                ) : (
                <>
                    <UpscaleIcon className="w-5 h-5" />
                    <span>Upscale</span>
                </>
                )}
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center text-gray-400">
          <SparkleIcon className="w-16 h-16 mx-auto" />
          <h3 className="mt-4 text-lg font-semibold">Your masterpiece awaits</h3>
          <p className="text-sm mt-1">The generated image will appear here.</p>
        </div>
      )}
    </div>
  );
};

export default ResultPanel;