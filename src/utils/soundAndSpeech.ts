// Minecraft-inspired Web Audio SFX & Indonesian/English Web Speech API Guide

export type SpeechSpeed = 'normal' | 'pelan';

class SoundAndSpeechEngine {
  private audioCtx: AudioContext | null = null;
  public sfxMuted = false;
  public autoDubbing = true;
  public speed: SpeechSpeed = 'normal';
  private lastText = '';
  private lastLang: 'id-ID' | 'en-US' = 'id-ID';
  private listeners: Set<() => void> = new Set();
  public isSpeaking = false;

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private notify() {
    this.listeners.forEach((fn) => fn());
  }

  private ensureAudio(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (Ctx) {
        this.audioCtx = new Ctx();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  private playTone(
    freq: number,
    durationSec: number,
    type: OscillatorType = 'square',
    volume = 0.08,
    delaySec = 0
  ) {
    if (this.sfxMuted) return;
    const ctx = this.ensureAudio();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  /** Crisp wooden/stone Minecraft block click */
  playBlockClick() {
    this.playTone(320, 0.055, 'triangle', 0.09, 0);
    this.playTone(480, 0.045, 'square', 0.035, 0.015);
  }

  /** Emerald XP orb chime */
  playEmeraldChime() {
    this.playTone(587.33, 0.09, 'triangle', 0.08, 0);
    this.playTone(880, 0.14, 'triangle', 0.08, 0.07);
  }

  /** Redstone alert beep */
  playRedstoneAlert() {
    this.playTone(220, 0.12, 'sawtooth', 0.07, 0);
    this.playTone(175, 0.18, 'sawtooth', 0.07, 0.12);
  }

  /** Victory fanfare when finishing exam */
  playVictoryFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, idx) => {
      this.playTone(f, 0.18, 'triangle', 0.08, idx * 0.09);
    });
  }

  setSfxMuted(muted: boolean) {
    this.sfxMuted = muted;
    this.notify();
  }

  setAutoDubbing(enabled: boolean) {
    this.autoDubbing = enabled;
    if (!enabled) this.stopSpeech();
    this.notify();
  }

  setSpeed(speed: SpeechSpeed) {
    this.speed = speed;
    this.notify();
  }

  setCurrentContext(text: string, lang: 'id-ID' | 'en-US' = 'id-ID', autoSpeakIfEnabled = false) {
    this.lastText = text;
    this.lastLang = lang;
    if (autoSpeakIfEnabled && this.autoDubbing) {
      this.speak(text, lang);
    }
  }

  speak(text?: string, lang?: 'id-ID' | 'en-US') {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const content = (text ?? this.lastText).trim();
    const targetLang = lang ?? this.lastLang;
    if (!content) return;

    this.lastText = content;
    this.lastLang = targetLang;

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(content);
      utterance.lang = targetLang;
      utterance.rate = this.speed === 'pelan' ? 0.78 : 1.0;
      utterance.pitch = 1.04;

      const voices = window.speechSynthesis.getVoices();
      const langPrefix = targetLang.slice(0, 2).toLowerCase();
      const preferred =
        voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase()) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
      if (preferred) {
        utterance.voice = preferred;
      }

      utterance.onstart = () => {
        this.isSpeaking = true;
        this.notify();
      };
      utterance.onend = () => {
        this.isSpeaking = false;
        this.notify();
      };
      utterance.onerror = () => {
        this.isSpeaking = false;
        this.notify();
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      this.isSpeaking = false;
      this.notify();
    }
  }

  stopSpeech() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
    this.isSpeaking = false;
    this.notify();
  }
}

export const soundEngine = new SoundAndSpeechEngine();
