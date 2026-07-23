import { BaseComponent } from '../../core/Component';
import { MeshRenderer } from '../rendering/MeshRenderer';
import * as CANNON from 'cannon-es'; // THE_PHS-X_ENGN
import * as THREE from 'three';

export interface RigidBodyOptions {
  /** Lock pitch/roll so characters cannot tip over and "disappear" underground */
  fixedRotation?: boolean;
  /** Soft floor — teleport body back up if it tunnels below this Y */
  minY?: number;
  /** Y to restore to when minY clamp triggers */
  recoverY?: number;
}

export class RigidBody extends BaseComponent {
  private body: CANNON.Body;
  private mass: number;
  private shape: CANNON.Shape;
  private fixedRotation: boolean;
  private minY: number;
  private recoverY: number;
  
  constructor(
    entity: any,
    mass: number = 1,
    shape: CANNON.Shape,
    options: RigidBodyOptions = {}
  ) {
    super(entity);
    this.mass = mass;
    this.shape = shape;
    this.fixedRotation = options.fixedRotation ?? false;
    this.minY = options.minY ?? -5;
    this.recoverY = options.recoverY ?? 2;
    this.body = new CANNON.Body({ mass, shape });

    // [TRACE: debug_20260723_ai_bot_disappear.md] — prevent tip-over / visual vanish
    if (this.fixedRotation) {
      this.body.fixedRotation = true;
      this.body.updateMassProperties();
    }
  }
  
  async initialize(): Promise<void> {
    // Set initial position from entity transform
    this.body.position.set(
      this.entity.transform.position.x,
      this.entity.transform.position.y,
      this.entity.transform.position.z
    );
    
    // Proper Euler → quaternion (never stuff euler xyz into quat components)
    const yaw = this.entity.transform.rotation.y;
    this.body.quaternion.setFromEuler(0, yaw, 0);

    if (this.fixedRotation) {
      this.body.fixedRotation = true;
      this.body.angularVelocity.set(0, 0, 0);
      this.body.updateMassProperties();
    }
    
    console.log('Rigid body initialized', {
      fixedRotation: this.fixedRotation,
      position: this.body.position
    });
  }
  
  update(_deltaTime: number): void {
    if (!this.active) return;

    // Anti-tunnel failsafe: body still exists but mesh is underground → "disappeared"
    if (this.body.position.y < this.minY) {
      console.warn(
        `[RigidBody] ${this.entity.id} fell below floor (y=${this.body.position.y.toFixed(2)}); recovering`
      );
      this.body.position.y = this.recoverY;
      this.body.velocity.set(0, 0, 0);
      this.body.angularVelocity.set(0, 0, 0);
    }
    
    // Sync THE_PHS-X_ENGN physics body → entity transform (position always)
    this.entity.transform.position.set(
      this.body.position.x,
      this.body.position.y,
      this.body.position.z
    );

    if (this.fixedRotation) {
      // Characters: keep upright. Drive physics yaw from gameplay transform yaw.
      const yaw = this.entity.transform.rotation.y;
      this.body.quaternion.setFromEuler(0, yaw, 0);
      this.body.angularVelocity.set(0, 0, 0);
      // Keep transform pitch/roll zero so mesh stays upright
      this.entity.transform.rotation.x = 0;
      this.entity.transform.rotation.z = 0;
    } else {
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

    // Push transform to mesh in the same tick (avoids RigidBody-after-Mesh order bugs)
    const meshRenderer = this.entity.getComponent(MeshRenderer) as MeshRenderer | null;
    if (meshRenderer) {
      meshRenderer.syncFromTransform();
    }
  }
  
  getBody(): CANNON.Body {
    return this.body;
  }

  isFixedRotation(): boolean {
    return this.fixedRotation;
  }

  setFixedRotation(fixed: boolean): void {
    this.fixedRotation = fixed;
    this.body.fixedRotation = fixed;
    this.body.updateMassProperties();
  }
  
  setPosition(x: number, y: number, z: number): void {
    this.body.position.set(x, y, z);
    this.body.previousPosition.set(x, y, z);
    this.body.interpolatedPosition.set(x, y, z);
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
    this.body.updateMassProperties();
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
      fixedRotation: this.fixedRotation,
      minY: this.minY,
      recoverY: this.recoverY,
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
    if (typeof data.fixedRotation === 'boolean') {
      this.setFixedRotation(data.fixedRotation);
    }
    if (typeof data.minY === 'number') this.minY = data.minY;
    if (typeof data.recoverY === 'number') this.recoverY = data.recoverY;
    this.body.position.set(data.position.x, data.position.y, data.position.z);
    this.body.quaternion.set(data.rotation.x, data.rotation.y, data.rotation.z, data.rotation.w);
    this.body.velocity.set(data.velocity.x, data.velocity.y, data.velocity.z);
  }
}
