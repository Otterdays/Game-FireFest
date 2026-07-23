import { BaseComponent } from '../../core/Component';
import { InputSystem } from '../../systems/input/InputSystem';
import { RigidBody } from '../physics/RigidBody';
import * as THREE from 'three';
import * as CANNON from 'cannon-es'; // THE_PHS-X_ENGN

export class PlayerController extends BaseComponent {
  private inputSystem!: InputSystem;
  private movementSpeed: number = 5.0;
  private jumpForce: number = 10.0;
  private isGrounded: boolean = false;
  private physicsBody: CANNON.Body | null = null; // THE_PHS-X_ENGN
  
  async initialize(): Promise<void> {
    // Get physics body from entity
    const rigidBodyComponent = this.entity.getComponent(RigidBody);
    if (rigidBodyComponent) {
      this.physicsBody = rigidBodyComponent.getBody();
    }
    
    // Input system will be set by the game engine
    // this.inputSystem will be set via setInputSystem method
    
    console.log('Player controller initialized');
  }
  
    update(deltaTime: number): void {
    if (!this.active || !this.inputSystem) return;

    const inputState = this.inputSystem.getInputState();
    this.handleMovement(inputState, deltaTime);
    this.handleJump(inputState);
    this.handleMouseLook(inputState);
  }
  
  private handleMovement(inputState: any, _deltaTime: number): void {
    if (!this.physicsBody) return;
    
    const direction = new THREE.Vector3();
    
    // Calculate movement direction based on input (relative to player's current rotation)
    if (inputState.moveForward) direction.z -= 1;
    if (inputState.moveBackward) direction.z += 1;
    if (inputState.moveLeft) direction.x -= 1;
    if (inputState.moveRight) direction.x += 1;
    
    // Normalize direction
    direction.normalize();
    
    // Apply movement with proper physics
    if (direction.length() > 0) {
      // Rotate direction based on player's Y rotation (yaw)
      const rotatedDirection = direction.clone();
      rotatedDirection.applyAxisAngle(new THREE.Vector3(0, 1, 0), this.entity.transform.rotation.y);
      
      // Apply force instead of setting velocity directly
      const force = rotatedDirection.multiplyScalar(this.movementSpeed * 100); // Scale for force
      
      // Convert to CANNON force
      const cannonForce = new CANNON.Vec3(force.x, 0, force.z);
      this.physicsBody.applyForce(cannonForce);
    } else {
      // Apply damping when no input
      this.physicsBody.velocity.x *= 0.8;
      this.physicsBody.velocity.z *= 0.8;
    }
  }
  
  private handleJump(inputState: any): void {
    if (!this.physicsBody || !inputState.jump) return;

    // Simple ground proximity check (plane at y=-1, half-height ~1 → stand ~ y=0)
    this.isGrounded = this.physicsBody.position.y <= 0.35 && Math.abs(this.physicsBody.velocity.y) < 1.5;
    if (!this.isGrounded) return;
    
    // Apply jump force
    this.physicsBody.velocity.y = this.jumpForce;
    this.isGrounded = false;
    
    // Emit jump event
    this.emit('player:jump');
  }
  
  private handleMouseLook(inputState: any): void {
    if (!inputState.mouseDeltaX && !inputState.mouseDeltaY) return;
    
    const sensitivity = 0.05; // Increased from 0.01 to 0.05 (5x faster again, total 25x from original)
    const deltaX = inputState.mouseDeltaX * sensitivity;
    const deltaY = inputState.mouseDeltaY * sensitivity;
    
    // Only log occasionally to avoid spam
    if (Math.random() < 0.1) {
      console.log(`PlayerController mouse look: raw deltaX=${inputState.mouseDeltaX}, deltaY=${inputState.mouseDeltaY}`);
      console.log(`PlayerController mouse look: processed deltaX=${deltaX}, deltaY=${deltaY}`);
    }
    
    // Rotate player body (Y-axis rotation for left/right)
    this.entity.transform.rotation.y -= deltaX;
    
    // Emit mouse look event for camera control
    this.emit('player:look', { deltaX, deltaY });
    
    // Reset mouse delta after consuming it
    if (this.inputSystem) {
      this.inputSystem.resetMouseDelta();
    }
  }
  
  setMovementSpeed(speed: number): void {
    this.movementSpeed = speed;
  }
  
  setJumpForce(force: number): void {
    this.jumpForce = force;
  }
  
    setGrounded(grounded: boolean): void {
    this.isGrounded = grounded;
  }

  isPlayerGrounded(): boolean {
    return this.isGrounded;
  }

  setInputSystem(inputSystem: InputSystem): void {
    this.inputSystem = inputSystem;
  }
  
  destroy(): void {
    this.physicsBody = null;
    console.log('Player controller destroyed');
  }
  
  serialize(): any {
    return {
      movementSpeed: this.movementSpeed,
      jumpForce: this.jumpForce,
      isGrounded: this.isGrounded
    };
  }
  
  deserialize(data: any): void {
    this.movementSpeed = data.movementSpeed;
    this.jumpForce = data.jumpForce;
    this.isGrounded = data.isGrounded;
  }
}
