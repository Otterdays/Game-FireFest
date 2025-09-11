# Fire-Fest Documentation

Welcome to the Fire-Fest documentation! This directory contains all the technical documentation, project information, and reference materials for the Fire-Fest game.

## 📁 Directory Structure

### `/project/` - Project Management
- **CHANGELOG.md** - Version history and updates
- **CONTRIBUTING.md** - Guidelines for contributors
- **GIT_SETUP.md** - Git configuration and setup instructions
- **scratchpad.md** - Development notes and progress tracking
- **SUMMARY.md** - Project overview and current status

### `/reference/` - Technical Reference
- **three.js-dump.md** - Three.js API reference and knowledge base
- **three.js-dump_2.md** - Additional Three.js reference material

### Root Documentation Files
- **ARCHITECTURE.md** - System architecture and design patterns
- **COMPONENTS.md** - Component system documentation
- **TECH_STACK.md** - Technology stack overview
- **THREE_JS_KNOWLEDGE_BASE.md** - Comprehensive Three.js knowledge base

## 🚀 Quick Start

1. **New to the project?** Start with [SUMMARY.md](./project/SUMMARY.md)
2. **Want to contribute?** Read [CONTRIBUTING.md](./project/CONTRIBUTING.md)
3. **Need technical details?** Check [ARCHITECTURE.md](./ARCHITECTURE.md)
4. **Three.js questions?** Browse [THREE_JS_KNOWLEDGE_BASE.md](./THREE_JS_KNOWLEDGE_BASE.md)

Controls: `W A S D` to move, Mouse to look (pointer-lock), `Space` to jump, `Esc` pause.

## 📚 Documentation Guidelines

- Keep documentation up-to-date with code changes
- Use clear, concise language
- Include code examples where helpful
- Update the scratchpad regularly during development

## 🔗 External Links

- [Game Repository](https://github.com/AfyKirby1/Fire-Fest)
- [Live Demo](https://fire-fest-game.vercel.app)
- [Three.js Documentation](https://threejs.org/docs/)

---

*Last updated: 2025*
# Fire-Fest Technology Stack

## 🚀 Bleeding-Edge Technologies

This document outlines the cutting-edge technologies powering Fire-Fest, selected for maximum performance, developer experience, and future-proofing.

## 🎮 Core Game Technologies

### Three.js Ecosystem
```json
{
  "three": "^0.160.0",
  "@types/three": "^0.160.0",
  "three-stdlib": "^2.28.0",
  "postprocessing": "^6.33.0"
}
```

**Why Three.js r160+?**
- Latest WebGL 2.0 features
- Improved performance with WebGPU support
- Enhanced PBR material system
- Better TypeScript integration
- Advanced post-processing pipeline

### Physics Engine (-THE_PHS-X_ENGN-)
```json
{
  "cannon-es": "^0.20.0",
  "ammo.js": "^0.24.0"
}
```

**Cannon.js vs Ammo.js:**
- **Cannon.js**: Pure JavaScript, lightweight, good for web
- **Ammo.js**: Bullet Physics port, more accurate, better for complex simulations

### Networking & Real-time
```json
{
  "socket.io-client": "^4.7.5",
  "socket.io": "^4.7.5",
  "webrtc": "^1.5.0",
  "peerjs": "^1.5.2"
}
```

**Multi-layered Networking:**
- **WebRTC**: P2P for low-latency player interactions
- **Socket.io**: Reliable server communication
- **WebSockets**: Fallback for older browsers

## 🛠️ Development Stack

### Build System (-THE_BRAIN_ENGN-)
```json
{
  "vite": "^5.0.0",
  "typescript": "^5.3.0",
  "tsx": "^4.6.0"
}
```

**Vite 5.0 Benefits:**
- Lightning-fast HMR (Hot Module Replacement)
- Native ESM support
- Optimized production builds
- Built-in TypeScript support
- Advanced code splitting

### TypeScript Configuration
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "exactOptionalPropertyTypes": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "useDefineForClassFields": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true
  }
}
```

### Code Quality
```json
{
  "eslint": "^8.55.0",
  "@typescript-eslint/eslint-plugin": "^6.15.0",
  "@typescript-eslint/parser": "^6.15.0",
  "prettier": "^3.1.1",
  "husky": "^8.0.3",
  "lint-staged": "^15.2.0"
}
```

## 🎨 Graphics & Rendering

### Advanced Shaders
```glsl
// Custom PBR Shader Example
#version 300 es
precision highp float;

uniform sampler2D uAlbedoMap;
uniform sampler2D uNormalMap;
uniform sampler2D uRoughnessMap;
uniform sampler2D uMetallicMap;

in vec2 vUv;
in vec3 vNormal;
in vec3 vPosition;

out vec4 fragColor;

void main() {
    vec3 albedo = texture(uAlbedoMap, vUv).rgb;
    vec3 normal = texture(uNormalMap, vUv).rgb;
    float roughness = texture(uRoughnessMap, vUv).r;
    float metallic = texture(uMetallicMap, vUv).r;
    
    // PBR lighting calculations
    vec3 color = calculatePBR(albedo, normal, roughness, metallic);
    fragColor = vec4(color, 1.0);
}
```

### Post-Processing Pipeline
```typescript
import { EffectComposer, RenderPass, SSAOPass, BloomPass } from 'postprocessing';

class PostProcessingPipeline {
  private composer: EffectComposer;
  
  constructor(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera) {
    this.composer = new EffectComposer(renderer);
    
    // Base render pass
    this.composer.addPass(new RenderPass(scene, camera));
    
    // SSAO for ambient occlusion
    this.composer.addPass(new SSAOPass(scene, camera));
    
    // Bloom for glowing effects
    this.composer.addPass(new BloomPass());
    
    // Tone mapping and color grading
    this.composer.addPass(new ToneMappingPass());
  }
}
```

## 🌐 Web APIs & Standards

### WebGL 2.0 Features
```typescript
// Advanced WebGL 2.0 Usage
class AdvancedRenderer extends THREE.WebGLRenderer {
  constructor() {
    super({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      precision: 'highp'
    });
    
    // Enable WebGL 2.0 extensions
    this.capabilities.logarithmicDepthBuffer = true;
    this.capabilities.floatTextures = true;
    this.capabilities.vertexTextures = true;
  }
}
```

### WebXR Integration
```typescript
import { WebXRManager } from 'three/examples/jsm/webxr/WebXRManager';

class XRSupport {
  private xrManager: WebXRManager;
  
  async initializeXR(): Promise<boolean> {
    if ('xr' in navigator) {
      this.xrManager = new WebXRManager(this.renderer);
      return await this.xrManager.isSessionSupported('immersive-vr');
    }
    return false;
  }
}
```

### Web Workers for Performance
```typescript
// Physics Worker
class PhysicsWorker {
  private worker: Worker;
  
  constructor() {
    this.worker = new Worker('/workers/physics.worker.js');
    this.worker.postMessage({ type: 'init', config: physicsConfig });
  }
  
  step(deltaTime: number, bodies: PhysicsBody[]): Promise<PhysicsResult> {
    return new Promise((resolve) => {
      this.worker.postMessage({ type: 'step', deltaTime, bodies });
      this.worker.onmessage = (e) => resolve(e.data);
    });
  }
}
```

## 🗄️ Data Management

### State Management
```typescript
import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';

interface GameState {
  players: Map<string, Player>;
  world: World;
  ui: UIState;
  
  // Actions
  addPlayer: (player: Player) => void;
  updateWorld: (world: World) => void;
  setUIState: (state: UIState) => void;
}

const useGameStore = create<GameState>()(
  subscribeWithSelector((set, get) => ({
    players: new Map(),
    world: new World(),
    ui: { menu: 'main', hud: true },
    
    addPlayer: (player) => set((state) => ({
      players: new Map(state.players).set(player.id, player)
    })),
    
    updateWorld: (world) => set({ world }),
    setUIState: (ui) => set({ ui })
  }))
);
```

### Asset Management
```typescript
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader';

class AssetManager {
  private loaders = {
    gltf: new GLTFLoader(),
    draco: new DRACOLoader(),
    ktx2: new KTX2Loader()
  };
  
  async loadModel(path: string): Promise<THREE.Group> {
    const gltf = await this.loaders.gltf.loadAsync(path);
    return gltf.scene;
  }
  
  async loadTexture(path: string): Promise<THREE.Texture> {
    const loader = new THREE.TextureLoader();
    return loader.loadAsync(path);
  }
}
```

## 🧪 Testing Framework

### Vitest Configuration
```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts']
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
});
```

### Testing Utilities
```typescript
// Test helpers for Three.js
export class TestRenderer {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.Camera;
  
  constructor() {
    this.renderer = new THREE.WebGLRenderer({ antialias: false });
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
  }
  
  render(): void {
    this.renderer.render(this.scene, this.camera);
  }
  
  dispose(): void {
    this.renderer.dispose();
  }
}
```

## 📦 Package Management

### Modern Package.json
```json
{
  "type": "module",
  "engines": {
    "node": ">=20.0.0",
    "npm": ">=10.0.0"
  },
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "vitest",
    "test:ui": "vitest --ui",
    "lint": "eslint src --ext .ts,.tsx",
    "format": "prettier --write src",
    "prepare": "husky install"
  }
}
```

## 🚀 Performance Optimizations

### Code Splitting
```typescript
// Dynamic imports for better performance
const loadGameModule = async () => {
  const { GameEngine } = await import('./core/GameEngine');
  return new GameEngine();
};

const loadUIModule = async () => {
  const { UIManager } = await import('./ui/UIManager');
  return new UIManager();
};
```

### Memory Management
```typescript
class ObjectPool<T> {
  private pool: T[] = [];
  private createFn: () => T;
  
  constructor(createFn: () => T, initialSize: number = 10) {
    this.createFn = createFn;
    for (let i = 0; i < initialSize; i++) {
      this.pool.push(this.createFn());
    }
  }
  
  get(): T {
    return this.pool.pop() || this.createFn();
  }
  
  release(obj: T): void {
    this.pool.push(obj);
  }
}
```

## 🔧 Development Tools

### VS Code Extensions
```json
{
  "recommendations": [
    "ms-vscode.vscode-typescript-next",
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "ms-vscode.vscode-eslint",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense"
  ]
}
```

### Debugging Tools
```typescript
// Performance monitoring
class PerformanceMonitor {
  private metrics: Map<string, number[]> = new Map();
  
  startTiming(name: string): void {
    performance.mark(`${name}-start`);
  }
  
  endTiming(name: string): number {
    performance.mark(`${name}-end`);
    performance.measure(name, `${name}-start`, `${name}-end`);
    
    const measure = performance.getEntriesByName(name)[0];
    const duration = measure.duration;
    
    if (!this.metrics.has(name)) {
      this.metrics.set(name, []);
    }
    this.metrics.get(name)!.push(duration);
    
    return duration;
  }
  
  getAverageTime(name: string): number {
    const times = this.metrics.get(name) || [];
    return times.reduce((a, b) => a + b, 0) / times.length;
  }
}
```

This technology stack represents the cutting edge of web development, optimized for building high-performance, scalable Three.js games. Each technology has been carefully selected for its performance characteristics, developer experience, and future-proofing capabilities.
