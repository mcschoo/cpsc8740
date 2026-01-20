'use client';

import { useState, useEffect } from 'react';
import { MusicParams } from '@/lib/audioEngine';
import { Save, Play, Trash2, Download, Share2 } from 'lucide-react';

interface SavedSoundscape {
  id: string;
  name: string;
  params: MusicParams;
  timestamp: number;
}

interface SavedSoundscapesProps {
  currentParams: MusicParams | null;
  onLoad: (params: MusicParams) => void;
}

export default function SavedSoundscapes({ currentParams, onLoad }: SavedSoundscapesProps) {
  const [soundscapes, setSoundscapes] = useState<SavedSoundscape[]>([]);
  const [saveName, setSaveName] = useState('');
  const [showSaveInput, setShowSaveInput] = useState(false);

  useEffect(() => {
    loadSoundscapes();
  }, []);

  const loadSoundscapes = () => {
    const saved = localStorage.getItem('savedSoundscapes');
    if (saved) {
      setSoundscapes(JSON.parse(saved));
    }
  };

  const handleSave = () => {
    if (!currentParams || !saveName.trim()) return;

    const newSoundscape: SavedSoundscape = {
      id: Date.now().toString(),
      name: saveName.trim(),
      params: currentParams,
      timestamp: Date.now(),
    };

    const updated = [newSoundscape, ...soundscapes];
    setSoundscapes(updated);
    localStorage.setItem('savedSoundscapes', JSON.stringify(updated));

    setSaveName('');
    setShowSaveInput(false);
  };

  const handleDelete = (id: string) => {
    const updated = soundscapes.filter(s => s.id !== id);
    setSoundscapes(updated);
    localStorage.setItem('savedSoundscapes', JSON.stringify(updated));
  };

  const handleExport = (soundscape: SavedSoundscape) => {
    const dataStr = JSON.stringify(soundscape, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${soundscape.name.replace(/\s+/g, '-')}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleShare = async (soundscape: SavedSoundscape) => {
    const shareData = {
      title: `Mood Soundscape: ${soundscape.name}`,
      text: `Check out my ${soundscape.params.emotion} soundscape! Emotion: ${soundscape.params.emotion}, Tempo: ${soundscape.params.tempo} BPM`,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        // User cancelled or error
        copyToClipboard(soundscape);
      }
    } else {
      copyToClipboard(soundscape);
    }
  };

  const copyToClipboard = (soundscape: SavedSoundscape) => {
    const text = `${soundscape.name}\nEmotion: ${soundscape.params.emotion}\nTempo: ${soundscape.params.tempo} BPM\nKey: ${soundscape.params.key}\n${soundscape.params.description}`;
    navigator.clipboard.writeText(text);
    alert('Soundscape details copied to clipboard!');
  };

  return (
    <div className="w-full max-w-2xl space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
          Your Soundscapes
        </h3>
        {currentParams && (
          <button
            onClick={() => setShowSaveInput(!showSaveInput)}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 
                     transition-colors flex items-center gap-2 text-sm font-medium"
          >
            <Save className="w-4 h-4" />
            Save Current
          </button>
        )}
      </div>

      {showSaveInput && (
        <div className="flex gap-2">
          <input
            type="text"
            value={saveName}
            onChange={(e) => setSaveName(e.target.value)}
            placeholder="Name your soundscape..."
            className="flex-1 px-4 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg
                     bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                     focus:border-purple-500 focus:outline-none"
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          />
          <button
            onClick={handleSave}
            disabled={!saveName.trim()}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 
                     disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            Save
          </button>
          <button
            onClick={() => {
              setShowSaveInput(false);
              setSaveName('');
            }}
            className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            Cancel
          </button>
        </div>
      )}

      {soundscapes.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-xl">
          <Save className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600 dark:text-gray-400">
            No saved soundscapes yet. Create one and save it!
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {soundscapes.map((soundscape) => (
            <div
              key={soundscape.id}
              className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md
                       border-2 border-gray-200 dark:border-gray-700 hover:border-purple-500
                       dark:hover:border-purple-400 transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {soundscape.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                    {soundscape.params.emotion} • {soundscape.params.tempo} BPM • {soundscape.params.key}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                    {new Date(soundscape.timestamp).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => onLoad(soundscape.params)}
                  className="flex-1 px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700
                           transition-colors flex items-center justify-center gap-2 text-sm"
                >
                  <Play className="w-4 h-4" />
                  Play
                </button>
                <button
                  onClick={() => handleShare(soundscape)}
                  className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700
                           transition-colors flex items-center gap-1 text-sm"
                  title="Share"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleExport(soundscape)}
                  className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700
                           transition-colors flex items-center gap-1 text-sm"
                  title="Export"
                >
                  <Download className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(soundscape.id)}
                  className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700
                           transition-colors flex items-center gap-1 text-sm"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
