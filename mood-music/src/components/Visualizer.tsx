'use client';

import { useEffect, useRef, useState } from 'react';
import { MusicParams } from '@/lib/audioEngine';

interface VisualizerProps {
  params: MusicParams | null;
  isPlaying: boolean;
}

export default function Visualizer({ params, isPlaying }: VisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [time, setTime] = useState(0);

  useEffect(() => {
    if (!params || !isPlaying) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let startTime = Date.now();

    const animate = () => {
      const elapsed = (Date.now() - startTime) / 1000;
      setTime(elapsed);

      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;

      // Clear canvas
      ctx.fillStyle = getBackgroundColor(params);
      ctx.fillRect(0, 0, width, height);

      // Draw visualization based on emotion
      drawVisualization(ctx, width, height, params, elapsed);

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [params, isPlaying]);

  const getBackgroundColor = (params: MusicParams): string => {
    const emotions: Record<string, string> = {
      happy: '#FEF3C7',
      sad: '#DBEAFE',
      anxious: '#E0E7FF',
      calm: '#D1FAE5',
      energetic: '#FECACA',
      melancholic: '#E9D5FF',
      angry: '#FEE2E2',
      peaceful: '#E0F2FE',
    };

    return emotions[params.emotion] || '#F3F4F6';
  };

  const drawVisualization = (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    params: MusicParams,
    time: number
  ) => {
    const centerX = width / 2;
    const centerY = height / 2;

    // Draw based on emotion type
    switch (params.emotion) {
      case 'happy':
      case 'energetic':
        drawEnergeticPattern(ctx, centerX, centerY, params, time);
        break;
      case 'calm':
      case 'peaceful':
        drawCalmPattern(ctx, centerX, centerY, params, time);
        break;
      case 'sad':
      case 'melancholic':
        drawMelancholicPattern(ctx, centerX, centerY, params, time);
        break;
      case 'anxious':
        drawAnxiousPattern(ctx, centerX, centerY, params, time);
        break;
      default:
        drawDefaultPattern(ctx, centerX, centerY, params, time);
    }
  };

  const drawEnergeticPattern = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    params: MusicParams,
    time: number
  ) => {
    const numCircles = 12;
    const speed = params.tempo / 60;

    for (let i = 0; i < numCircles; i++) {
      const angle = (i / numCircles) * Math.PI * 2 + time * speed;
      const radius = 50 + params.intensity * 1.5;
      const distance = 80 + Math.sin(time * 2 + i) * 30;

      const cx = x + Math.cos(angle) * distance;
      const cy = y + Math.sin(angle) * distance;

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(239, 68, 68, ${0.3 + params.intensity / 200})`;
      ctx.fill();
    }
  };

  const drawCalmPattern = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    params: MusicParams,
    time: number
  ) => {
    const numWaves = 5;
    const speed = params.tempo / 120;

    for (let i = 0; i < numWaves; i++) {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(16, 185, 129, ${0.2 + i * 0.1})`;
      ctx.lineWidth = 3;

      for (let x = 0; x < 600; x += 5) {
        const wave = Math.sin((x / 50) + time * speed + i * 0.5) * (20 + params.intensity / 5);
        const yPos = y + wave + i * 20 - (numWaves * 10);
        
        if (x === 0) {
          ctx.moveTo(x - 50, yPos);
        } else {
          ctx.lineTo(x - 50, yPos);
        }
      }
      ctx.stroke();
    }
  };

  const drawMelancholicPattern = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    params: MusicParams,
    time: number
  ) => {
    const numDrops = 8;
    const speed = params.tempo / 180;

    for (let i = 0; i < numDrops; i++) {
      const yPos = ((time * speed * 100) + i * 50) % 400;
      const xOffset = Math.sin(yPos / 30) * 30;
      
      ctx.beginPath();
      ctx.arc(x + xOffset + (i - numDrops / 2) * 40, yPos - 50, 5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(139, 92, 246, ${0.4 - yPos / 1000})`;
      ctx.fill();

      // Trail
      ctx.beginPath();
      ctx.moveTo(x + xOffset + (i - numDrops / 2) * 40, yPos - 50);
      ctx.lineTo(x + xOffset + (i - numDrops / 2) * 40, yPos - 70);
      ctx.strokeStyle = `rgba(139, 92, 246, ${0.2 - yPos / 2000})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  };

  const drawAnxiousPattern = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    params: MusicParams,
    time: number
  ) => {
    const numLines = 20;
    const speed = params.tempo / 60;

    for (let i = 0; i < numLines; i++) {
      const angle = Math.random() * Math.PI * 2;
      const length = 50 + Math.random() * (params.intensity * 2);
      const offset = Math.sin(time * speed * 3 + i) * 20;

      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(
        x + Math.cos(angle + time + offset) * length,
        y + Math.sin(angle + time + offset) * length
      );
      ctx.strokeStyle = `rgba(99, 102, 241, ${0.3 + Math.random() * 0.3})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  };

  const drawDefaultPattern = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    params: MusicParams,
    time: number
  ) => {
    const numRings = 5;
    const speed = params.tempo / 120;

    for (let i = 0; i < numRings; i++) {
      const radius = 50 + i * 40 + Math.sin(time * speed) * 10;
      
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(107, 114, 128, ${0.4 - i * 0.06})`;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  };

  if (!params) {
    return null;
  }

  return (
    <div className="w-full max-w-2xl">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-64"
          style={{ display: 'block' }}
        />
        
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white capitalize">
                {params.emotion}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {params.description}
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-purple-600">
                {Math.floor(time)}s
              </div>
              <div className="text-xs text-gray-500">Playing</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Tempo</div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                {params.tempo} BPM
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Key</div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white capitalize">
                {params.key}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Intensity</div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                {params.intensity}/100
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Complexity</div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                {params.complexity}/5
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
