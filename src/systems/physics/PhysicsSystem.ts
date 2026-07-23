import * as CANNON from 'cannon-es'; // THE_PHS-X_ENGN - Advanced Physics Engine

export interface PhysicsConfig {
  gravity: number;
  timeStep: number;
  maxSubSteps: number;
  iterations: number;
  tolerance: number;
}

export class THE_PHS_X_ENGN {
  private world!: CANNON.World;
  private config: PhysicsConfig;
  private bodies = new Map<string, CANNON.Body>();
  private constraints: CANNON.Constraint[] = [];
  
  constructor(config?: Partial<PhysicsConfig>) {
    this.config = {
      gravity: -9.82,
      timeStep: 1 / 60,
      maxSubSteps: 3,
      iterations: 10,
      tolerance: 0.001,
      ...config
    };
  }
  
  async initialize(): Promise<void> {
    // Create physics world
    this.world = new CANNON.World();
    
    // Configure world
    this.world.gravity.set(0, this.config.gravity, 0);
    this.world.broadphase = new CANNON.NaiveBroadphase();
    this.world.allowSleep = true;

    // Stable character footing on the ground plane
    this.world.defaultContactMaterial.friction = 0.4;
    this.world.defaultContactMaterial.restitution = 0.0;
    
    // Add ground plane (single source of truth — GameEngine must NOT add another)
    this.createGround();
    
    console.log('-THE_PHS-X_ENGN- initialized');
  }
  
  private createGround(): void {
    const groundShape = new CANNON.Plane();
    const groundBody = new CANNON.Body({ mass: 0 });
    groundBody.addShape(groundShape);
    groundBody.quaternion.setFromAxisAngle(new CANNON.Vec3(1, 0, 0), -Math.PI / 2);
    groundBody.position.set(0, -1, 0);
    
    this.world.addBody(groundBody);
    this.bodies.set('ground', groundBody);
  }
  
  update(deltaTime: number): void {
    this.world.step(this.config.timeStep, deltaTime, this.config.maxSubSteps);
  }
  
  addBody(body: CANNON.Body, id?: string): void {
    // Avoid duplicate world entries when callers re-use an id (e.g. 'ground')
    if (id && this.bodies.has(id)) {
      const existing = this.bodies.get(id)!;
      if (existing !== body) {
        console.warn(`Physics body id '${id}' already exists — replacing`);
        this.world.removeBody(existing);
      } else {
        return;
      }
    }
    this.world.addBody(body);
    if (id) {
      this.bodies.set(id, body);
    }
  }
  
  removeBody(body: CANNON.Body, id?: string): void {
    this.world.removeBody(body);
    if (id) {
      this.bodies.delete(id);
    }
  }
  
  getBody(id: string): CANNON.Body | undefined {
    return this.bodies.get(id);
  }
  
  createBox(size: [number, number, number], mass: number = 1): CANNON.Body {
    const shape = new CANNON.Box(new CANNON.Vec3(size[0] / 2, size[1] / 2, size[2] / 2));
    const body = new CANNON.Body({ mass, shape });
    return body;
  }
  
  createSphere(radius: number, mass: number = 1): CANNON.Body {
    const shape = new CANNON.Sphere(radius);
    const body = new CANNON.Body({ mass, shape });
    return body;
  }
  
  createCapsule(radius: number, height: number, mass: number = 1): CANNON.Body {
    const shape = new CANNON.Cylinder(radius, radius, height, 8);
    const body = new CANNON.Body({ mass, shape });
    return body;
  }
  
  createPlane(mass: number = 0): CANNON.Body {
    const shape = new CANNON.Plane();
    const body = new CANNON.Body({ mass, shape });
    return body;
  }
  
  addConstraint(constraint: CANNON.Constraint): void {
    this.world.addConstraint(constraint);
    this.constraints.push(constraint);
  }
  
  removeConstraint(constraint: CANNON.Constraint): void {
    this.world.removeConstraint(constraint);
    const index = this.constraints.indexOf(constraint);
    if (index > -1) {
      this.constraints.splice(index, 1);
    }
  }
  
  raycast(_from: CANNON.Vec3, _to: CANNON.Vec3): CANNON.RaycastResult {
    const result = new CANNON.RaycastResult();
    // Note: raycast method may have changed in newer Cannon.js versions
    // For now, return empty result
    return result;
  }
  
  setGravity(x: number, y: number, z: number): void {
    this.world.gravity.set(x, y, z);
  }
  
  getWorld(): CANNON.World {
    return this.world;
  }
  
  getBodyCount(): number {
    return this.bodies.size;
  }
  
  getConstraintCount(): number {
    return this.constraints.length;
  }
  
  destroy(): void {
    // Remove all bodies
    for (const body of this.bodies.values()) {
      this.world.removeBody(body);
    }
    this.bodies.clear();
    
    // Remove all constraints
    for (const constraint of this.constraints) {
      this.world.removeConstraint(constraint);
    }
    this.constraints = [];
    
    console.log('-THE_PHS-X_ENGN- destroyed');
  }
}
