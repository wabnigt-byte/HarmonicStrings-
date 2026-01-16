
import { SoundType } from '../types';

class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.masterGain = this.ctx.createGain();
      this.masterGain.connect(this.ctx.destination);
      this.masterGain.gain.value = 0.5;
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public play(freq: number, type: SoundType, duration: number = 3.0) {
    this.init();
    if (!this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    
    if (type === 'Pure Sine') {
      this.playOscillator(freq, 'sine', now, duration);
    } else if (type === 'Warm Triangle') {
      this.playOscillator(freq, 'triangle', now, duration);
    } else if (type === 'Brite Saw') {
      this.playOscillator(freq, 'sawtooth', now, duration);
    } else if (type === 'Acoustic Pluck') {
      this.playKarplusStrong(freq, now, duration);
    }
  }

  private playOscillator(freq: number, type: OscillatorType, now: number, duration: number) {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    env.gain.setValueAtTime(0, now);
    env.gain.linearRampToValueAtTime(0.3, now + 0.05);
    env.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration);
  }

  private playKarplusStrong(freq: number, now: number, duration: number) {
    if (!this.ctx || !this.masterGain) return;

    // Simulate "pleasing" plucked string using a combination of sine and noise burst
    // with heavy low-pass filtering to mimic wood resonance.
    const oscBody = this.ctx.createOscillator();
    const oscHarmonic = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    oscBody.type = 'triangle';
    oscBody.frequency.setValueAtTime(freq, now);
    
    oscHarmonic.type = 'sine';
    oscHarmonic.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 10, now);
    filter.frequency.exponentialRampToValueAtTime(freq * 2, now + duration * 0.5);

    env.gain.setValueAtTime(0, now);
    env.gain.linearRampToValueAtTime(0.6, now + 0.01);
    env.gain.exponentialRampToValueAtTime(0.001, now + duration);

    oscBody.connect(filter);
    oscHarmonic.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    oscBody.start(now);
    oscHarmonic.start(now);
    oscBody.stop(now + duration);
    oscHarmonic.stop(now + duration);
  }

  public stopAll() {
    if (this.ctx) {
      this.ctx.close();
      this.ctx = null;
    }
  }
}

export const audioEngine = new AudioEngine();
