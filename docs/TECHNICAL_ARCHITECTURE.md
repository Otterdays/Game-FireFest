# Fire-Fest Architecture Guide

## 🏗️ System Architecture Overview

Fire-Fest is built using a modular, component-based architecture designed for scalability, maintainability, and performance. The system follows modern software engineering principles with clear separation of concerns.

## 🎯 Core Design Principles

### 1. Modularity
- Each system is self-contained with clear interfaces
- Components can be developed and tested independently
- Easy to add new features without affecting existing code

### 2. Performance First
- Optimized rendering pipeline with LOD systems
- Efficient memory management
- Background processing with Web Workers

### 3. Scalability
- Support for 16-64+ concurrent players
- Horizontal scaling capabilities
- Efficient networking protocols

### 4. Maintainability
- TypeScript for type safety
- Comprehensive testing suite
- Clear documentation and code comments

## 🏛️ System Architecture

```mermaid
graph TB
    subgraph "Client Side"
        UI[UI System]
        Game[Game Engine]
        Net[Networking]
        Audio[Audio System]
        Render[Render System]
    end
    
    subgraph "Server Side"
        GameServer[Game Server]
        Auth[Authentication]
        Match[Matchmaking]
        DB[(Database)]
    end
    
    subgraph "External Services"
        CDN[Asset CDN]
        Analytics[Analytics]
        Monitoring[Monitoring]
    end
    
    UI --> Game
    Game --> Net
    Game --> Audio
    Game --> Render
    Net --> GameServer
    GameServer --> Auth
    GameServer --> Match
    GameServer --> DB
    Game --> CDN
    GameServer --> Analytics
    GameServer --> Monitoring
```

## 🧩 Component Architecture

### Core Systems

#### 1. Game Engine Core (`src/core/`)
```typescript
interface THE_BRAIN_ENGN {
  initialize(): Promise<void>;
  update(deltaTime: number): void;
  render(): void;
  destroy(): void;
}

interface GameState {
  players: Map<string, Player>;
  entities: Map<string, Entity>;
  world: World;
  physics: THE_PHS_X_ENGN;
}
```

#### 2. Entity Component System (`src/entities/`)
```typescript
interface Entity {
  id: string;
  components: Map<string, Component>;
  transform: Transform;
  active: boolean;
}

interface Component {
  entity: Entity;
  update(deltaTime: number): void;
  destroy(): void;
}
```

#### 3. Physics System (`src/systems/physics/`)
```typescript
interface THE_PHS_X_ENGN {
  world: CANNON.World;
  bodies: Map<string, CANNON.Body>;
  constraints: CANNON.Constraint[];
  
  addBody(body: CANNON.Body): void;
  removeBody(body: CANNON.Body): void;
  step(deltaTime: number): void;
}
```

#### 4. Rendering System (`src/systems/rendering/`)
```typescript
interface RenderSystem {
  scene: THREE.Scene;
  camera: THREE.Camera;
  renderer: THREE.WebGLRenderer;
  postProcessing: PostProcessingPipeline;
  
  addObject(object: THREE.Object3D): void;
  removeObject(object: THREE.Object3D): void;
  render(): void;
}
```

## 🔄 Data Flow Architecture

### 1. Game Loop
```typescript
class GameLoop {
  private lastTime = 0;
  private targetFPS = 60;
  private targetFrameTime = 1000 / this.targetFPS;
  
  async run(): Promise<void> {
    const currentTime = performance.now();
    const deltaTime = currentTime - this.lastTime;
    
    if (deltaTime >= this.targetFrameTime) {
      this.update(deltaTime);
      this.render();
      this.lastTime = currentTime;
    }
    
    requestAnimationFrame(() => this.run());
  }
  
  private update(deltaTime: number): void {
    this.physics.step(deltaTime); // THE_PHS-X_ENGN
    this.entities.forEach(entity => entity.update(deltaTime));
    this.networking.update(deltaTime);
  }
  
  private render(): void {
    this.renderer.render();
  }
}
```

### 2. Event System
```typescript
interface EventSystem {
  listeners: Map<string, Function[]>;
  
  on(event: string, callback: Function): void;
  off(event: string, callback: Function): void;
  emit(event: string, data?: any): void;
}

// Usage
this.events.on('player:shoot', (weapon, target) => {
  this.weaponSystem.fire(weapon, target);
});
```

## 🌐 Networking Architecture

### Client-Server Model
```typescript
interface NetworkManager {
  socket: Socket;
  connected: boolean;
  latency: number;
  
  connect(serverUrl: string): Promise<void>;
  disconnect(): void;
  send(event: string, data: any): void;
  on(event: string, callback: Function): void;
}

// Message Types
interface NetworkMessage {
  type: 'player:move' | 'player:shoot' | 'game:state' | 'chat:message';
  data: any;
  timestamp: number;
  playerId: string;
}
```

### State Synchronization
```typescript
interface GameStateSync {
  lastSyncTime: number;
  syncInterval: number;
  
  syncPlayerState(player: Player): void;
  syncWorldState(world: World): void;
  interpolateState(oldState: any, newState: any, alpha: number): any;
}
```

## 🎨 Rendering Pipeline

### 1. Forward Rendering Pipeline
```typescript
class RenderPipeline {
  private stages: RenderStage[] = [
    new GeometryStage(),
    new LightingStage(),
    new PostProcessingStage(),
    new UIRenderStage()
  ];
  
  render(scene: THREE.Scene, camera: THREE.Camera): void {
    this.stages.forEach(stage => {
      stage.render(scene, camera);
    });
  }
}
```

### 2. LOD System
```typescript
interface LODManager {
  levels: LODLevel[];
  
  updateLOD(object: THREE.Object3D, camera: THREE.Camera): void;
  calculateDistance(object: THREE.Object3D, camera: THREE.Camera): number;
}

interface LODLevel {
  distance: number;
  geometry: THREE.Geometry;
  material: THREE.Material;
}
```

## 🔧 Performance Optimization

### 1. Memory Management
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

### 2. Culling Systems
```typescript
interface CullingSystem {
  frustum: THREE.Frustum;
  
  frustumCull(objects: THREE.Object3D[], camera: THREE.Camera): THREE.Object3D[];
  occlusionCull(objects: THREE.Object3D[], camera: THREE.Camera): THREE.Object3D[];
}
```

## 🧪 Testing Architecture

### 1. Unit Testing
```typescript
describe('THE_PHS_X_ENGN', () => {
  let physics: THE_PHS_X_ENGN;
  
  beforeEach(() => {
    physics = new THE_PHS_X_ENGN();
  });
  
  it('should add body to world', () => {
    const body = new CANNON.Body({ mass: 1 });
    physics.addBody(body);
    expect(physics.world.bodies).toContain(body);
  });
});
```

### 2. Integration Testing
```typescript
describe('Game Integration', () => {
  it('should handle player movement', async () => {
    const game = new THE_BRAIN_ENGN();
    await game.initialize();
    
    const player = game.createPlayer('test-player');
    player.move(new THREE.Vector3(1, 0, 0));
    
    expect(player.position.x).toBe(1);
  });
});
```

## 📊 Monitoring & Analytics

### 1. Performance Monitoring
```typescript
interface PerformanceMonitor {
  fps: number;
  frameTime: number;
  memoryUsage: number;
  
  startFrame(): void;
  endFrame(): void;
  getMetrics(): PerformanceMetrics;
}
```

### 2. Error Tracking
```typescript
interface ErrorTracker {
  captureException(error: Error, context?: any): void;
  captureMessage(message: string, level: 'info' | 'warning' | 'error'): void;
}
```

## 🔒 Security Architecture

### 1. Client-Side Validation
```typescript
interface ValidationRules {
  playerMovement: {
    maxSpeed: number;
    maxDistance: number;
    allowedActions: string[];
  };
  
  weaponFiring: {
    maxRange: number;
    cooldownTime: number;
    ammoLimit: number;
  };
}
```

### 2. Server-Side Verification
```typescript
interface ServerValidator {
  validatePlayerAction(action: PlayerAction): boolean;
  validateWeaponFire(fire: WeaponFire): boolean;
  validateMovement(movement: Movement): boolean;
}
```

## 🚀 Deployment Architecture

### 1. Build Pipeline
```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]
    
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build
      - run: npm run test
```

### 2. CDN Distribution
```typescript
interface AssetManager {
  baseUrl: string;
  cache: Map<string, any>;
  
  loadAsset(path: string): Promise<any>;
  preloadAssets(assets: string[]): Promise<void>;
}
```

This architecture provides a solid foundation for building a scalable, maintainable, and high-performance Three.js battlefield game. Each component is designed to be modular, testable, and optimized for the latest web technologies.
# Fire-Fest Component Architecture

## 🧩 Component System Overview

Fire-Fest uses a modular, component-based architecture where each game element is broken down into small, focused components. This approach maximizes reusability, testability, and maintainability while minimizing token consumption during development.

## 🏗️ Core Component Structure

### Base Component Interface
```typescript
// src/core/Component.ts
export interface Component {
  readonly id: string;
  readonly entity: Entity;
  readonly active: boolean;
  
  initialize(): Promise<void>;
  update(deltaTime: number): void;
  destroy(): void;
  serialize(): any;
  deserialize(data: any): void;
}

export abstract class BaseComponent implements Component {
  public readonly id: string;
  public readonly entity: Entity;
  public active: boolean = true;
  
  constructor(entity: Entity) {
    this.id = nanoid();
    this.entity = entity;
  }
  
  abstract initialize(): Promise<void>;
  abstract update(deltaTime: number): void;
  abstract destroy(): void;
  abstract serialize(): any;
  abstract deserialize(data: any): void;
}
```

## 🎮 Game Components

### 1. Player Components

#### PlayerController
```typescript
// src/components/player/PlayerController.ts
export class PlayerController extends BaseComponent {
  private inputManager: InputManager;
  private movementSpeed: number = 5.0;
  private jumpForce: number = 10.0;
  
  async initialize(): Promise<void> {
    this.inputManager = new InputManager();
    await this.inputManager.initialize();
  }
  
  update(deltaTime: number): void {
    if (!this.active) return;
    
    const input = this.inputManager.getInput();
    this.handleMovement(input, deltaTime);
    this.handleJump(input);
  }
  
  private handleMovement(input: InputState, deltaTime: number): void {
    const direction = new THREE.Vector3();
    
    if (input.moveForward) direction.z -= 1;
    if (input.moveBackward) direction.z += 1;
    if (input.moveLeft) direction.x -= 1;
    if (input.moveRight) direction.x += 1;
    
    direction.normalize();
    direction.multiplyScalar(this.movementSpeed * deltaTime);
    
    this.entity.transform.position.add(direction);
  }
}
```

#### PlayerHealth
```typescript
// src/components/player/PlayerHealth.ts
export class PlayerHealth extends BaseComponent {
  private maxHealth: number = 100;
  private currentHealth: number = 100;
  private isDead: boolean = false;
  
  takeDamage(amount: number): void {
    this.currentHealth = Math.max(0, this.currentHealth - amount);
    
    if (this.currentHealth <= 0 && !this.isDead) {
      this.die();
    }
  }
  
  heal(amount: number): void {
    this.currentHealth = Math.min(this.maxHealth, this.currentHealth + amount);
  }
  
  private die(): void {
    this.isDead = true;
    this.entity.emit('player:death', { player: this.entity });
  }
}
```

#### PlayerInventory
```typescript
// src/components/player/PlayerInventory.ts
export class PlayerInventory extends BaseComponent {
  private weapons: Weapon[] = [];
  private activeWeaponIndex: number = 0;
  private maxWeapons: number = 3;
  
  addWeapon(weapon: Weapon): boolean {
    if (this.weapons.length >= this.maxWeapons) {
      return false;
    }
    
    this.weapons.push(weapon);
    return true;
  }
  
  switchWeapon(index: number): void {
    if (index >= 0 && index < this.weapons.length) {
      this.activeWeaponIndex = index;
      this.entity.emit('weapon:switch', { weapon: this.getActiveWeapon() });
    }
  }
  
  getActiveWeapon(): Weapon | null {
    return this.weapons[this.activeWeaponIndex] || null;
  }
}
```

### 2. Weapon Components

#### WeaponBase
```typescript
// src/components/weapons/WeaponBase.ts
export abstract class WeaponBase extends BaseComponent {
  protected damage: number;
  protected range: number;
  protected fireRate: number;
  protected ammo: number;
  protected maxAmmo: number;
  protected lastFireTime: number = 0;
  
  abstract fire(target: THREE.Vector3): void;
  abstract reload(): void;
  abstract getWeaponType(): WeaponType;
}
```

#### AssaultRifle
```typescript
// src/components/weapons/AssaultRifle.ts
export class AssaultRifle extends WeaponBase {
  constructor(entity: Entity) {
    super(entity);
    this.damage = 25;
    this.range = 200;
    this.fireRate = 600; // rounds per minute
    this.maxAmmo = 30;
    this.ammo = this.maxAmmo;
  }
  
  fire(target: THREE.Vector3): void {
    const now = Date.now();
    const fireInterval = 60000 / this.fireRate;
    
    if (now - this.lastFireTime < fireInterval || this.ammo <= 0) {
      return;
    }
    
    this.ammo--;
    this.lastFireTime = now;
    
    // Create bullet
    const bullet = this.createBullet(target);
    this.entity.emit('weapon:fire', { bullet, weapon: this });
  }
  
  private createBullet(target: THREE.Vector3): Bullet {
    const direction = target.clone().sub(this.entity.transform.position).normalize();
    return new Bullet(this.entity.transform.position, direction, this.damage, this.range);
  }
}
```

#### SniperRifle
```typescript
// src/components/weapons/SniperRifle.ts
export class SniperRifle extends WeaponBase {
  constructor(entity: Entity) {
    super(entity);
    this.damage = 100;
    this.range = 500;
    this.fireRate = 60; // much slower
    this.maxAmmo = 5;
    this.ammo = this.maxAmmo;
  }
  
  fire(target: THREE.Vector3): void {
    // Sniper-specific firing logic
    // Higher damage, longer range, slower fire rate
  }
}
```

### 3. Physics Components

#### RigidBody
```typescript
// src/components/physics/RigidBody.ts
export class RigidBody extends BaseComponent {
  private body: CANNON.Body;
  private mass: number;
  private shape: CANNON.Shape;
  
  constructor(entity: Entity, mass: number = 1, shape: CANNON.Shape) {
    super(entity);
    this.mass = mass;
    this.shape = shape;
    this.body = new CANNON.Body({ mass, shape });
  }
  
  async initialize(): Promise<void> {
    this.body.position.set(
      this.entity.transform.position.x,
      this.entity.transform.position.y,
      this.entity.transform.position.z
    );
    
    PhysicsWorld.instance.addBody(this.body);
  }
  
  update(deltaTime: number): void {
    // Sync physics body with entity transform
    this.entity.transform.position.set(
      this.body.position.x,
      this.body.position.y,
      this.body.position.z
    );
    
    this.entity.transform.rotation.set(
      this.body.quaternion.x,
      this.body.quaternion.y,
      this.body.quaternion.z,
      this.body.quaternion.w
    );
  }
}
```

#### Collider
```typescript
// src/components/physics/Collider.ts
export class Collider extends BaseComponent {
  private shape: CANNON.Shape;
  private isTrigger: boolean = false;
  
  constructor(entity: Entity, shape: CANNON.Shape, isTrigger: boolean = false) {
    super(entity);
    this.shape = shape;
    this.isTrigger = isTrigger;
  }
  
  onCollisionEnter(other: Entity): void {
    this.entity.emit('collision:enter', { other });
  }
  
  onCollisionExit(other: Entity): void {
    this.entity.emit('collision:exit', { other });
  }
}
```

### 4. Rendering Components

#### MeshRenderer
```typescript
// src/components/rendering/MeshRenderer.ts
export class MeshRenderer extends BaseComponent {
  private mesh: THREE.Mesh;
  private material: THREE.Material;
  private geometry: THREE.Geometry;
  
  constructor(entity: Entity, geometry: THREE.Geometry, material: THREE.Material) {
    super(entity);
    this.geometry = geometry;
    this.material = material;
    this.mesh = new THREE.Mesh(geometry, material);
  }
  
  async initialize(): Promise<void> {
    RenderSystem.instance.addObject(this.mesh);
  }
  
  update(deltaTime: number): void {
    // Sync mesh with entity transform
    this.mesh.position.copy(this.entity.transform.position);
    this.mesh.rotation.copy(this.entity.transform.rotation);
    this.mesh.scale.copy(this.entity.transform.scale);
  }
}
```

#### ParticleSystem
```typescript
// src/components/rendering/ParticleSystem.ts
export class ParticleSystem extends BaseComponent {
  private particles: THREE.Points;
  private geometry: THREE.BufferGeometry;
  private material: THREE.PointsMaterial;
  private particleCount: number = 1000;
  
  async initialize(): Promise<void> {
    this.geometry = new THREE.BufferGeometry();
    this.material = new THREE.PointsMaterial({
      color: 0xff0000,
      size: 0.1,
      transparent: true,
      opacity: 0.8
    });
    
    this.particles = new THREE.Points(this.geometry, this.material);
    RenderSystem.instance.addObject(this.particles);
  }
  
  update(deltaTime: number): void {
    // Update particle positions
    const positions = this.geometry.attributes.position.array as Float32Array;
    
    for (let i = 0; i < this.particleCount; i++) {
      positions[i * 3] += Math.random() * 0.01 - 0.005;
      positions[i * 3 + 1] += Math.random() * 0.01 - 0.005;
      positions[i * 3 + 2] += Math.random() * 0.01 - 0.005;
    }
    
    this.geometry.attributes.position.needsUpdate = true;
  }
}
```

### 5. Audio Components

#### AudioSource
```typescript
// src/components/audio/AudioSource.ts
export class AudioSource extends BaseComponent {
  private sound: Howl;
  private volume: number = 1.0;
  private loop: boolean = false;
  private spatial: boolean = false;
  
  constructor(entity: Entity, soundFile: string, options: AudioOptions = {}) {
    super(entity);
    this.sound = new Howl({
      src: [soundFile],
      volume: options.volume || 1.0,
      loop: options.loop || false,
      spatial: options.spatial || false
    });
  }
  
  play(): void {
    if (this.spatial) {
      this.sound.pos(
        this.entity.transform.position.x,
        this.entity.transform.position.y,
        this.entity.transform.position.z
      );
    }
    
    this.sound.play();
  }
  
  stop(): void {
    this.sound.stop();
  }
}
```

### 6. AI Components

#### AIBehavior
```typescript
// src/components/ai/AIBehavior.ts
export abstract class AIBehavior extends BaseComponent {
  protected state: AIState = AIState.Idle;
  protected target: Entity | null = null;
  protected lastUpdateTime: number = 0;
  
  abstract updateAI(deltaTime: number): void;
  
  update(deltaTime: number): void {
    if (!this.active) return;
    
    this.updateAI(deltaTime);
    this.lastUpdateTime = Date.now();
  }
  
  setState(newState: AIState): void {
    this.state = newState;
    this.entity.emit('ai:stateChange', { state: newState });
  }
}
```

#### PatrolBehavior
```typescript
// src/components/ai/PatrolBehavior.ts
export class PatrolBehavior extends AIBehavior {
  private waypoints: THREE.Vector3[] = [];
  private currentWaypointIndex: number = 0;
  private moveSpeed: number = 2.0;
  
  updateAI(deltaTime: number): void {
    if (this.waypoints.length === 0) return;
    
    const currentWaypoint = this.waypoints[this.currentWaypointIndex];
    const distance = this.entity.transform.position.distanceTo(currentWaypoint);
    
    if (distance < 1.0) {
      this.currentWaypointIndex = (this.currentWaypointIndex + 1) % this.waypoints.length;
    } else {
      this.moveTowards(currentWaypoint, deltaTime);
    }
  }
  
  private moveTowards(target: THREE.Vector3, deltaTime: number): void {
    const direction = target.clone().sub(this.entity.transform.position).normalize();
    const movement = direction.multiplyScalar(this.moveSpeed * deltaTime);
    this.entity.transform.position.add(movement);
  }
}
```

## 🔧 Component Management

### Component Registry
```typescript
// src/core/ComponentRegistry.ts
export class ComponentRegistry {
  private static components = new Map<string, ComponentConstructor>();
  
  static register<T extends Component>(
    name: string,
    constructor: ComponentConstructor<T>
  ): void {
    this.components.set(name, constructor);
  }
  
  static create(name: string, entity: Entity, ...args: any[]): Component {
    const Constructor = this.components.get(name);
    if (!Constructor) {
      throw new Error(`Component ${name} not registered`);
    }
    return new Constructor(entity, ...args);
  }
  
  static getRegisteredComponents(): string[] {
    return Array.from(this.components.keys());
  }
}

// Register components
ComponentRegistry.register('PlayerController', PlayerController);
ComponentRegistry.register('PlayerHealth', PlayerHealth);
ComponentRegistry.register('RigidBody', RigidBody);
ComponentRegistry.register('MeshRenderer', MeshRenderer);
```

### Entity-Component System
```typescript
// src/core/Entity.ts
export class Entity {
  public readonly id: string;
  public transform: Transform;
  private components = new Map<string, Component>();
  private eventEmitter = new EventEmitter();
  
  constructor(id?: string) {
    this.id = id || nanoid();
    this.transform = new Transform();
  }
  
  addComponent<T extends Component>(component: T): T {
    this.components.set(component.constructor.name, component);
    return component;
  }
  
  getComponent<T extends Component>(type: new (...args: any[]) => T): T | null {
    return (this.components.get(type.name) as T) || null;
  }
  
  removeComponent<T extends Component>(type: new (...args: any[]) => T): void {
    const component = this.components.get(type.name);
    if (component) {
      component.destroy();
      this.components.delete(type.name);
    }
  }
  
  update(deltaTime: number): void {
    for (const component of this.components.values()) {
      if (component.active) {
        component.update(deltaTime);
      }
    }
  }
  
  emit(event: string, data?: any): void {
    this.eventEmitter.emit(event, data);
  }
  
  on(event: string, callback: Function): void {
    this.eventEmitter.on(event, callback);
  }
}
```

This component architecture provides a solid foundation for building a scalable, maintainable Three.js game. Each component is focused on a single responsibility, making the codebase easier to understand, test, and modify.
