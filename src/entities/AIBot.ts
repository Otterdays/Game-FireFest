import { Entity } from '../core/Entity';
import { MeshRenderer } from '../components/rendering/MeshRenderer';
import { RigidBody } from '../components/physics/RigidBody';
import { AIBehavior } from '../components/ai/AIBehavior';
import * as THREE from 'three';
import * as CANNON from 'cannon-es';

export interface AIBotOptions {
  name?: string;
  color?: number;
  position?: THREE.Vector3;
  moveSpeed?: number;
}

/**
 * AI-controlled bean. Same physics contract as Player (fixedRotation + floor failsafe)
 * so bots cannot tip over / tunnel and "disappear" while still existing in the world.
 * // [TRACE: debug_20260723_ai_bot_disappear.md]
 */
export class AIBot extends Entity {
  private meshRenderer: MeshRenderer;
  private rigidBody: RigidBody;
  private aiBehavior: AIBehavior;
  private displayName: string;
  private spawnPosition: THREE.Vector3;

  constructor(id: string, options: AIBotOptions = {}) {
    super(id);

    this.displayName = options.name ?? `Bot-${id}`;
    const color = options.color ?? 0xff6b35;
    this.spawnPosition = (options.position ?? new THREE.Vector3(5, 2, 5)).clone();

    const geometry = new THREE.CapsuleGeometry(0.5, 2, 4, 8);
    const material = new THREE.MeshLambertMaterial({ color });
    const shape = new CANNON.Cylinder(0.5, 0.5, 2, 8);

    this.rigidBody = this.addComponent(new RigidBody(this, 1, shape, {
      fixedRotation: true,
      minY: -5,
      recoverY: 2
    }));
    this.meshRenderer = this.addComponent(new MeshRenderer(this, geometry, material));
    this.aiBehavior = this.addComponent(new AIBehavior(this, {
      moveSpeed: options.moveSpeed ?? 3.5,
      chaseRange: 18,
      wanderRadius: 10
    }));

    this.transform.position.copy(this.spawnPosition);
  }

  override async initialize(): Promise<void> {
    await super.initialize();

    const body = this.rigidBody.getBody();
    body.position.set(this.spawnPosition.x, this.spawnPosition.y, this.spawnPosition.z);
    body.material = new CANNON.Material('botMaterial');
    body.material.friction = 0.4;
    body.material.restitution = 0.05;
    body.linearDamping = 0.45;
    body.angularDamping = 1.0;
    body.fixedRotation = true;
    body.updateMassProperties();

    this.addEyes();
    console.log(`AIBot ${this.displayName} ready at`, body.position);
  }

  private addEyes(): void {
    const mesh = this.getMesh();
    const eyeGeom = new THREE.SphereGeometry(0.15, 8, 6);
    const eyeMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    const pupilGeom = new THREE.SphereGeometry(0.08, 6, 4);
    const pupilMat = new THREE.MeshLambertMaterial({ color: 0x111111 });

    const leftEye = new THREE.Mesh(eyeGeom, eyeMat);
    leftEye.position.set(-0.2, 0.3, 0.4);
    const rightEye = new THREE.Mesh(eyeGeom, eyeMat);
    rightEye.position.set(0.2, 0.3, 0.4);
    const leftPupil = new THREE.Mesh(pupilGeom, pupilMat);
    leftPupil.position.set(-0.2, 0.3, 0.5);
    const rightPupil = new THREE.Mesh(pupilGeom, pupilMat);
    rightPupil.position.set(0.2, 0.3, 0.5);

    mesh.add(leftEye, rightEye, leftPupil, rightPupil);
  }

  setChaseTarget(entity: { transform: { position: THREE.Vector3 } } | null): void {
    this.aiBehavior.setTarget(entity);
  }

  getDisplayName(): string {
    return this.displayName;
  }

  getMesh(): THREE.Mesh {
    return this.meshRenderer.getMesh();
  }

  getRigidBody(): RigidBody {
    return this.rigidBody;
  }

  getAIBehavior(): AIBehavior {
    return this.aiBehavior;
  }

  override destroy(): void {
    super.destroy();
    console.log(`AIBot ${this.displayName} destroyed`);
  }
}
