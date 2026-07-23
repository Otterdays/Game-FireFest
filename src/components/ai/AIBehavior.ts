import { BaseComponent } from '../../core/Component';
import { RigidBody } from '../physics/RigidBody';
import { AIState } from './AIState';
import * as THREE from 'three';
import * as CANNON from 'cannon-es';

export interface AIBehaviorConfig {
  moveSpeed?: number;
  chaseRange?: number;
  wanderRadius?: number;
  retargetIntervalMs?: number;
}

/**
 * Lightweight bot brain: wander near spawn, chase player when in range.
 * Applies horizontal forces only — relies on RigidBody fixedRotation to stay upright.
 * // [TRACE: debug_20260723_ai_bot_disappear.md]
 */
export class AIBehavior extends BaseComponent {
  private state: AIState = AIState.Wander;
  private moveSpeed: number;
  private chaseRange: number;
  private wanderRadius: number;
  private retargetIntervalMs: number;
  private nextRetargetAt: number = 0;
  private wanderTarget = new THREE.Vector3();
  private spawnPosition = new THREE.Vector3();
  private targetEntity: { transform: { position: THREE.Vector3 } } | null = null;
  private physicsBody: CANNON.Body | null = null;

  constructor(entity: any, config: AIBehaviorConfig = {}) {
    super(entity);
    this.moveSpeed = config.moveSpeed ?? 3.5;
    this.chaseRange = config.chaseRange ?? 18;
    this.wanderRadius = config.wanderRadius ?? 12;
    this.retargetIntervalMs = config.retargetIntervalMs ?? 2500;
  }

  async initialize(): Promise<void> {
    const rigidBody = this.entity.getComponent(RigidBody) as RigidBody | null;
    if (rigidBody) {
      this.physicsBody = rigidBody.getBody();
    }

    this.spawnPosition.copy(this.entity.transform.position);
    this.pickWanderTarget();
    console.log(`AIBehavior initialized on ${this.entity.id}`);
  }

  setTarget(entity: { transform: { position: THREE.Vector3 } } | null): void {
    this.targetEntity = entity;
  }

  getState(): AIState {
    return this.state;
  }

  update(_deltaTime: number): void {
    if (!this.active || !this.physicsBody) return;

    const now = performance.now();
    const pos = this.entity.transform.position;

    // Soft recovery if somehow below ground visually/physically
    if (pos.y < -2) {
      this.state = AIState.Recover;
      this.physicsBody.position.set(this.spawnPosition.x, 2, this.spawnPosition.z);
      this.physicsBody.velocity.set(0, 0, 0);
      this.state = AIState.Wander;
      this.pickWanderTarget();
      return;
    }

    let goal = this.wanderTarget;
    this.state = AIState.Wander;

    if (this.targetEntity) {
      const distToPlayer = pos.distanceTo(this.targetEntity.transform.position);
      if (distToPlayer <= this.chaseRange) {
        this.state = AIState.Chase;
        goal = this.targetEntity.transform.position;
      }
    }

    if (this.state === AIState.Wander) {
      if (now >= this.nextRetargetAt || pos.distanceTo(this.wanderTarget) < 1.25) {
        this.pickWanderTarget();
      }
      goal = this.wanderTarget;
    }

    this.moveToward(goal);
  }

  private pickWanderTarget(): void {
    const angle = Math.random() * Math.PI * 2;
    const radius = 2 + Math.random() * this.wanderRadius;
    this.wanderTarget.set(
      this.spawnPosition.x + Math.cos(angle) * radius,
      this.spawnPosition.y,
      this.spawnPosition.z + Math.sin(angle) * radius
    );
    this.nextRetargetAt = performance.now() + this.retargetIntervalMs;
  }

  private moveToward(goal: THREE.Vector3): void {
    if (!this.physicsBody) return;

    const pos = this.entity.transform.position;
    const dx = goal.x - pos.x;
    const dz = goal.z - pos.z;
    const len = Math.hypot(dx, dz);

    if (len < 0.4) {
      this.physicsBody.velocity.x *= 0.7;
      this.physicsBody.velocity.z *= 0.7;
      return;
    }

    const nx = dx / len;
    const nz = dz / len;

    // Face movement direction (yaw only — RigidBody keeps body upright)
    this.entity.transform.rotation.y = Math.atan2(nx, nz);

    const forceScale = this.moveSpeed * 80;
    this.physicsBody.applyForce(new CANNON.Vec3(nx * forceScale, 0, nz * forceScale));

    // Soft speed cap on XZ
    const speed = Math.hypot(this.physicsBody.velocity.x, this.physicsBody.velocity.z);
    const maxSpeed = this.moveSpeed * 1.4;
    if (speed > maxSpeed) {
      const scale = maxSpeed / speed;
      this.physicsBody.velocity.x *= scale;
      this.physicsBody.velocity.z *= scale;
    }
  }

  destroy(): void {
    this.physicsBody = null;
    this.targetEntity = null;
    console.log(`AIBehavior destroyed on ${this.entity.id}`);
  }

  serialize(): any {
    return {
      state: this.state,
      moveSpeed: this.moveSpeed,
      chaseRange: this.chaseRange,
      wanderRadius: this.wanderRadius
    };
  }

  deserialize(data: any): void {
    if (data.state) this.state = data.state;
    if (typeof data.moveSpeed === 'number') this.moveSpeed = data.moveSpeed;
    if (typeof data.chaseRange === 'number') this.chaseRange = data.chaseRange;
    if (typeof data.wanderRadius === 'number') this.wanderRadius = data.wanderRadius;
  }
}
