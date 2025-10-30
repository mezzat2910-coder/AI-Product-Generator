import React, { ChangeEvent } from 'react';
import { Prompt, StyleTemplate, AppMode, ProductEditorMode } from '../types';
import { UploadIcon, SparkleIcon, HistoryIcon, ImageIcon, PencilIcon } from './icons';
import { ASPECT_RATIOS, STYLE_TEMPLATES, PROMPT_TEMPLATES } from '../constants';

type ControlPanelProps = {
  scenePrompt: Prompt;
  setScenePrompt: React.Dispatch<React.SetStateAction<Prompt>>;
  imageEditingPrompt: string;
  setImageEditingPrompt: (value: string) => void;
  imageGenerationPrompt: string;
  setImageGenerationPrompt: (value: string) => void;
  handleImageUpload: (e: ChangeEvent<HTMLInputElement>) => void;
  handleReferenceImageUpload: (e: ChangeEvent<HTMLInputElement>) => void;
  handleGenerate: () => void;
  isGenerating: boolean;
  isSuggesting: boolean;
  activeAspectRatio: string;
  setActiveAspectRatio: (value: string) => void;
  toggleHistory: () => void;
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  productEditorMode: ProductEditorMode;
  setProductEditorMode: (mode: ProductEditorMode) => void;
};

const TabButton: React.FC<{ isActive: boolean, onClick: () => void, children: React.ReactNode }> = ({ isActive, onClick, children }) => (
  <button
    onClick={onClick}
    className={`w-full px-4 py-2 text-sm font-semibold rounded-md transition-colors ${isActive ? 'bg-indigo-600 text-white' : 'bg-gray-700/50 hover:bg-gray-600/50'}`}
  >
    {children}
  </button>
);

const SubTabButton: React.FC<{ isActive: boolean, onClick: () => void, children: React.ReactNode }> = ({ isActive, onClick, children }) => (
  <button
    onClick={onClick}
    className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold rounded-md transition-colors ${isActive ? 'bg-indigo-600/30 text-indigo-300' : 'bg-gray-900/30 hover:bg-gray-800/50 text-gray-400'}`}
  >
    {children}
  </button>
);


const ControlPanel: React.FC<ControlPanelProps> = (props) => {
  const {
    scenePrompt, setScenePrompt, imageEditingPrompt, setImageEditingPrompt, 
    imageGenerationPrompt, setImageGenerationPrompt, handleImageUpload, handleReferenceImageUpload, 
    handleGenerate, isGenerating, isSuggesting, activeAspectRatio, setActiveAspectRatio,
    toggleHistory, mode, setMode, productEditorMode, setProductEditorMode
  } = props;

  const handlePromptChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setScenePrompt(prev => ({ ...prev, [name]: value }));
  };
  
  const applyTemplate = (template: StyleTemplate) => {
    setScenePrompt(template.prompt);
  };
  
  const handleTemplateSelect = (name: string, value: string) => {
    setScenePrompt(prev => ({ ...prev, [name]: value }));
  };

  const getButtonText = () => {
    if (mode === 'imageGenerator') return 'Generate Image';
    if (productEditorMode === 'scene') return 'Generate Scene';
    return 'Apply Edit';
  }

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-2xl flex flex-col gap-4 overflow-y-auto h-full">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-white">AI Studio</h2>
         <button
          onClick={toggleHistory}
          className="p-2 rounded-full bg-gray-700/50 hover:bg-gray-600/50 transition-colors"
          title="Toggle History"
        >
          <HistoryIcon className="w-6 h-6" />
        </button>
      </div>

      <div className="flex gap-2 bg-gray-900/50 p-1 rounded-lg">
        <TabButton isActive={mode === 'productEditor'} onClick={() => setMode('productEditor')}>Product Studio</TabButton>
        <TabButton isActive={mode === 'imageGenerator'} onClick={() => setMode('imageGenerator')}>Image Generation</TabButton>
      </div>

      <div className="flex flex-col gap-4 flex-grow">
        {mode === 'productEditor' && (
          <>
            <div>
              <label htmlFor="file-upload" className="cursor-pointer w-full flex items-center justify-center gap-3 px-4 py-3 border-2 border-dashed border-gray-600 rounded-lg hover:border-indigo-500 hover:bg-gray-700/50 transition-all">
                <UploadIcon className="w-6 h-6 text-gray-400" />
                <span className="text-sm font-medium">Upload Product Image</span>
              </label>
              <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleImageUpload} accept="image/*" />
            </div>

            <div className="flex gap-2 bg-gray-900/50 p-1 rounded-lg">
              <SubTabButton isActive={productEditorMode === 'scene'} onClick={() => setProductEditorMode('scene')}>
                <SparkleIcon className="w-4 h-4" /> Generate Scene
              </SubTabButton>
              <SubTabButton isActive={productEditorMode === 'edit'} onClick={() => setProductEditorMode('edit')}>
                <PencilIcon className="w-4 h-4" /> Edit Image
              </SubTabButton>
            </div>
            
            {productEditorMode === 'scene' ? (
              <>
                <div>
                  <label htmlFor="ref-image-upload" className={`cursor-pointer w-full flex items-center justify-center gap-3 px-4 py-2 border border-gray-600 rounded-lg transition-all ${isSuggesting ? 'bg-gray-700/50 text-gray-400' : 'hover:border-indigo-500 hover:bg-gray-700/50'}`}>
                    {isSuggesting ? (<><div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div><span>Generating...</span></>) 
                    : (<><ImageIcon className="w-5 h-5 text-gray-400" /><span className="text-sm font-medium">Generate Scene from Image</span></>)}
                  </label>
                  <input id="ref-image-upload" name="ref-image-upload" type="file" className="sr-only" onChange={handleReferenceImageUpload} accept="image/*" disabled={isSuggesting} />
                </div>
                 <div>
                  <h3 className="text-sm font-semibold mb-2 text-gray-300">Style Templates</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {STYLE_TEMPLATES.map(template => (
                      <button key={template.name} onClick={() => applyTemplate(template)} className="text-xs text-center p-2 bg-gray-700/50 rounded-md hover:bg-indigo-600 transition-colors">
                        {template.name}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <PromptTextarea name="scene" label="The Scene & Setting" value={scenePrompt.scene} onChange={handlePromptChange} placeholder="e.g., A minimalist white marble countertop..." templates={PROMPT_TEMPLATES.scene} onTemplateSelect={handleTemplateSelect} />
                  <PromptTextarea name="lighting" label="Lighting & Mood" value={scenePrompt.lighting} onChange={handlePromptChange} placeholder="e.g., Dramatic studio lighting..." templates={PROMPT_TEMPLATES.lighting} onTemplateSelect={handleTemplateSelect} />
                  <PromptTextarea name="style" label="Photographic Style" value={scenePrompt.style} onChange={handlePromptChange} placeholder="e.g., High-detail macro shot..." templates={PROMPT_TEMPLATES.style} onTemplateSelect={handleTemplateSelect} />
                  <PromptTextarea name="elements" label="Supporting Elements (Optional)" value={scenePrompt.elements} onChange={handlePromptChange} placeholder="e.g., Scattered rose petals..." templates={PROMPT_TEMPLATES.elements} onTemplateSelect={handleTemplateSelect} />
                </div>
              </>
            ) : (
                <PromptTextarea name="editPrompt" label="Edit Instruction" value={imageEditingPrompt} onChange={(e) => setImageEditingPrompt(e.target.value)} placeholder="e.g., Add a retro filter, make the background blue, add a reflection..." rows={5}/>
            )}
          </>
        )}
        
        {mode === 'imageGenerator' && (
          <PromptTextarea name="generatePrompt" label="Prompt" value={imageGenerationPrompt} onChange={(e) => setImageGenerationPrompt(e.target.value)} placeholder="A robot holding a red skateboard..." rows={8}/>
        )}

        <div>
            <h3 className="text-sm font-semibold mb-2 text-gray-300">Aspect Ratio</h3>
            <div className="grid grid-cols-5 gap-2">
                {ASPECT_RATIOS.map((ratio) => (
                    <button
                        key={ratio.name}
                        onClick={() => setActiveAspectRatio(ratio.value)}
                        className={`flex flex-col items-center p-2 rounded-lg transition-colors ${activeAspectRatio === ratio.value ? 'bg-indigo-600 text-white' : 'bg-gray-700/50 hover:bg-gray-600/50'}`}
                        title={ratio.name}
                    >
                        <ratio.icon className="w-5 h-5 mb-1" />
                        <span className="text-xs">{ratio.value}</span>
                    </button>
                ))}
            </div>
        </div>
      </div>

      <button
        onClick={handleGenerate}
        disabled={isGenerating || isSuggesting}
        className="w-full mt-auto flex items-center justify-center gap-2 px-4 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-500 disabled:bg-gray-500 transition-all transform hover:scale-105"
      >
        {isGenerating ? (<><div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div><span>Generating...</span></>) 
        : (<><SparkleIcon className="w-5 h-5" /><span>{getButtonText()}</span></>)}
      </button>
    </div>
  );
};

interface PromptTextareaProps {
  name: string;
  label: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLTextAreaElement> | ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  rows?: number;
  templates?: { name: string; value: string; }[];
  onTemplateSelect?: (name: string, value: string) => void;
}

const PromptTextarea: React.FC<PromptTextareaProps> = ({ name, label, value, onChange, placeholder, rows=2, templates, onTemplateSelect }) => (
  <div>
    <div className="flex justify-between items-center mb-1">
      <label htmlFor={name} className="block text-sm font-semibold text-gray-300">{label}</label>
      {templates && onTemplateSelect && (
        <select
          value=""
          onChange={(e) => {
            if (e.target.value) {
              onTemplateSelect(name, e.target.value)
            }
          }}
          className="text-xs bg-gray-700/50 border border-gray-600 rounded-md p-1 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-gray-300 max-w-[50%]"
        >
          <option value="">Select Template...</option>
          {templates.map(template => (
            <option key={template.name} value={template.value}>{template.name}</option>
          ))}
        </select>
      )}
    </div>
    <textarea
      id={name}
      name={name}
      value={value}
      onChange={onChange as (e: ChangeEvent<HTMLTextAreaElement>) => void}
      placeholder={placeholder}
      rows={rows}
      className="w-full bg-gray-900/50 border border-gray-700 rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
    />
  </div>
);

export default ControlPanel;