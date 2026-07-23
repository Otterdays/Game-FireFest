import { BaseComponent } from '../../core/Component';
import * as THREE from 'three';

export interface PlayerNameConfig {
  name: string;
  fontSize: number;
  fontColor: string;
  backgroundColor: string;
  backgroundOpacity: number;
  padding: number;
  offset: THREE.Vector3;
  maxDistance: number;
  fadeDistance: number;
}

export class PlayerName extends BaseComponent {
  private config: PlayerNameConfig;
  private canvas: HTMLCanvasElement;
  private texture: THREE.CanvasTexture;
  private sprite: THREE.Sprite;
  private material: THREE.SpriteMaterial;
  private camera: THREE.Camera | null = null;

  constructor(entity: any, config: Partial<PlayerNameConfig> = {}) {
    super(entity);
    
    this.config = {
      name: 'Bean',
      fontSize: 24,
      fontColor: '#ffffff',
      backgroundColor: '#000000',
      backgroundOpacity: 0.7,
      padding: 8,
      offset: new THREE.Vector3(0, 2.5, 0), // Above player head
      maxDistance: 100,
      fadeDistance: 80,
      ...config
    };

    // Create canvas for text rendering
    this.canvas = document.createElement('canvas');
    this.canvas.width = 256;
    this.canvas.height = 64;
    
    // Create texture from canvas
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.needsUpdate = true;
    
    // Create sprite material
    this.material = new THREE.SpriteMaterial({
      map: this.texture,
      transparent: true,
      alphaTest: 0.01,
      depthTest: false,
      depthWrite: false,
      color: 0xffffff // White color
    });
    
    // Create sprite
    this.sprite = new THREE.Sprite(this.material);
    this.sprite.scale.set(4, 1, 1); // Make it larger and more visible
    this.sprite.position.copy(this.config.offset);
    
    // Initially visible for testing
    this.sprite.visible = true;
  }

  async initialize(): Promise<void> {
    this.updateNameTexture();
    console.log(`Player name component initialized for: ${this.config.name}`);
    return Promise.resolve();
  }

  update(_deltaTime: number): void {
    if (!this.active) {
      console.log('PlayerName not active');
      return;
    }
    
    if (!this.camera) {
      console.log('PlayerName no camera');
      return;
    }

    // Update sprite position relative to entity
    this.sprite.position.copy(this.entity.transform.position).add(this.config.offset);
    
    // Calculate distance to camera
    const distance = this.sprite.position.distanceTo(this.camera.position);
    
    // Always visible for debugging
    this.sprite.visible = true;
    this.material.opacity = 1.0;
    
    // Make sprite always face camera (billboard effect)
    this.sprite.lookAt(this.camera.position);
    
    // Debug logging (reduced frequency)
    if (Math.random() < 0.001) { // Log very occasionally to avoid spam
      console.log(`Name bubble - Position: ${this.sprite.position.x.toFixed(2)}, ${this.sprite.position.y.toFixed(2)}, ${this.sprite.position.z.toFixed(2)}, Visible: ${this.sprite.visible}, Distance: ${distance.toFixed(2)}`);
    }
  }

  private updateNameTexture(): void {
    const ctx = this.canvas.getContext('2d');
    if (!ctx) {
      console.error('Failed to get 2D context for name bubble');
      return;
    }

    console.log(`Updating name texture for: ${this.config.name}`);

    // Clear canvas
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Set font
    ctx.font = `bold ${this.config.fontSize}px Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Measure text
    const textMetrics = ctx.measureText(this.config.name);
    const textWidth = textMetrics.width;
    const textHeight = this.config.fontSize;
    
    // Calculate background dimensions
    const bgWidth = textWidth + (this.config.padding * 2);
    const bgHeight = textHeight + (this.config.padding * 2);
    
    // Draw background
    ctx.fillStyle = this.config.backgroundColor;
    ctx.globalAlpha = this.config.backgroundOpacity;
    ctx.fillRect(
      (this.canvas.width - bgWidth) / 2,
      (this.canvas.height - bgHeight) / 2,
      bgWidth,
      bgHeight
    );
    
    // Draw text
    ctx.globalAlpha = 1.0;
    ctx.fillStyle = this.config.fontColor;
    ctx.fillText(
      this.config.name,
      this.canvas.width / 2,
      this.canvas.height / 2
    );
    
    // Update texture
    this.texture.needsUpdate = true;
    
    console.log(`Name texture updated - Canvas size: ${this.canvas.width}x${this.canvas.height}, Text: ${this.config.name}`);
  }

  setName(name: string): void {
    this.config.name = name;
    this.updateNameTexture();
  }

  getName(): string {
    return this.config.name;
  }

  setCamera(camera: THREE.Camera): void {
    this.camera = camera;
  }

  getSprite(): THREE.Sprite {
    return this.sprite;
  }

  setVisible(visible: boolean): void {
    this.sprite.visible = visible;
  }

  isVisible(): boolean {
    return this.sprite.visible;
  }

  updateConfig(config: Partial<PlayerNameConfig>): void {
    this.config = { ...this.config, ...config };
    this.updateNameTexture();
  }

  destroy(): void {
    this.texture.dispose();
    this.material.dispose();
    this.sprite.geometry.dispose();
    console.log(`Player name component destroyed for: ${this.config.name}`);
  }

  serialize(): any {
    return {
      name: this.config.name,
      fontSize: this.config.fontSize,
      fontColor: this.config.fontColor,
      backgroundColor: this.config.backgroundColor,
      backgroundOpacity: this.config.backgroundOpacity,
      padding: this.config.padding,
      offset: this.config.offset.toArray(),
      maxDistance: this.config.maxDistance,
      fadeDistance: this.config.fadeDistance
    };
  }

  deserialize(data: any): void {
    this.config.name = data.name;
    this.config.fontSize = data.fontSize;
    this.config.fontColor = data.fontColor;
    this.config.backgroundColor = data.backgroundColor;
    this.config.backgroundOpacity = data.backgroundOpacity;
    this.config.padding = data.padding;
    this.config.offset.fromArray(data.offset);
    this.config.maxDistance = data.maxDistance;
    this.config.fadeDistance = data.fadeDistance;
    this.updateNameTexture();
  }
}
