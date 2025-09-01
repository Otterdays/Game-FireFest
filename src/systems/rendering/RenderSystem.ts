import * as THREE from 'three';
import { EffectComposer, RenderPass } from 'postprocessing';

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
    this.camera.position.set(0, 5, 10);
    this.camera.lookAt(0, 0, 0);
    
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
  
  setCameraTarget(x: number, y: number, z: number): void {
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
