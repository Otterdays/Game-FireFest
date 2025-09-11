import { Howl } from 'howler';
import * as THREE from 'three';

export interface AudioConfig {
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  voiceVolume: number;
  spatialAudio: boolean;
  maxDistance: number;
  rolloffFactor: number;
}

export class AudioSystem {
  private config: AudioConfig;
  private sounds = new Map<string, Howl>();
  private music: Howl | null = null;
  private listener: THREE.AudioListener | null = null;
  
  constructor(config?: Partial<AudioConfig>) {
    this.config = {
      masterVolume: 1.0,
      musicVolume: 0.7,
      sfxVolume: 1.0,
      voiceVolume: 1.0,
      spatialAudio: true,
      maxDistance: 100,
      rolloffFactor: 1,
      ...config
    };
  }
  
  async initialize(): Promise<void> {
    try {
      // Initialize audio context with timeout
      const initPromise = this.performAudioInitialization();
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Audio initialization timeout')), 3000);
      });
      
      await Promise.race([initPromise, timeoutPromise]);
      console.log('Audio system initialized');
    } catch (error) {
      console.warn('Audio system initialization failed, continuing without audio:', error);
    }
  }
  
  private async performAudioInitialization(): Promise<void> {
    // Initialize audio context
    if (typeof AudioContext !== 'undefined' || typeof (window as any).webkitAudioContext !== 'undefined') {
      const AudioContextClass = AudioContext || (window as any).webkitAudioContext;
      const audioContext = new AudioContextClass();
      
      // Resume audio context if suspended
      if (audioContext.state === 'suspended') {
        await audioContext.resume();
      }
    }
  }
  
  loadSound(id: string, src: string | string[], options?: any): void {
    const sound = new Howl({
      src: Array.isArray(src) ? src : [src],
      volume: this.config.sfxVolume * this.config.masterVolume,
      ...options
    });
    
    this.sounds.set(id, sound);
  }
  
  playSound(id: string, _options?: any): void {
    const sound = this.sounds.get(id);
    if (sound) {
      sound.play();
    } else {
      console.warn(`Sound ${id} not found`);
    }
  }
  
  stopSound(id: string): void {
    const sound = this.sounds.get(id);
    if (sound) {
      sound.stop();
    }
  }
  
  pauseSound(id: string): void {
    const sound = this.sounds.get(id);
    if (sound) {
      sound.pause();
    }
  }
  
  setSoundVolume(id: string, volume: number): void {
    const sound = this.sounds.get(id);
    if (sound) {
      sound.volume(volume * this.config.masterVolume);
    }
  }
  
  loadMusic(src: string | string[], options?: any): void {
    this.music = new Howl({
      src: Array.isArray(src) ? src : [src],
      volume: this.config.musicVolume * this.config.masterVolume,
      loop: true,
      ...options
    });
  }
  
  playMusic(): void {
    if (this.music) {
      this.music.play();
    }
  }
  
  stopMusic(): void {
    if (this.music) {
      this.music.stop();
    }
  }
  
  pauseMusic(): void {
    if (this.music) {
      this.music.pause();
    }
  }
  
  setMusicVolume(volume: number): void {
    if (this.music) {
      this.music.volume(volume * this.config.masterVolume);
    }
  }
  
  setMasterVolume(volume: number): void {
    this.config.masterVolume = Math.max(0, Math.min(1, volume));
    
    // Update all sounds
    for (const sound of this.sounds.values()) {
      sound.volume(sound.volume() * this.config.masterVolume);
    }
    
    // Update music
    if (this.music) {
      this.music.volume(this.music.volume() * this.config.masterVolume);
    }
  }
  
  setSFXVolume(volume: number): void {
    this.config.sfxVolume = Math.max(0, Math.min(1, volume));
  }
  

  
  setVoiceVolume(volume: number): void {
    this.config.voiceVolume = Math.max(0, Math.min(1, volume));
  }
  
  setEnabled(enabled: boolean): void {
    if (enabled) {
      // Resume audio context if suspended
      if (typeof AudioContext !== 'undefined' || typeof (window as any).webkitAudioContext !== 'undefined') {
        const AudioContextClass = AudioContext || (window as any).webkitAudioContext;
        const audioContext = new AudioContextClass();
        if (audioContext.state === 'suspended') {
          audioContext.resume();
        }
      }
    } else {
      // Pause all audio when disabled
      this.pauseMusic();
      for (const sound of this.sounds.values()) {
        sound.pause();
      }
    }
  }
  
  createSpatialSound(id: string, src: string | string[], _position: [number, number, number]): void {
    const sound = new Howl({
      src: Array.isArray(src) ? src : [src],
      volume: this.config.sfxVolume * this.config.masterVolume,
      // pos: position, // Note: pos property may not be available in current Howler.js version
      // panner: { // Note: panner property may not be available in current Howler.js version
      //   distanceModel: 'exponential',
      //   maxDistance: this.config.maxDistance,
      //   rolloffFactor: this.config.rolloffFactor
      // }
    });
    
    this.sounds.set(id, sound);
  }
  
  updateSpatialSound(id: string, position: [number, number, number]): void {
    const sound = this.sounds.get(id);
    if (sound) {
      sound.pos(position[0], position[1], position[2]);
    }
  }
  
  update(_deltaTime: number): void {
    // Update spatial audio if enabled
    if (this.config.spatialAudio && this.listener) {
      // Update listener position and orientation
      // This would be called from the camera system
    }
  }
  
  getConfig(): AudioConfig {
    return { ...this.config };
  }
  
  getSound(id: string): Howl | undefined {
    return this.sounds.get(id);
  }
  
  getMusic(): Howl | null {
    return this.music;
  }
  
  destroy(): void {
    // Stop and unload all sounds
    for (const sound of this.sounds.values()) {
      sound.unload();
    }
    this.sounds.clear();
    
    // Stop and unload music
    if (this.music) {
      this.music.unload();
      this.music = null;
    }
    
    console.log('Audio system destroyed');
  }
}
