'use client';

import { useState } from 'react';
import { MusicParams } from '@/lib/audioEngine';
import { Loader2, Music, Sparkles } from 'lucide-react';

interface MoodAnalyzerProps {
  onAnalysisComplete: (params: MusicParams) => void;
}

export default function MoodAnalyzer({ onAnalysisComplete }: MoodAnalyzerProps) {
  const [text, setText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (!text.trim()) return;

    setIsAnalyzing(true);

    try {
      const response = await fetch('/api/analyze-emotion', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze emotion');
      }

      const result = await response.json();
      onAnalysisComplete(result);
    } catch (error) {
      console.error('Error analyzing emotion:', error);
      alert('Failed to analyze emotion. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="w-full max-w-2xl space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="w-8 h-8 text-purple-600" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Express Your Mood
        </h2>
      </div>

      <div className="space-y-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tell me how you're feeling... What's on your mind right now?"
          className="w-full h-32 p-4 border-2 border-gray-300 dark:border-gray-600 rounded-xl 
                   bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                   focus:border-purple-500 dark:focus:border-purple-400 focus:outline-none 
                   resize-none transition-colors"
          disabled={isAnalyzing}
        />

        <button
          onClick={handleAnalyze}
          disabled={isAnalyzing || !text.trim()}
          className="w-full py-4 px-6 bg-gradient-to-r from-purple-600 to-blue-600 
                   text-white font-semibold rounded-xl
                   hover:from-purple-700 hover:to-blue-700 
                   disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed
                   transition-all duration-200 flex items-center justify-center gap-2
                   shadow-lg hover:shadow-xl"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing your mood...
            </>
          ) : (
            <>
              <Music className="w-5 h-5" />
              Generate Soundscape
            </>
          )}
        </button>
      </div>

      <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
        <p>💡 <strong>Tips:</strong></p>
        <ul className="list-disc list-inside pl-4 space-y-1">
          <li>Describe your current emotional state</li>
          <li>Share what you're thinking about</li>
          <li>Mention specific feelings or experiences</li>
        </ul>
      </div>
    </div>
  );
}
