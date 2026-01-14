import React, { useState } from 'react';
import { TabView } from './types';
import { PromptBuilder } from './components/PromptBuilder';
import { Visualizer } from './components/Visualizer';
import { Film, Eye, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabView>('builder');

  return (
    <div className="min-h-screen bg-dark-950 text-white font-sans selection:bg-brand-500/30">
      
      {/* Header */}
      <header className="border-b border-white/5 bg-dark-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center shadow-lg shadow-brand-500/20">
              <Film className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Cine<span className="text-brand-400">Prompt</span></h1>
          </div>

          <nav className="flex items-center gap-1 bg-white/5 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('builder')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'builder' 
                ? 'bg-brand-600 text-white shadow-lg shadow-brand-900/20' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Prompt Builder
            </button>
            <button 
              onClick={() => setActiveTab('visualizer')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'visualizer' 
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/20' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Eye className="w-4 h-4" />
              Element Visualizer
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="animate-fade-in-up">
          {activeTab === 'builder' ? (
            <div className="space-y-6">
              <div className="max-w-3xl">
                <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Design Your Video</h2>
                <p className="text-gray-400">
                  Generate professional-grade JSON prompts optimized for Veo, Sora, and other AI video models. 
                  Customize every aspect from camera angles to lighting.
                </p>
              </div>
              <PromptBuilder />
            </div>
          ) : (
            <div className="space-y-6 flex flex-col items-center">
              <div className="max-w-2xl text-center">
                <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-purple-200 to-purple-400 bg-clip-text text-transparent">Visualize Elements</h2>
                <p className="text-gray-400">
                  Use Gemini's image generation capabilities to conceptualize specific props, characters, or scenes before including them in your main video prompt.
                </p>
              </div>
              <Visualizer />
            </div>
          )}
        </div>
      </main>
      
      {/* Footer */}
      <footer className="border-t border-white/5 mt-20 py-8 text-center text-gray-600 text-sm">
        <p>Powered by Google Gemini 2.5 Flash & 3 Pro Preview</p>
      </footer>
    </div>
  );
};

export default App;