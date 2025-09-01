import { BaseComponent } from '../../core/Component';
import * as CANNON from 'cannon-es'; // THE_PHS-X_ENGN
import * as THREE from 'three';

export class RigidBody extends BaseComponent {
  private body: CANNON.Body;
  private mass: number;
  private shape: CANNON.Shape;
  
  constructor(entity: any, mass: number = 1, shape: CANNON.Shape) {
    super(entity);
    this.mass = mass;
    this.shape = shape;
    this.body = new CANNON.Body({ mass, shape });
  }
  
  async initialize(): Promise<void> {
    // Set initial position
    this.body.position.set(
      this.entity.transform.position.x,
      this.entity.transform.position.y,
      this.entity.transform.position.z
    );
    
    // Set initial rotation
    this.body.quaternion.set(
      this.entity.transform.rotation.x,
      this.entity.transform.rotation.y,
      this.entity.transform.rotation.z,
      1
    );
    
    console.log('Rigid body initialized');
  }
  
  update(_deltaTime: number): void {
    if (!this.active) return;
    
    // Sync THE_PHS-X_ENGN physics body with entity transform
    this.entity.transform.position.set(
      this.body.position.x,
      this.body.position.y,
      this.body.position.z
    );
    
    // Convert quaternion to Euler rotation
    const euler = new THREE.Euler().setFromQuaternion(
      new THREE.Quaternion(
        this.body.quaternion.x,
        this.body.quaternion.y,
        this.body.quaternion.z,
        this.body.quaternion.w
      )
    );
    this.entity.transform.rotation.set(euler.x, euler.y, euler.z);
  }
  
  getBody(): CANNON.Body {
    return this.body;
  }
  
  setPosition(x: number, y: number, z: number): void {
    this.body.position.set(x, y, z);
  }
  
  setRotation(x: number, y: number, z: number, w: number): void {
    this.body.quaternion.set(x, y, z, w);
  }
  
  setVelocity(x: number, y: number, z: number): void {
    this.body.velocity.set(x, y, z);
  }
  
  setAngularVelocity(x: number, y: number, z: number): void {
    this.body.angularVelocity.set(x, y, z);
  }
  
  applyForce(force: CANNON.Vec3, point?: CANNON.Vec3): void {
    this.body.applyForce(force, point);
  }
  
  applyImpulse(impulse: CANNON.Vec3, point?: CANNON.Vec3): void {
    this.body.applyImpulse(impulse, point);
  }
  
  getMass(): number {
    return this.mass;
  }
  
  setMass(mass: number): void {
    this.mass = mass;
    this.body.mass = mass;
  }
  
  getShape(): CANNON.Shape {
    return this.shape;
  }
  
  destroy(): void {
    console.log('Rigid body destroyed');
  }
  
  serialize(): any {
    return {
      mass: this.mass,
      position: {
        x: this.body.position.x,
        y: this.body.position.y,
        z: this.body.position.z
      },
      rotation: {
        x: this.body.quaternion.x,
        y: this.body.quaternion.y,
        z: this.body.quaternion.z,
        w: this.body.quaternion.w
      },
      velocity: {
        x: this.body.velocity.x,
        y: this.body.velocity.y,
        z: this.body.velocity.z
      }
    };
  }
  
  deserialize(data: any): void {
    this.mass = data.mass;
    this.body.position.set(data.position.x, data.position.y, data.position.z);
    this.body.quaternion.set(data.rotation.x, data.rotation.y, data.rotation.z, data.rotation.w);
    this.body.velocity.set(data.velocity.x, data.velocity.y, data.velocity.z);
  }
}
