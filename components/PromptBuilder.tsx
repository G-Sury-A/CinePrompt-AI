import React, { useState, useEffect } from 'react';
import { AISoftware, VideoPromptData, GeneratedVideoPrompt } from '../types';
import { AI_SOFTWARE_OPTIONS, VIDEO_FORMATS, ART_STYLES, SHOT_TYPES, CAMERA_MOVEMENTS, LIGHTING_STYLES } from '../constants';
import { InputSection } from './InputSection';
import { generateDetailedJsonPrompt, generateVeoVideo } from '../services/geminiService';
import { 
  Clapperboard, 
  Video, 
  Palette, 
  Music, 
  MessageSquare, 
  Users, 
  Camera, 
  Zap,
  Code,
  Copy,
  Check,
  RefreshCw,
  Cpu,
  Lightbulb,
  ShieldCheck,
  AlertCircle,
  Play,
  Loader,
  Key,
  GitBranch
} from 'lucide-react';

const INITIAL_DATA: VideoPromptData = {
  coreIdea: '',
  software: AISoftware.Veo,
  format: VIDEO_FORMATS[0],
  style: ART_STYLES[0],
  duration: '15 seconds',
  audioEffects: '',
  music: '',
  dialogue: '',
  characters: '',
  cameraSpecs: '',
  shotTypes: '',
  lighting: '',
  pacing: '',
  colorGrade: '',
  customNotes: ''
};

const LOADING_MESSAGES = [
  "Initializing Veo 3 neural engine...",
  "Synthesizing temporal coherence...",
  "Rendering light physics and volumetrics...",
  "Applying cinematic color grading...",
  "Finalizing video stream..."
];

export const PromptBuilder: React.FC = () => {
  const [formData, setFormData] = useState<VideoPromptData>(INITIAL_DATA);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GeneratedVideoPrompt | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  // Video Generation States
  const [isVideoGenerating, setIsVideoGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoError, setVideoError] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState(LOADING_MESSAGES[0]);

  // API Key State for Veo
  const [hasApiKey, setHasApiKey] = useState(false);

  useEffect(() => {
    checkApiKey();
  }, []);

  useEffect(() => {
    if (isVideoGenerating) {
      const interval = setInterval(() => {
        setLoadingMessage(prev => {
          const currentIndex = LOADING_MESSAGES.indexOf(prev);
          return LOADING_MESSAGES[(currentIndex + 1) % LOADING_MESSAGES.length];
        });
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isVideoGenerating]);

  const checkApiKey = async () => {
    if (window.aistudio && window.aistudio.hasSelectedApiKey) {
      const hasKey = await window.aistudio.hasSelectedApiKey();
      setHasApiKey(hasKey);
    } else {
      // If running outside the specific environment, assume key is present in env
      setHasApiKey(true);
    }
  };

  const handleSelectKey = async () => {
    if (window.aistudio && window.aistudio.openSelectKey) {
      await window.aistudio.openSelectKey();
      // Assume successful selection immediately to mitigate race condition
      setHasApiKey(true);
    }
  };

  const handleInputChange = (field: keyof VideoPromptData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.coreIdea.trim()) {
      alert("Please provide a core concept for your video.");
      return;
    }

    setIsGenerating(true);
    setResult(null);
    setVideoUrl(null);
    setVideoError(null);
    try {
      const generated = await generateDetailedJsonPrompt(formData);
      setResult(generated);
    } catch (error) {
      console.error(error);
      alert('Failed to generate prompt. Please check your API key and try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleVideoGeneration = async () => {
    if (!result?.main_prompt) return;

    setIsVideoGenerating(true);
    setVideoError(null);
    setVideoUrl(null);
    
    try {
      const aspectRatio = result.technical_specifications.aspect_ratio || formData.format;
      const url = await generateVeoVideo(result.main_prompt, aspectRatio);
      setVideoUrl(url);
    } catch (err: any) {
      const errorMessage = err.message || "Failed to generate video";
      setVideoError(errorMessage);
      
      // Handle the specific error case where the key might be invalid or not found
      if (errorMessage.includes("Requested entity was not found")) {
        setHasApiKey(false);
        handleSelectKey();
      }
    } finally {
      setIsVideoGenerating(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(JSON.stringify(result, null, 2));
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* LEFT COLUMN: FORM */}
      <div className="lg:col-span-7 space-y-6">
        
        {/* Core Concept - PRIMARY INPUT */}
        <InputSection label="Video Concept" subLabel="What is your video about? (Required)" icon={<Lightbulb className="w-5 h-5" />}>
           <textarea 
            value={formData.coreIdea}
            onChange={(e) => handleInputChange('coreIdea', e.target.value)}
            placeholder="Describe your main idea here. E.g. 'A lonely astronaut discovering a vibrant neon flower on Mars' or 'A high-speed car chase through a retro-futuristic Tokyo during a monsoon'..."
            className="w-full bg-dark-950 border border-white/10 text-white rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none h-32 resize-none text-lg placeholder-gray-600"
          />
        </InputSection>

        {/* Software & Core */}
        <InputSection label="Technical Configuration" subLabel="Target software and format specs" icon={<Cpu className="w-5 h-5" />}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">AI Model</label>
              <select 
                value={formData.software}
                onChange={(e) => handleInputChange('software', e.target.value as AISoftware)}
                className="w-full bg-dark-950 border border-white/10 text-white rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none"
              >
                {AI_SOFTWARE_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Format</label>
              <select 
                value={formData.format}
                onChange={(e) => handleInputChange('format', e.target.value)}
                className="w-full bg-dark-950 border border-white/10 text-white rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none"
              >
                {VIDEO_FORMATS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>
          </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Visual Style</label>
                <select 
                  value={formData.style}
                  onChange={(e) => handleInputChange('style', e.target.value)}
                  className="w-full bg-dark-950 border border-white/10 text-white rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none"
                >
                  {ART_STYLES.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Pacing</label>
                <input 
                  type="text"
                  value={formData.pacing}
                  onChange={(e) => handleInputChange('pacing', e.target.value)}
                  placeholder="e.g. Slow burn, Fast"
                  className="w-full bg-dark-950 border border-white/10 text-white rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Target Duration</label>
                 <input 
                  type="text"
                  value={formData.duration}
                  onChange={(e) => handleInputChange('duration', e.target.value)}
                  placeholder="e.g., 10s"
                  className="w-full bg-dark-950 border border-white/10 text-white rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>
           </div>
        </InputSection>

        {/* Cinematic Details */}
        <InputSection label="Cinematography" subLabel="Camera work, lighting, and composition" icon={<Camera className="w-5 h-5" />}>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Camera Movement</label>
                 <select 
                  value={formData.cameraSpecs}
                  onChange={(e) => handleInputChange('cameraSpecs', e.target.value)}
                  className="w-full bg-dark-950 border border-white/10 text-white rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none"
                >
                  <option value="">Select Movement...</option>
                  {CAMERA_MOVEMENTS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Shot Type</label>
                 <select 
                  value={formData.shotTypes}
                  onChange={(e) => handleInputChange('shotTypes', e.target.value)}
                  className="w-full bg-dark-950 border border-white/10 text-white rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none"
                >
                  <option value="">Select Shot...</option>
                  {SHOT_TYPES.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Lighting</label>
                 <select 
                  value={formData.lighting}
                  onChange={(e) => handleInputChange('lighting', e.target.value)}
                  className="w-full bg-dark-950 border border-white/10 text-white rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none"
                >
                  <option value="">Select Lighting...</option>
                  {LIGHTING_STYLES.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
             </div>
             <div>
                 <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Color Grading</label>
                 <input 
                  type="text"
                  value={formData.colorGrade}
                  onChange={(e) => handleInputChange('colorGrade', e.target.value)}
                  placeholder="e.g. Teal & Orange, Desaturated, Vivid"
                  className="w-full bg-dark-950 border border-white/10 text-white rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none"
                />
             </div>
           </div>
        </InputSection>

        {/* Narrative & Audio */}
        <InputSection label="Narrative & Audio" subLabel="Story elements and soundscape" icon={<Clapperboard className="w-5 h-5" />}>
           <div>
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Characters & Subjects</label>
              <textarea 
                value={formData.characters}
                onChange={(e) => handleInputChange('characters', e.target.value)}
                placeholder="Describe specific characters, their appearance, clothing..."
                className="w-full bg-dark-950 border border-white/10 text-white rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none h-24"
              />
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
               <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Dialogue</label>
               <input 
                type="text"
                value={formData.dialogue}
                onChange={(e) => handleInputChange('dialogue', e.target.value)}
                placeholder="Any spoken lines?"
                className="w-full bg-dark-950 border border-white/10 text-white rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none"
              />
             </div>
             <div>
               <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Music Mood</label>
               <input 
                type="text"
                value={formData.music}
                onChange={(e) => handleInputChange('music', e.target.value)}
                placeholder="e.g. Epic orchestral, Lo-fi beat"
                className="w-full bg-dark-950 border border-white/10 text-white rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none"
              />
             </div>
           </div>
        </InputSection>

        <button 
          onClick={handleSubmit}
          disabled={isGenerating}
          className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-900/40 transition-all transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-3"
        >
          {isGenerating ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin" />
              Generating Prompt...
            </>
          ) : (
            <>
              <Zap className="w-5 h-5" />
              Generate JSON Prompt
            </>
          )}
        </button>

      </div>

      {/* RIGHT COLUMN: OUTPUT */}
      <div className="lg:col-span-5">
        <div className="sticky top-8">
          <div className="bg-dark-900 border border-white/10 rounded-xl overflow-hidden shadow-2xl flex flex-col h-[calc(100vh-4rem)]">
            <div className="bg-dark-950 p-4 border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Code className="w-5 h-5 text-brand-400" />
                <h3 className="font-mono font-semibold text-gray-200">Output.json</h3>
              </div>
              {result && (
                <button 
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 text-xs font-medium bg-white/5 hover:bg-white/10 text-white px-3 py-1.5 rounded-lg transition-colors"
                >
                  {isCopied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
                  {isCopied ? 'Copied' : 'Copy JSON'}
                </button>
              )}
            </div>
            
            <div className="flex-1 overflow-auto bg-[#0d1117] p-4 font-mono text-sm relative">
              {isGenerating ? (
                <div className="absolute inset-0 flex items-center justify-center flex-col gap-4">
                  <div className="w-12 h-12 border-4 border-brand-500/30 border-t-brand-500 rounded-full animate-spin"></div>
                  <p className="text-gray-500 animate-pulse">Consulting the AI Director...</p>
                </div>
              ) : result ? (
                <div className="space-y-6">
                  {/* Action Button for Veo */}
                  <div className="bg-gradient-to-r from-blue-900/50 to-brand-900/50 p-4 rounded-lg border border-brand-500/30">
                     <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                       <Play className="w-4 h-4 text-brand-400" />
                       Production Studio
                     </h4>
                     <p className="text-xs text-gray-300 mb-3">
                       Send this prompt directly to Google Veo for high-fidelity video generation.
                     </p>
                     
                     {!videoUrl && !isVideoGenerating && (
                       hasApiKey ? (
                         <button
                          onClick={handleVideoGeneration}
                          className="w-full bg-brand-600 hover:bg-brand-500 text-white text-sm font-bold py-2 rounded transition-colors flex items-center justify-center gap-2 shadow-lg shadow-brand-900/20"
                         >
                           Generate Video with Veo
                         </button>
                       ) : (
                         <button
                          onClick={handleSelectKey}
                          className="w-full bg-yellow-600 hover:bg-yellow-500 text-white text-sm font-bold py-2 rounded transition-colors flex items-center justify-center gap-2 shadow-lg shadow-yellow-900/20"
                         >
                           <Key className="w-4 h-4" />
                           Select Paid API Key (Required for Veo)
                         </button>
                       )
                     )}

                     {isVideoGenerating && (
                       <div className="flex flex-col items-center justify-center gap-3 py-4 bg-black/20 rounded">
                         <Loader className="w-6 h-6 animate-spin text-brand-400" />
                         <span className="text-sm text-brand-200 animate-pulse">{loadingMessage}</span>
                         <span className="text-xs text-gray-500">This may take 1-2 minutes</span>
                       </div>
                     )}

                     {videoError && (
                       <div className="mt-2 p-2 bg-red-900/50 border border-red-500/30 rounded text-xs text-red-200 flex items-start gap-2">
                         <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                         <div>
                           <p className="font-bold">Generation Failed</p>
                           <p>{videoError}</p>
                         </div>
                       </div>
                     )}

                     {videoUrl && (
                        <div className="mt-3 space-y-2 animate-fade-in">
                          <div className="text-xs text-green-400 font-medium flex items-center gap-1">
                             <Check className="w-3 h-3" />
                             Generation Complete
                          </div>
                          <video 
                             controls 
                             autoPlay
                             loop
                             src={videoUrl} 
                             className="w-full rounded bg-black aspect-video shadow-2xl"
                          />
                          <a 
                            href={videoUrl} 
                            download="veo-generation.mp4"
                            className="block text-center text-xs text-brand-400 hover:text-brand-300 mt-2"
                          >
                            Download Video
                          </a>
                        </div>
                     )}
                  </div>

                  {/* Narrative Architecture Visualizer */}
                  {result.narrative_structure && (
                    <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-4 text-purple-300">
                        <GitBranch className="w-4 h-4" />
                        <h4 className="font-bold text-xs uppercase tracking-wider">Viral Narrative Architecture</h4>
                      </div>
                      <div className="space-y-4">
                        <div className="relative pl-4 border-l-2 border-purple-500/30">
                          <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-purple-500"></div>
                          <h5 className="text-xs font-bold text-purple-200 uppercase mb-1">Phase 1: Hook & Context</h5>
                          <p className="text-xs text-gray-300 mb-1"><span className="text-purple-400">Hook:</span> {result.narrative_structure.hook_context.hook}</p>
                          <p className="text-xs text-gray-400"><span className="text-purple-400">Ctx:</span> {result.narrative_structure.hook_context.context}</p>
                        </div>
                        <div className="relative pl-4 border-l-2 border-purple-500/30">
                          <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-purple-500"></div>
                          <h5 className="text-xs font-bold text-purple-200 uppercase mb-1">Phase 2: Story & Conclusion</h5>
                          <p className="text-xs text-gray-300 mb-1">{result.narrative_structure.conclusion_story.story_arc}</p>
                          <p className="text-xs text-gray-400 italic">Payoff: {result.narrative_structure.conclusion_story.conclusion}</p>
                        </div>
                        <div className="relative pl-4 border-l-2 border-purple-500/30">
                          <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-purple-500"></div>
                          <h5 className="text-xs font-bold text-purple-200 uppercase mb-1">Phase 3: The "OO" Loop</h5>
                          <p className="text-xs text-gray-300 mb-1">Gap 1: {result.narrative_structure.open_loops.curiosity_gap_1}</p>
                          <p className="text-xs text-gray-400 mb-1">Context: {result.narrative_structure.open_loops.context}</p>
                          <p className="text-xs text-white font-medium">New Gap: {result.narrative_structure.open_loops.curiosity_gap_2}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* QA Report Card */}
                  <div className="bg-brand-950/30 border border-brand-500/20 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3 text-brand-300">
                      <ShieldCheck className="w-4 h-4" />
                      <h4 className="font-bold text-xs uppercase tracking-wider">AI Quality Audit</h4>
                    </div>
                    {result.qa_audit.corrections_applied.length > 0 ? (
                       <ul className="space-y-2">
                         {result.qa_audit.corrections_applied.map((correction, i) => (
                           <li key={i} className="text-xs text-brand-100 flex items-start gap-2">
                             <span className="text-brand-500 mt-0.5">•</span>
                             {correction}
                           </li>
                         ))}
                       </ul>
                    ) : (
                      <p className="text-xs text-green-400">No major issues found. Prompt is compliant.</p>
                    )}
                     <div className="mt-3 pt-3 border-t border-brand-500/20 text-xs text-gray-400">
                       Confidence Check: <span className="text-white font-semibold">{result.qa_audit.final_quality_check}</span>
                     </div>
                  </div>

                  {/* Main JSON Output */}
                  <pre className="text-blue-100 whitespace-pre-wrap leading-relaxed">
                    {JSON.stringify(result, null, 2)}
                  </pre>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-600 space-y-4">
                  <div className="p-4 rounded-full bg-white/5">
                    <Code className="w-8 h-8 opacity-40" />
                  </div>
                  <p className="text-center max-w-[200px]">Fill the form and hit generate to create your professional video prompt.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};