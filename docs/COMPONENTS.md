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
