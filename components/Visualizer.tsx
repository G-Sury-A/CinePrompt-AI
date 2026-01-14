import React, { useState } from 'react';
import { generateElementImage } from '../services/geminiService';
import { Loader2, Image as ImageIcon, Sparkles, Download } from 'lucide-react';

export const Visualizer: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsLoading(true);
    setError(null);
    try {
      const imageBase64 = await generateElementImage(prompt);
      setGeneratedImage(imageBase64);
    } catch (err) {
      setError("Failed to generate image. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="bg-gradient-to-br from-purple-900/20 to-brand-900/20 rounded-2xl p-8 border border-white/10 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-6">
          <Sparkles className="w-6 h-6 text-purple-400" />
          <h2 className="text-2xl font-bold text-white">Element Visualizer</h2>
        </div>
        
        <p className="text-gray-300 mb-6">
          Visualize specific props, characters, environments, or shot compositions before you generate the full video.
        </p>

        <div className="flex gap-4 flex-col md:flex-row">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe an element (e.g., 'A rusty cyberpunk vending machine in rain', 'Close up of a dragon's eye')..."
            className="flex-1 bg-dark-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none placeholder-gray-600"
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
          />
          <button
            onClick={handleGenerate}
            disabled={isLoading || !prompt.trim()}
            className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-900/20"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ImageIcon className="w-5 h-5" />}
            Visualize
          </button>
        </div>
        {error && <p className="text-red-400 mt-4 text-sm">{error}</p>}
      </div>

      {/* Result Display */}
      {generatedImage ? (
        <div className="bg-dark-900 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
          <div className="relative group">
            <img 
              src={generatedImage} 
              alt="Generated Element" 
              className="w-full h-auto object-contain max-h-[600px] bg-black"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
              <a 
                href={generatedImage} 
                download={`cineprompt-element-${Date.now()}.png`}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white p-3 rounded-full transition-all transform hover:scale-105"
                title="Download"
              >
                <Download className="w-6 h-6" />
              </a>
            </div>
          </div>
          <div className="p-4 border-t border-white/5 bg-dark-950">
            <p className="text-sm text-gray-400 font-mono">Prompt: {prompt}</p>
          </div>
        </div>
      ) : (
        !isLoading && (
          <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-white/5 rounded-2xl text-gray-600">
            <ImageIcon className="w-12 h-12 mb-4 opacity-20" />
            <p>Your visualization will appear here</p>
          </div>
        )
      )}
      
      {isLoading && !generatedImage && (
        <div className="flex flex-col items-center justify-center py-20 rounded-2xl">
          <Loader2 className="w-10 h-10 animate-spin text-purple-500 mb-4" />
          <p className="text-purple-300 animate-pulse">Dreaming up pixels...</p>
        </div>
      )}
    </div>
  );
};