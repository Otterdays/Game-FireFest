import * as THREE from 'three';

export interface CameraConfig {
  followTarget: THREE.Object3D | null;
  offset: THREE.Vector3;
  lookAtOffset: THREE.Vector3;
  smoothness: number;
  minDistance: number;
  maxDistance: number;
  mouseSensitivity: number;
  pitchLimit: number;
}

export class CameraController {
  private camera: THREE.PerspectiveCamera;
  private config: CameraConfig;
  private targetPosition = new THREE.Vector3();
  private currentPosition = new THREE.Vector3();
  private pitch: number = 0; // Vertical rotation
  private yaw: number = 0;   // Horizontal rotation
  private distance: number = 10;
  
  constructor(camera: THREE.PerspectiveCamera, config?: Partial<CameraConfig>) {
    this.camera = camera;
    this.config = {
      followTarget: null,
      offset: new THREE.Vector3(0, 2, 0), // Behind and slightly above player
      lookAtOffset: new THREE.Vector3(0, 1, 0), // Look at player's head
      smoothness: 0.1,
      minDistance: 3,
      maxDistance: 20,
      mouseSensitivity: 0.05, // Increased from 0.01 to 0.05 (5x faster again, total 25x from original)
      pitchLimit: Math.PI / 3, // 60 degrees up/down
      ...config
    };
    this.distance = this.config.maxDistance;
  }
  
  setFollowTarget(target: THREE.Object3D | null): void {
    this.config.followTarget = target;
    
    // If we have a target, immediately position the camera
    if (target && target.position) {
      // Set initial camera position immediately
      const targetPos = target.position;
      const cameraOffset = new THREE.Vector3(0, 3, 8);
      this.currentPosition.copy(targetPos).add(cameraOffset);
      this.camera.position.copy(this.currentPosition);
      
      // Look at the target
      const lookAtTarget = targetPos.clone().add(this.config.lookAtOffset);
      this.camera.lookAt(lookAtTarget);
      
      console.log('Camera target set to:', target);
      console.log('Initial camera position:', this.camera.position);
    }
  }
  
  update(deltaTime: number): void {
    if (!this.config.followTarget) {
      return;
    }
    
    // Ensure deltaTime is valid
    const safeDeltaTime = Math.max(deltaTime || 0, 0.001);
    
    // Get target position
    const targetPos = this.config.followTarget.position;
    
    // Validate target position
    if (!targetPos || isNaN(targetPos.x) || isNaN(targetPos.y) || isNaN(targetPos.z)) {
      console.error('Invalid target position:', targetPos);
      return;
    }
    
    // Calculate camera position using spherical coordinates for mouse look
    const x = targetPos.x + this.distance * Math.sin(this.yaw) * Math.cos(this.pitch);
    const y = targetPos.y + this.distance * Math.sin(this.pitch);
    const z = targetPos.z + this.distance * Math.cos(this.yaw) * Math.cos(this.pitch);
    
    this.targetPosition.set(x, y, z);
    
    // Validate target position
    if (isNaN(this.targetPosition.x) || isNaN(this.targetPosition.y) || isNaN(this.targetPosition.z)) {
      console.error('Invalid calculated target position:', this.targetPosition);
      return;
    }
    
    // Smooth camera movement
    const lerpFactor = Math.min(this.config.smoothness * safeDeltaTime * 60, 1);
    this.currentPosition.lerp(this.targetPosition, lerpFactor);
    
    // Set camera position
    this.camera.position.copy(this.currentPosition);
    
    // Look at the player
    const lookAtTarget = targetPos.clone().add(this.config.lookAtOffset);
    this.camera.lookAt(lookAtTarget);
  }
  
  setOffset(offset: THREE.Vector3): void {
    this.config.offset.copy(offset);
  }
  
  setLookAtOffset(offset: THREE.Vector3): void {
    this.config.lookAtOffset.copy(offset);
  }
  
  setSmoothness(smoothness: number): void {
    this.config.smoothness = smoothness;
  }
  
  handleMouseLook(deltaX: number, deltaY: number): void {
    // Update yaw (horizontal rotation)
    this.yaw -= deltaX * this.config.mouseSensitivity;
    
    // Update pitch (vertical rotation) with limits
    this.pitch -= deltaY * this.config.mouseSensitivity;
    this.pitch = Math.max(-this.config.pitchLimit, Math.min(this.config.pitchLimit, this.pitch));
    
    // Only log occasionally to avoid spam
    if (Math.random() < 0.1) {
      console.log(`Mouse look received: deltaX=${deltaX}, deltaY=${deltaY}`);
      console.log(`New camera angles: yaw=${this.yaw.toFixed(2)}, pitch=${this.pitch.toFixed(2)}`);
    }
  }
  
  setDistance(distance: number): void {
    this.distance = Math.max(this.config.minDistance, Math.min(this.config.maxDistance, distance));
  }
  
  getDistance(): number {
    return this.distance;
  }
  
  getPitch(): number {
    return this.pitch;
  }
  
  getYaw(): number {
    return this.yaw;
  }
  
  getCamera(): THREE.PerspectiveCamera {
    return this.camera;
  }
}
