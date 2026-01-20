'use client';

import { useState, useEffect, useRef } from 'react';
import { AudioEngine, MusicParams } from '@/lib/audioEngine';
import MoodAnalyzer from '@/components/MoodAnalyzer';
import Visualizer from '@/components/Visualizer';
import SavedSoundscapes from '@/components/SavedSoundscapes';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

export default function Home() {
  const [musicParams, setMusicParams] = useState<MusicParams | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const audioEngineRef = useRef<AudioEngine | null>(null);

  useEffect(() => {
    audioEngineRef.current = new AudioEngine();
    
    return () => {
      if (audioEngineRef.current) {
        audioEngineRef.current.cleanup();
      }
    };
  }, []);

  const handleAnalysisComplete = (params: MusicParams) => {
    setMusicParams(params);
    playMusic(params);
  };

  const playMusic = (params: MusicParams) => {
    if (audioEngineRef.current) {
      audioEngineRef.current.initialize();
      audioEngineRef.current.generateSoundscape(params);
      setIsPlaying(true);

      // Auto-stop after 30 seconds and regenerate for continuous play
      setTimeout(() => {
        if (audioEngineRef.current && isPlaying) {
          audioEngineRef.current.generateSoundscape(params);
        }
      }, 30000);
    }
  };

  const togglePlayPause = () => {
    if (!musicParams) return;

    if (isPlaying) {
      audioEngineRef.current?.stop();
      setIsPlaying(false);
    } else {
      playMusic(musicParams);
    }
  };

  const handleLoadSoundscape = (params: MusicParams) => {
    setMusicParams(params);
    playMusic(params);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 
                    dark:from-gray-900 dark:via-purple-900 dark:to-blue-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 
                       bg-clip-text text-transparent mb-3">
            🎵 Mood-to-Music Generator
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Transform your emotions into beautiful soundscapes using AI-powered emotion detection 
            and real-time music generation
          </p>
        </header>

        {/* Main Content */}
        <div className="flex flex-col items-center space-y-8">
          {/* Mood Analyzer */}
          {!musicParams && <MoodAnalyzer onAnalysisComplete={handleAnalysisComplete} />}

          {/* Visualizer and Controls */}
          {musicParams && (
            <div className="w-full max-w-2xl space-y-6">
              <Visualizer params={musicParams} isPlaying={isPlaying} />

              {/* Playback Controls */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6">
                <div className="flex items-center gap-4">
                  <button
                    onClick={togglePlayPause}
                    className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 
                             text-white flex items-center justify-center hover:from-purple-700 
                             hover:to-blue-700 transition-all shadow-lg hover:shadow-xl"
                  >
                    {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
                  </button>

                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3">
                      {volume === 0 ? (
                        <VolumeX className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      ) : (
                        <Volume2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      )}
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={volume}
                        onChange={(e) => setVolume(parseFloat(e.target.value))}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer 
                                 dark:bg-gray-700 accent-purple-600"
                      />
                      <span className="text-sm text-gray-600 dark:text-gray-400 w-12 text-right">
                        {Math.round(volume * 100)}%
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setMusicParams(null)}
                    className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 
                             transition-colors text-sm font-medium"
                  >
                    New Mood
                  </button>
                </div>
              </div>

              {/* Saved Soundscapes */}
              <SavedSoundscapes 
                currentParams={musicParams} 
                onLoad={handleLoadSoundscape}
              />
            </div>
          )}

          {/* Features Section */}
          {!musicParams && (
            <div className="w-full max-w-4xl mt-12">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <FeatureCard
                  emoji="🎭"
                  title="Emotion Detection"
                  description="AI analyzes your text to understand your emotional state"
                />
                <FeatureCard
                  emoji="🎹"
                  title="Dynamic Music"
                  description="Real-time music generation tailored to your mood"
                />
                <FeatureCard
                  emoji="💾"
                  title="Save & Share"
                  description="Save your favorite soundscapes and share them"
                />
                <FeatureCard
                  emoji="🎨"
                  title="Visual Experience"
                  description="Beautiful visualizations that match your emotions"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="text-center mt-16 text-gray-600 dark:text-gray-400">
          <p className="text-sm">
            Powered by OpenAI GPT-4 • Built with Next.js & Web Audio API
          </p>
        </footer>
      </div>
    </div>
  );
}

function FeatureCard({ emoji, title, description }: { 
  emoji: string; 
  title: string; 
  description: string; 
}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg 
                    hover:shadow-xl transition-shadow border-2 border-transparent 
                    hover:border-purple-500 dark:hover:border-purple-400">
      <div className="text-4xl mb-3">{emoji}</div>
      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  );
}
