import { Entity } from '../core/Entity';
import { MeshRenderer } from '../components/rendering/MeshRenderer';
import { RigidBody } from '../components/physics/RigidBody';
import { PlayerController } from '../components/player/PlayerController';
import * as THREE from 'three';
import * as CANNON from 'cannon-es';

export class Player extends Entity {
  private meshRenderer: MeshRenderer;
  private rigidBody: RigidBody;
  private playerController: PlayerController;

  constructor(id: string = 'player') {
    super(id);
    
    // Create player geometry and material
    const playerGeometry = new THREE.CapsuleGeometry(0.5, 2, 4, 8);
    const playerMaterial = new THREE.MeshLambertMaterial({ color: 0x0066CC });
    
    // Create physics body
    const playerShape = new CANNON.Cylinder(0.5, 0.5, 2, 8);
    
    // RigidBody first so fixedRotation + physics sync are ready before mesh/controller
    this.rigidBody = this.addComponent(new RigidBody(this, 1, playerShape, {
      fixedRotation: true, // [TRACE: debug_20260723_ai_bot_disappear.md]
      minY: -5,
      recoverY: 2
    }));
    this.meshRenderer = this.addComponent(new MeshRenderer(this, playerGeometry, playerMaterial));
    this.playerController = this.addComponent(new PlayerController(this));
    
    // Standing on ground plane at y=-1 (cylinder half-height 1 → center ~ y=0+)
    this.transform.position.set(0, 2, 0);
  }

  override async initialize(): Promise<void> {
    await super.initialize();
    
    // Set up physics body position after initialization
    const body = this.rigidBody.getBody();
    body.position.set(0, 2, 0);
    body.material = new CANNON.Material('playerMaterial');
    
    // Add some friction and restitution
    body.material.friction = 0.4;
    body.material.restitution = 0.1;
    
    // Add linear damping to prevent sliding
    body.linearDamping = 0.4;
    body.angularDamping = 1.0;
    
    // Keep upright (belt-and-suspenders with fixedRotation)
    body.fixedRotation = true;
    body.updateMassProperties();
    
    // Add funny eyes to the bean!
    this.addFunnyEyes();
    
    console.log(`Player ${this.id} initialized with physics body at position:`, body.position);
  }
  
  private addFunnyEyes(): void {
    const playerMesh = this.getMesh();
    
    // Create left eye
    const leftEyeGeometry = new THREE.SphereGeometry(0.15, 8, 6);
    const leftEyeMaterial = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
    const leftEye = new THREE.Mesh(leftEyeGeometry, leftEyeMaterial);
    leftEye.position.set(-0.2, 0.3, 0.4); // Left side, slightly up, in front
    leftEye.castShadow = true;
    
    // Create right eye
    const rightEyeGeometry = new THREE.SphereGeometry(0.15, 8, 6);
    const rightEyeMaterial = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
    const rightEye = new THREE.Mesh(rightEyeGeometry, rightEyeMaterial);
    rightEye.position.set(0.2, 0.3, 0.4); // Right side, slightly up, in front
    rightEye.castShadow = true;
    
    // Create pupils
    const pupilGeometry = new THREE.SphereGeometry(0.08, 6, 4);
    const pupilMaterial = new THREE.MeshLambertMaterial({ color: 0x000000 });
    
    const leftPupil = new THREE.Mesh(pupilGeometry, pupilMaterial);
    leftPupil.position.set(-0.2, 0.3, 0.5); // Slightly more forward than eyes
    
    const rightPupil = new THREE.Mesh(pupilGeometry, pupilMaterial);
    rightPupil.position.set(0.2, 0.3, 0.5); // Slightly more forward than eyes
    
    // Add eyes as children of the player mesh
    playerMesh.add(leftEye);
    playerMesh.add(rightEye);
    playerMesh.add(leftPupil);
    playerMesh.add(rightPupil);
    
    console.log('Added funny eyes to the bean!');
  }

  getMesh(): THREE.Mesh {
    return this.meshRenderer.getMesh();
  }

  getMeshRenderer(): MeshRenderer {
    return this.meshRenderer;
  }

  getRigidBody(): RigidBody {
    return this.rigidBody;
  }

  getPlayerController(): PlayerController {
    return this.playerController;
  }

  override destroy(): void {
    super.destroy();
    console.log(`Player ${this.id} destroyed`);
  }
}
