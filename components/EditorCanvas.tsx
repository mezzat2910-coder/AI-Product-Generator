
import React, { useState, useRef, useEffect, MouseEvent } from 'react';
import { AspectRatio, ProductTransform } from '../types';
import { UploadIcon, ZoomInIcon, ZoomOutIcon } from './icons';

type EditorCanvasProps = {
  productImage: string | null;
  aspectRatio: AspectRatio;
  isLoading: boolean;
  transform: ProductTransform;
  setTransform: React.Dispatch<React.SetStateAction<ProductTransform>>;
};

const EditorCanvas: React.FC<EditorCanvasProps> = ({ productImage, aspectRatio, isLoading, transform, setTransform }) => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const productRef = useRef<HTMLImageElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Reset transform when image or aspect ratio changes
    setTransform({ x: 0, y: 0, scale: 1 });
  }, [productImage, aspectRatio, setTransform]);

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (!productRef.current) return;
    setIsDragging(true);
    setDragStart({
      x: e.clientX - transform.x,
      y: e.clientY - transform.y,
    });
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !canvasRef.current) return;
    const newX = e.clientX - dragStart.x;
    const newY = e.clientY - dragStart.y;
    setTransform(prev => ({ ...prev, x: newX, y: newY }));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleZoom = (amount: number) => {
    setTransform(prev => ({
      ...prev,
      scale: Math.max(0.1, Math.min(3, prev.scale + amount))
    }));
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const scaleAmount = e.deltaY > 0 ? -0.1 : 0.1;
    handleZoom(scaleAmount);
  };

  return (
    <div className="w-full h-full flex items-center justify-center p-4 md:p-8 bg-gray-900/30 rounded-2xl">
      <div 
        ref={canvasRef}
        className="relative bg-black/20 overflow-hidden shadow-2xl rounded-lg"
        style={{ aspectRatio: `${aspectRatio.width} / ${aspectRatio.height}`, width: '100%', maxWidth: '80vh' }}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        onWheel={handleWheel}
      >
        {isLoading && (
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-20">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto border-4 border-t-transparent border-indigo-500 rounded-full animate-spin"></div>
              <p className="mt-4 text-white font-semibold">Removing Background...</p>
            </div>
          </div>
        )}
        {!productImage && !isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500">
            <UploadIcon className="w-16 h-16" />
            <p className="mt-4 font-medium">Upload an image to start</p>
          </div>
        )}
        {productImage && (
          <div
            className="absolute"
            style={{
              top: '50%',
              left: '50%',
              transform: `translate(-50%, -50%) translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
              cursor: isDragging ? 'grabbing' : 'grab',
            }}
            onMouseDown={handleMouseDown}
          >
            <img
              ref={productRef}
              src={productImage}
              alt="Product with background removed"
              className="max-w-full max-h-full object-contain pointer-events-none"
              style={{ width: `${(aspectRatio.width / 2)}px` }}
            />
          </div>
        )}
        <div className="absolute bottom-4 right-4 flex items-center gap-2 z-10">
          <button 
            onClick={() => handleZoom(-0.1)} 
            className="p-2 rounded-full bg-black/50 text-white hover:bg-black/75 transition-colors"
            aria-label="Zoom out"
            title="Zoom Out"
          >
            <ZoomOutIcon className="w-5 h-5" />
          </button>
          <button 
            onClick={() => handleZoom(0.1)} 
            className="p-2 rounded-full bg-black/50 text-white hover:bg-black/75 transition-colors"
            aria-label="Zoom in"
            title="Zoom In"
          >
            <ZoomInIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditorCanvas;