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
  private mesh: THREE.Mesh;

  constructor(id: string = 'player') {
    super(id);
    
    // Create player mesh
    const playerGeometry = new THREE.CapsuleGeometry(0.5, 2, 4, 8);
    const playerMaterial = new THREE.MeshLambertMaterial({ color: 0x0066CC });
    this.mesh = new THREE.Mesh(playerGeometry, playerMaterial);
    this.mesh.castShadow = true;
    
    // Create physics body
    const playerShape = new CANNON.Cylinder(0.5, 0.5, 2, 8);
    
    // Add components
    this.meshRenderer = this.addComponent(new MeshRenderer(this, playerGeometry, playerMaterial));
    this.rigidBody = this.addComponent(new RigidBody(this, 1, playerShape));
    this.playerController = this.addComponent(new PlayerController(this));
    
    // Set initial position
    this.transform.position.set(0, 1, 0);
  }

  async initialize(): Promise<void> {
    await super.initialize();
    console.log(`Player ${this.id} initialized`);
  }

  getMesh(): THREE.Mesh {
    return this.mesh;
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

  destroy(): void {
    super.destroy();
    console.log(`Player ${this.id} destroyed`);
  }
}
