import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Video, Sparkles, Wand2, Loader2, Play, Download, AlertCircle, RefreshCw } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { cn } from '../lib/utils';

declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

interface VideoStudioProps {
  onBack?: () => void;
}

export function VideoStudio({ onBack }: VideoStudioProps) {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [status, setStatus] = useState<string>('');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasKey, setHasKey] = useState<boolean | null>(null);

  useEffect(() => {
    checkKey();
  }, []);

  const checkKey = async () => {
    if (window.aistudio) {
      const selected = await window.aistudio.hasSelectedApiKey();
      setHasKey(selected);
    }
  };

  const handleSelectKey = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      setHasKey(true); // Assume success as per guidelines
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setError(null);
    setVideoUrl(null);
    setStatus('Initializing Clinical Engine...');

    try {
      const apiKey = process.env.API_KEY || (process.env.GEMINI_API_KEY as string);
      const ai = new GoogleGenAI({ apiKey });
      
      setStatus('Simulating cinematic composition...');
      
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-lite-generate-preview',
        prompt: `Clinical high-end medical cinematography: ${prompt}. Minimalist aesthetic, soft moody lighting, 8k resolution, professional healthcare environment.`,
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      setStatus('Processing visual layers (this may take a few minutes)...');

      // Poll for completion
      let attempts = 0;
      const maxAttempts = 60; // 10 minutes max (10s intervals)
      
      while (!operation.done && attempts < maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
        attempts++;
        
        const progress = Math.min(Math.floor((attempts / 30) * 100), 99);
        setStatus(`Rendering visual assets... ${progress}%`);
      }

      if (!operation.done) {
        throw new Error('Generation timed out. Please try again.');
      }

      if (operation.error) {
        throw new Error(String(operation.error.message || 'Generation failed.'));
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (!downloadLink) {
        throw new Error('Video URI not found in response.');
      }

      setStatus('Finalizing video stream...');

      const response = await fetch(downloadLink, {
        method: 'GET',
        headers: {
          'x-goog-api-key': apiKey,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to download generated video.');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setVideoUrl(url);
      setStatus('Generation complete.');
    } catch (err: any) {
      console.error('Video Generation Error:', err);
      setError(err.message || 'An unexpected error occurred during generation.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-600/5 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          <header className="mb-12">
            <span className="text-amber-600 uppercase text-[10px] tracking-[0.4em] font-black mb-4 block italic">Clinical Video Lab</span>
            <h2 className="text-4xl lg:text-6xl font-serif text-stone-100 italic mb-6">Prisma Studio</h2>
            <p className="text-stone-400 text-sm max-w-xl leading-relaxed">
              Generate bespoke medical tutorials and promotional cinematic content using our proprietary clinical visual engine.
            </p>
          </header>

          {!hasKey ? (
            <div className="bg-stone-900/50 border border-stone-800 rounded-3xl p-12 text-center space-y-6">
              <div className="w-16 h-16 bg-amber-600/10 rounded-full flex items-center justify-center mx-auto text-amber-600">
                <AlertCircle size={32} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl text-stone-100 font-serif italic">API Key Required</h3>
                <p className="text-stone-500 text-sm max-w-md mx-auto">
                  To access our clinical video engine, you must select an authorized Gemini API key.
                </p>
              </div>
              <button
                onClick={handleSelectKey}
                className="inline-flex items-center gap-2 bg-amber-600 text-black px-8 py-3 rounded-full font-bold text-sm tracking-widest uppercase transition-all hover:bg-amber-500 hover:scale-105"
              >
                Select API Key
              </button>
              <p className="text-[10px] text-stone-600 italic">
                Note: Video generation requires a paid Google Cloud project with billing enabled.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Controls Column */}
              <div className="space-y-8">
                <div className="space-y-6">
                  <div className="space-y-4">
                    <label htmlFor="video-prompt" className="text-[10px] uppercase tracking-[0.2em] font-black text-stone-500">
                      Visual Objective
                    </label>
                    <div className="relative group">
                      <textarea
                        id="video-prompt"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="e.g. A minimalist cinematic close-up of a surgeon's hands..."
                        className="w-full bg-stone-900 border border-stone-800 rounded-2xl p-6 text-stone-100 text-sm placeholder:text-stone-700 focus:outline-none focus:border-amber-600 transition-all min-h-[120px] resize-none"
                      />
                      <div className="absolute top-4 right-4 text-stone-800 group-focus-within:text-amber-600/50 transition-colors">
                        <Sparkles size={20} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <span className="text-[9px] uppercase tracking-widest font-black text-stone-600">Clinical Presets</span>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { label: 'Patient Consultation', prompt: 'Cinematic medical consultation, soft atmospheric lighting, professional doctors office.' },
                        { label: 'Surgical Precision', prompt: 'Close up of high-tech microsurgical tools in action, clinical blue and amber lighting.' },
                        { label: 'Care Animation', prompt: 'Sleek 3D medical animation showing cellular regeneration or precision healing.' }
                      ].map((preset) => (
                        <button
                          key={preset.label}
                          onClick={() => setPrompt(preset.prompt)}
                          className="text-[10px] px-3 py-1.5 rounded-lg bg-stone-900 border border-stone-800 text-stone-500 hover:border-amber-600/50 hover:text-stone-300 transition-all font-medium"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={handleGenerate}
                    disabled={isGenerating || !prompt.trim()}
                    className={cn(
                      "flex-1 inline-flex items-center justify-center gap-3 bg-stone-100 text-black px-8 py-4 rounded-full font-bold text-sm tracking-widest uppercase transition-all",
                      isGenerating ? "opacity-50 cursor-not-allowed" : "hover:bg-amber-600 hover:text-black"
                    )}
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="animate-spin" size={18} />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Wand2 size={18} />
                        Ignite Engine
                      </>
                    )}
                  </button>
                  {videoUrl && (
                    <button
                      onClick={() => {
                        setVideoUrl(null);
                        setPrompt('');
                      }}
                      className="w-14 h-14 rounded-full border border-stone-800 flex items-center justify-center text-stone-400 hover:text-stone-100 hover:border-stone-600 transition-all"
                      title="New Project"
                    >
                      <RefreshCw size={20} />
                    </button>
                  )}
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3"
                  >
                    <AlertCircle className="text-red-500 mt-0.5" size={16} />
                    <p className="text-red-500 text-[11px] font-medium leading-relaxed">{error}</p>
                  </motion.div>
                )}

                {isGenerating && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] uppercase tracking-widest font-black text-amber-600 animate-pulse">
                        {status}
                      </span>
                    </div>
                    <div className="h-1 bg-stone-900 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 120, ease: "linear" }}
                        className="h-full bg-amber-600"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Preview Column */}
              <div className="relative group">
                <div className="aspect-[16/9] bg-stone-900 rounded-3xl overflow-hidden border border-stone-800 relative shadow-2xl">
                  {videoUrl ? (
                    <video
                      src={videoUrl}
                      controls
                      autoPlay
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center">
                      {isGenerating ? (
                        <div className="space-y-8 flex flex-col items-center">
                          <div className="relative">
                            <div className="w-24 h-24 border-2 border-stone-800 rounded-full border-t-amber-600 animate-spin" />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <Video className="text-stone-800" size={32} />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <h4 className="text-stone-100 font-serif italic text-lg">Synthesizing Frames</h4>
                            <p className="text-stone-500 text-[10px] uppercase tracking-widest font-bold">
                              AI Studio Clinical Engine v3.1
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-6 flex flex-col items-center">
                          <div className="w-20 h-20 bg-stone-800/30 rounded-full flex items-center justify-center text-stone-700">
                            <Play size={32} />
                          </div>
                          <div className="space-y-2">
                            <p className="text-stone-500 text-xs italic">Awaiting clinical input...</p>
                            <p className="text-stone-700 text-[9px] uppercase tracking-[0.2em] font-black">
                              Preview Monitor 01
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {videoUrl && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute top-4 right-4"
                  >
                    <a
                      href={videoUrl}
                      download="prisma-clinical-production.mp4"
                      className="bg-black/80 backdrop-blur-md border border-stone-800 text-stone-100 px-4 py-2 rounded-xl text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-stone-900 transition-all"
                    >
                      <Download size={14} />
                      Export 1080p
                    </a>
                  </motion.div>
                )}
                
                {/* Visual accents */}
                <div className="absolute -bottom-4 -left-4 w-24 h-24 border-l-2 border-b-2 border-amber-600/30 pointer-events-none rounded-bl-3xl" />
                <div className="absolute -top-4 -right-4 w-24 h-24 border-r-2 border-t-2 border-amber-600/30 pointer-events-none rounded-tr-3xl" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
