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
  
  private handleMovement(inputState: any, deltaTime: number): void {
    if (!this.physicsBody) return;
    
    const direction = new THREE.Vector3();
    
    // Calculate movement direction based on input
    if (inputState.moveForward) direction.z -= 1;
    if (inputState.moveBackward) direction.z += 1;
    if (inputState.moveLeft) direction.x -= 1;
    if (inputState.moveRight) direction.x += 1;
    
    // Normalize direction
    direction.normalize();
    
    // Apply movement
    if (direction.length() > 0) {
      const movement = direction.multiplyScalar(this.movementSpeed * deltaTime);
      
      // Convert to THE_PHS-X_ENGN physics body movement
      const velocity = this.physicsBody.velocity;
      velocity.x = movement.x * 10;
      velocity.z = movement.z * 10;
      
      this.physicsBody.velocity = velocity;
    }
  }
  
  private handleJump(inputState: any): void {
    if (!this.physicsBody || !inputState.jump || !this.isGrounded) return;
    
    // Apply jump force
    this.physicsBody.velocity.y = this.jumpForce;
    this.isGrounded = false;
    
    // Emit jump event
    this.emit('player:jump');
  }
  
  private handleMouseLook(inputState: any): void {
    if (!inputState.mouseDeltaX && !inputState.mouseDeltaY) return;
    
    const sensitivity = 0.002;
    const deltaX = inputState.mouseDeltaX * sensitivity;
    const deltaY = inputState.mouseDeltaY * sensitivity;
    
    // Rotate player body
    this.entity.transform.rotation.y -= deltaX;
    
    // Emit mouse look event
    this.emit('player:look', { deltaX, deltaY });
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
