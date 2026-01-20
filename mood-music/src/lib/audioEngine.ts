// Audio synthesis engine using Web Audio API
export interface MusicParams {
  emotion: string;
  intensity: number;
  tempo: number;
  key: 'major' | 'minor';
  complexity: number;
  brightness: number;
  description: string;
}

export class AudioEngine {
  private audioContext: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private isPlaying = false;

  initialize() {
    if (typeof window === 'undefined') return;
    
    this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    this.masterGain = this.audioContext.createGain();
    this.masterGain.connect(this.audioContext.destination);
    this.masterGain.gain.value = 0.3;
  }

  generateSoundscape(params: MusicParams) {
    if (!this.audioContext || !this.masterGain) {
      this.initialize();
    }

    this.stop();
    this.isPlaying = true;

    const baseFreq = this.getBaseFrequency(params.brightness);
    const scale = this.getScale(params.key, baseFreq);
    const rhythm = 60 / params.tempo; // seconds per beat

    // Create ambient pad
    this.createAmbientPad(scale, params);

    // Create melodic elements
    this.createMelody(scale, rhythm, params);

    // Create bass line
    this.createBassLine(scale, rhythm, params);

    // Add atmospheric effects based on emotion
    this.addAtmosphericEffects(params);
  }

  private getBaseFrequency(brightness: number): number {
    // Map brightness to base frequency (A2 to A4)
    return 110 + (brightness / 100) * 330;
  }

  private getScale(key: 'major' | 'minor', baseFreq: number): number[] {
    const majorIntervals = [0, 2, 4, 5, 7, 9, 11, 12];
    const minorIntervals = [0, 2, 3, 5, 7, 8, 10, 12];
    const intervals = key === 'major' ? majorIntervals : minorIntervals;

    return intervals.map(interval => baseFreq * Math.pow(2, interval / 12));
  }

  private createAmbientPad(scale: number[], params: MusicParams) {
    if (!this.audioContext || !this.masterGain) return;

    const now = this.audioContext.currentTime;
    const numVoices = Math.min(params.complexity + 2, 5);

    for (let i = 0; i < numVoices; i++) {
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();
      const filter = this.audioContext.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.value = scale[i % scale.length] * (i % 2 === 0 ? 1 : 2);

      filter.type = 'lowpass';
      filter.frequency.value = 500 + params.brightness * 15;
      filter.Q.value = 5;

      gain.gain.value = 0;
      gain.gain.linearRampToValueAtTime(0.1 / numVoices, now + 2);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      this.oscillators.push(osc);

      // Add subtle modulation
      const lfo = this.audioContext.createOscillator();
      const lfoGain = this.audioContext.createGain();
      lfo.frequency.value = 0.2 + Math.random() * 0.3;
      lfoGain.gain.value = 10;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start(now);
      this.oscillators.push(lfo);
    }
  }

  private createMelody(scale: number[], rhythm: number, params: MusicParams) {
    if (!this.audioContext || !this.masterGain) return;

    const noteLength = rhythm * (params.intensity > 50 ? 0.25 : 0.5);
    const numNotes = Math.floor(params.complexity * 2) + 3;

    for (let i = 0; i < numNotes; i++) {
      const startTime = this.audioContext.currentTime + i * rhythm * 2;
      this.playNote(scale, startTime, noteLength, params);
    }
  }

  private playNote(scale: number[], startTime: number, duration: number, params: MusicParams) {
    if (!this.audioContext || !this.masterGain) return;

    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    const filter = this.audioContext.createBiquadFilter();

    // Choose note from scale based on emotion
    const noteIndex = params.emotion === 'happy' || params.emotion === 'energetic'
      ? Math.floor(Math.random() * 5) + 2 // Higher notes
      : Math.floor(Math.random() * 5); // Lower notes

    osc.frequency.value = scale[noteIndex % scale.length];
    osc.type = params.intensity > 60 ? 'square' : 'sine';

    filter.type = 'lowpass';
    filter.frequency.value = 1000 + params.brightness * 20;

    // ADSR envelope
    gain.gain.value = 0;
    gain.gain.linearRampToValueAtTime(0.15, startTime + 0.05);
    gain.gain.linearRampToValueAtTime(0.1, startTime + 0.1);
    gain.gain.linearRampToValueAtTime(0.1, startTime + duration - 0.1);
    gain.gain.linearRampToValueAtTime(0, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + duration);
  }

  private createBassLine(scale: number[], rhythm: number, params: MusicParams) {
    if (!this.audioContext || !this.masterGain || params.intensity < 30) return;

    const bassScale = scale.map(f => f / 4);
    const numBeats = 4;

    for (let i = 0; i < numBeats; i++) {
      const startTime = this.audioContext.currentTime + i * rhythm;
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();

      osc.type = 'triangle';
      osc.frequency.value = bassScale[i % 2 === 0 ? 0 : 4];

      gain.gain.value = 0;
      gain.gain.linearRampToValueAtTime(0.2, startTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + rhythm * 0.8);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(startTime);
      osc.stop(startTime + rhythm);
    }
  }

  private addAtmosphericEffects(params: MusicParams) {
    if (!this.audioContext || !this.masterGain) return;

    // Add noise for texture
    if (params.emotion === 'anxious' || params.emotion === 'melancholic') {
      this.addNoiseTexture(params.intensity / 100);
    }

    // Add shimmer for peaceful/calm
    if (params.emotion === 'peaceful' || params.emotion === 'calm') {
      this.addShimmer(params.brightness);
    }
  }

  private addNoiseTexture(intensity: number) {
    if (!this.audioContext || !this.masterGain) return;

    const bufferSize = this.audioContext.sampleRate * 2;
    const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * intensity * 0.1;
    }

    const noise = this.audioContext.createBufferSource();
    const filter = this.audioContext.createBiquadFilter();
    const gain = this.audioContext.createGain();

    noise.buffer = buffer;
    noise.loop = true;

    filter.type = 'lowpass';
    filter.frequency.value = 200;

    gain.gain.value = 0.05;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    noise.start();
    this.oscillators.push(noise as any);
  }

  private addShimmer(brightness: number) {
    if (!this.audioContext || !this.masterGain) return;

    const now = this.audioContext.currentTime;

    for (let i = 0; i < 3; i++) {
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();

      osc.frequency.value = 2000 + i * 500 + brightness * 10;
      osc.type = 'sine';

      gain.gain.value = 0;

      // Random shimmer
      const interval = 2 + Math.random() * 3;
      gain.gain.setValueAtTime(0, now + i * 0.5);
      gain.gain.linearRampToValueAtTime(0.03, now + i * 0.5 + 0.5);
      gain.gain.linearRampToValueAtTime(0, now + i * 0.5 + interval);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now + i * 0.5);
      osc.stop(now + i * 0.5 + interval);
    }
  }

  stop() {
    this.oscillators.forEach(osc => {
      try {
        osc.stop();
      } catch (e) {
        // Already stopped
      }
    });
    this.oscillators = [];
    this.isPlaying = false;
  }

  getIsPlaying() {
    return this.isPlaying;
  }

  cleanup() {
    this.stop();
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
  }
}
