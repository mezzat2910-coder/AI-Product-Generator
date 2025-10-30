import React from 'react';

export interface Prompt {
  scene: string;
  lighting: string;
  style: string;
  elements: string;
}

export interface AspectRatio {
  name: string;
  value: string;
  width: number;
  height: number;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement;
}

export interface StyleTemplate {
  name: string;
  prompt: Prompt;
}

export interface PromptTemplateCategory {
  name: string;
  value: string;
}

export interface PromptTemplates {
  scene: PromptTemplateCategory[];
  lighting: PromptTemplateCategory[];
  style: PromptTemplateCategory[];
  elements: PromptTemplateCategory[];
}

export interface ProductTransform {
  x: number;
  y: number;
  scale: number;
}

export interface HistoryItem {
  id: string;
  prompt: Prompt | string;
  mode: 'scene' | 'edit' | 'generate';
  generatedImage: string;
  productImage?: string;
  timestamp: string;
  aspectRatio: string;
}

export type AppMode = 'productEditor' | 'imageGenerator';
export type ProductEditorMode = 'scene' | 'edit';