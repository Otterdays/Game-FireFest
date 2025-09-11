import * as THREE from 'three';
import { EffectComposer, RenderPass } from 'postprocessing';
import { CameraController } from './CameraController';

export interface RenderConfig {
  antialias: boolean;
  alpha: boolean;
  powerPreference: 'default' | 'high-performance' | 'low-power';
  precision: 'lowp' | 'mediump' | 'highp';
  shadowMap: boolean;
  shadowMapType: THREE.ShadowMapType;
}

export class RenderSystem {
  private canvas: HTMLCanvasElement;
  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private composer!: EffectComposer;
  private cameraController!: CameraController;
  
  private width: number;
  private height: number;
  private aspectRatio: number;
  
  private config: RenderConfig;
  
  constructor(canvas: HTMLCanvasElement, width: number, height: number, config?: Partial<RenderConfig>) {
    this.canvas = canvas;
    this.width = width;
    this.height = height;
    this.aspectRatio = width / height;
    
    this.config = {
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      precision: 'highp',
      shadowMap: true,
      shadowMapType: THREE.PCFSoftShadowMap,
      ...config
    };
  }
  
  async initialize(): Promise<void> {
    // Create renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: this.config.antialias,
      alpha: this.config.alpha,
      powerPreference: this.config.powerPreference,
      precision: this.config.precision
    });
    
    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Configure shadows
    if (this.config.shadowMap) {
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = this.config.shadowMapType;
    }
    
    // Create scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x87CEEB); // Sky blue
    
    // Create camera
    this.camera = new THREE.PerspectiveCamera(75, this.aspectRatio, 0.1, 1000);
    this.camera.position.set(0, 3, 8); // Start closer to where player will be
    this.camera.lookAt(0, 1, 0); // Look at where player will be
    
    // Create camera controller
    this.cameraController = new CameraController(this.camera, {
      offset: new THREE.Vector3(0, 1, 0), // Behind player
      lookAtOffset: new THREE.Vector3(0, 1, 0), // Look at player's head
      smoothness: 0.15,
      minDistance: 3,
      maxDistance: 15,
      mouseSensitivity: 0.05, // Increased from 0.01 to 0.05 (5x faster again, total 25x from original)
      pitchLimit: Math.PI / 3
    });
    
    // Create post-processing composer
    this.composer = new EffectComposer(this.renderer);
    
    // Add render pass
    const renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(renderPass);
    
    console.log('Render system initialized');
  }
  
  render(): void {
    this.composer.render();
  }
  
  update(deltaTime: number): void {
    this.cameraController.update(deltaTime);
  }
  
  setCameraTarget(target: THREE.Object3D | null): void {
    this.cameraController.setFollowTarget(target);
  }
  
  getCameraController(): CameraController {
    return this.cameraController;
  }
  
  resize(width: number, height: number): void {
    this.width = width;
    this.height = height;
    this.aspectRatio = width / height;
    
    this.camera.aspect = this.aspectRatio;
    this.camera.updateProjectionMatrix();
    
    this.renderer.setSize(width, height);
    this.composer.setSize(width, height);
  }
  
  addObject(object: THREE.Object3D): void {
    this.scene.add(object);
    console.log(`Added object to scene: ${object.type} at position:`, object.position);
    console.log(`Scene now has ${this.scene.children.length} objects`);
  }
  
  removeObject(object: THREE.Object3D): void {
    this.scene.remove(object);
  }
  
  addLight(light: THREE.Light): void {
    this.scene.add(light);
  }
  
  removeLight(light: THREE.Light): void {
    this.scene.remove(light);
  }
  
  setCameraPosition(x: number, y: number, z: number): void {
    this.camera.position.set(x, y, z);
  }
  
  setCameraLookAt(x: number, y: number, z: number): void {
    this.camera.lookAt(x, y, z);
  }
  
  getCamera(): THREE.PerspectiveCamera {
    return this.camera;
  }
  
  getScene(): THREE.Scene {
    return this.scene;
  }
  
  getRenderer(): THREE.WebGLRenderer {
    return this.renderer;
  }
  
  getComposer(): EffectComposer {
    return this.composer;
  }
  
  // Settings methods for SettingsSystem integration
  setResolution(resolution: string): void {
    const [width, height] = resolution.split('x').map(Number);
    if (width && height) {
      this.resize(width, height);
    }
  }
  
  setFullscreen(fullscreen: boolean): void {
    if (fullscreen) {
      if (this.canvas.requestFullscreen) {
        this.canvas.requestFullscreen().catch(err => {
          console.warn('Failed to enter fullscreen:', err);
        });
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(err => {
          console.warn('Failed to exit fullscreen:', err);
        });
      }
    }
  }
  
  setVSync(vsync: boolean): void {
    // VSync is typically handled by the browser/GPU
    // This is a placeholder for future implementation
    console.log(`VSync ${vsync ? 'enabled' : 'disabled'}`);
  }
  
  setAntiAliasing(antiAliasing: boolean): void {
    this.config.antialias = antiAliasing;
    // Note: This would require recreating the renderer to take effect
    console.log(`Anti-aliasing ${antiAliasing ? 'enabled' : 'disabled'}`);
  }
  
  setShadows(shadows: boolean): void {
    this.config.shadowMap = shadows;
    this.renderer.shadowMap.enabled = shadows;
  }
  
  setParticleEffects(particleEffects: boolean): void {
    // Placeholder for particle effects system
    console.log(`Particle effects ${particleEffects ? 'enabled' : 'disabled'}`);
  }
  
  setRenderDistance(renderDistance: number): void {
    this.camera.far = renderDistance;
    this.camera.updateProjectionMatrix();
  }
  
  setTextureQuality(textureQuality: string): void {
    // Placeholder for texture quality settings
    console.log(`Texture quality set to: ${textureQuality}`);
  }
  
  destroy(): void {
    this.composer.dispose();
    this.renderer.dispose();
    
    // Dispose of all materials and geometries
    this.scene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose();
        if (Array.isArray(object.material)) {
          object.material.forEach(material => material.dispose());
        } else {
          object.material.dispose();
        }
      }
    });
    
    console.log('Render system destroyed');
  }
}
