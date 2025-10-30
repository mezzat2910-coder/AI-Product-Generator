import { GoogleGenAI, Modality, Type } from "@google/genai";
import imglyRemoveBackground from '@imgly/background-removal';
import { Prompt } from '../types';

const getGoogleGenAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const fileToGenerativePart = (base64Data: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64Data,
      mimeType,
    },
  };
};

export const removeBackground = async (imageFile: File): Promise<string> => {
  try {
    const blob = await imglyRemoveBackground(imageFile);
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            const result = reader.result as string;
            const data = result.split(',')[1];
            resolve(data);
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
  } catch (error) {
    console.error("Error removing background:", error);
    throw new Error("Failed to remove background. The image format might not be supported or an unexpected error occurred.");
  }
};

export const editImage = async (imageBase64: string, prompt: string): Promise<string> => {
  try {
    const ai = getGoogleGenAI();
    const imagePart = fileToGenerativePart(imageBase64, 'image/png');
    const result = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                imagePart,
                { text: prompt }
            ]
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });
    
    for (const part of result.candidates[0].content.parts) {
        if (part.inlineData) {
            return part.inlineData.data;
        }
    }
    throw new Error('No image data found in response.');
  } catch (error) {
    console.error("Error editing image:", error);
    throw new Error("Failed to edit the image. The model may have content restrictions. Please adjust your prompt and try again.");
  }
};

export const generateScene = async (productImageBase64: string, prompt: string): Promise<string> => {
  try {
    const ai = getGoogleGenAI();
    const imagePart = fileToGenerativePart(productImageBase64, 'image/png');
    const result = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                imagePart,
                { text: prompt }
            ]
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });
    
    for (const part of result.candidates[0].content.parts) {
        if (part.inlineData) {
            return part.inlineData.data;
        }
    }
    throw new Error('No image data found in response.');
  } catch (error) {
    console.error("Error generating scene:", error);
    throw new Error("Failed to generate the scene. The model may have content restrictions. Please adjust your prompt and try again.");
  }
};

export const generateSceneFromReference = async (
  productImageBase64: string, 
  referenceImageBase64: string, 
  referenceMimeType: string
): Promise<string> => {
  try {
    const ai = getGoogleGenAI();
    const productPart = fileToGenerativePart(productImageBase64, 'image/png');
    const referencePart = fileToGenerativePart(referenceImageBase64, referenceMimeType);
    const result = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                productPart,
                referencePart,
                { text: 'This is an inpainting task. The second image is the reference scene, which may contain an existing product. Replace any existing product in the second image with the product from the first image. The new product should be placed in a similar position and orientation. If there is no product in the reference scene, place the new product in the most logical position. The final image should seamlessly integrate the new product, matching the lighting, shadows, perspective, and overall style of the reference scene.' }
            ]
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });

    for (const part of result.candidates[0].content.parts) {
        if (part.inlineData) {
            return part.inlineData.data;
        }
    }
    throw new Error('No image data found in response.');
  } catch (error) {
    console.error("Error generating scene from reference:", error);
    throw new Error("Failed to generate the scene from the reference image. The model may have content restrictions.");
  }
};

export const generateImageFromText = async (prompt: string, aspectRatio: string): Promise<string> => {
    try {
        const ai = getGoogleGenAI();
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/png',
                aspectRatio: aspectRatio as "1:1" | "3:4" | "4:3" | "9:16" | "16:9",
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            return base64ImageBytes;
        }
        
        throw new Error('No image was generated.');

    } catch (error) {
        console.error("Error generating image from text:", error);
        throw new Error("Failed to generate image. Please check your prompt and API key and try again.");
    }
}

export const suggestPromptFromImage = async (imageBase64: string, mimeType: string): Promise<Prompt> => {
    try {
        const ai = getGoogleGenAI();
        const imagePart = fileToGenerativePart(imageBase64, mimeType);
        const textPart = {
            text: `Analyze this image and describe it as a scene for a product photoshoot. Provide a detailed description covering four aspects:
1.  **The Scene & Setting**: What is the environment, surface, and background?
2.  **Lighting & Mood**: What is the quality and style of light? What mood does it create?
3.  **Photographic Style**: What is the camera perspective, focus, and overall style (e.g., macro, lifestyle, studio shot)?
4.  **Supporting Elements**: Are there any additional objects, props, or details in the scene?

Your response must be a valid JSON object with four keys: "scene", "lighting", "style", and "elements".`
        };

        const result = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [imagePart, textPart] },
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        scene: { type: Type.STRING },
                        lighting: { type: Type.STRING },
                        style: { type: Type.STRING },
                        elements: { type: Type.STRING }
                    },
                    required: ["scene", "lighting", "style", "elements"]
                },
            },
        });

        const jsonString = result.text.trim();
        const suggestedPrompt = JSON.parse(jsonString) as Prompt;
        return suggestedPrompt;

    } catch (error) {
        console.error("Error suggesting prompt:", error);
        throw new Error("Failed to suggest prompt from image. The model might be unable to analyze this image.");
    }
};

export const upscaleImage = async (imageBase64: string): Promise<string> => {
  try {
    const ai = getGoogleGenAI();
    const imagePart = fileToGenerativePart(imageBase64, 'image/png');
    const result = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                imagePart,
                { text: 'Upscale this image to 2x its original resolution, significantly enhancing its details and sharpness. The content and style must remain identical to the original. Produce a high-resolution, photorealistic result.' }
            ]
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });
    
    for (const part of result.candidates[0].content.parts) {
        if (part.inlineData) {
            return part.inlineData.data;
        }
    }
    throw new Error('No image data found in upscale response.');
  } catch (error) {
    console.error("Error upscaling image:", error);
    throw new Error("Failed to upscale the image. Please try again later.");
  }
};