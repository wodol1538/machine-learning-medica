import React, { useState, useEffect } from 'react';
import { Loader2, Image as ImageIcon, RefreshCw } from 'lucide-react';
import { getAI, MODELS } from '../../core/api';
import { cn } from '../../lib/utils';

export function MedicalVisualizer({ prompt, title }: { prompt: string, title?: string }) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateImage = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const ai = getAI();
      const response = await ai.models.generateContent({
        model: MODELS.IMAGE,
        contents: { parts: [{ text: prompt }] },
      });

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          setImageUrl(`data:image/png;base64,${part.inlineData.data}`);
          return;
        }
      }
      throw new Error("No image data received");
    } catch (err) {
      console.error(err);
      setError("Failed to generate visualization. Please check your API key.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    generateImage();
  }, [prompt]);

  return (
    <div className="my-8 bg-[#111827] rounded-2xl border border-[#1e3a5f] overflow-hidden shadow-lg">
      <div className="p-4 border-b border-[#1e3a5f] bg-[#1a2535] flex justify-between items-center">
        <div className="flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-[#00d4ff]" />
          <span className="text-xs font-bold text-[#e2e8f0] uppercase tracking-widest">{title || "AI Visualization"}</span>
        </div>
        <button 
          onClick={generateImage}
          disabled={isLoading}
          className="p-1.5 hover:bg-[#111827] rounded-lg transition-colors disabled:opacity-50"
          title="Regenerate"
        >
          <RefreshCw className={cn("w-3 h-3 text-[#64748b]", isLoading && "animate-spin")} />
        </button>
      </div>
      
      <div className="aspect-video relative flex items-center justify-center bg-[#0d1726]">
        {isLoading ? (
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-[#00d4ff]" />
            <p className="text-[10px] text-[#64748b] font-medium uppercase tracking-tighter">Synthesizing Clinical Visualization...</p>
          </div>
        ) : error ? (
          <div className="p-6 text-center">
            <p className="text-xs text-rose-500 mb-4">{error}</p>
            <button 
              onClick={generateImage}
              className="px-4 py-2 bg-[#1a2535] border border-[#1e3a5f] rounded-xl text-xs font-bold text-[#00d4ff] hover:border-[#00d4ff] transition-all"
            >
              Try again
            </button>
          </div>
        ) : imageUrl ? (
          <img 
            src={imageUrl} 
            alt={title || "Medical visualization"} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="text-[#1e3a5f]">
            <ImageIcon className="w-12 h-12 opacity-20" />
          </div>
        )}
      </div>
      <div className="p-4 bg-[#1a2535]/50">
        <p className="text-[9px] text-[#64748b] leading-relaxed italic">
          Generated via Gemini Multimodal: {prompt}
        </p>
      </div>
    </div>
  );
}
