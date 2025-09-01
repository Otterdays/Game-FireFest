import * as THREE from 'three';

export class Transform {
  public position: THREE.Vector3;
  public rotation: THREE.Euler;
  public scale: THREE.Vector3;
  
  constructor() {
    this.position = new THREE.Vector3();
    this.rotation = new THREE.Euler();
    this.scale = new THREE.Vector3(1, 1, 1);
  }
  
  setPosition(x: number, y: number, z: number): void {
    this.position.set(x, y, z);
  }
  
  setRotation(x: number, y: number, z: number): void {
    this.rotation.set(x, y, z);
  }
  
  setScale(x: number, y: number, z: number): void {
    this.scale.set(x, y, z);
  }
  
  translate(delta: THREE.Vector3): void {
    this.position.add(delta);
  }
  
  rotate(delta: THREE.Euler): void {
    this.rotation.x += delta.x;
    this.rotation.y += delta.y;
    this.rotation.z += delta.z;
  }
  
  lookAt(target: THREE.Vector3): void {
    const direction = target.clone().sub(this.position).normalize();
    this.rotation.y = Math.atan2(direction.x, direction.z);
    this.rotation.x = -Math.asin(direction.y);
  }
  
  getMatrix(): THREE.Matrix4 {
    const matrix = new THREE.Matrix4();
    matrix.compose(this.position, new THREE.Quaternion().setFromEuler(this.rotation), this.scale);
    return matrix;
  }
  
  getWorldPosition(): THREE.Vector3 {
    return this.position.clone();
  }
  
  getWorldRotation(): THREE.Euler {
    return this.rotation.clone();
  }
  
  getWorldScale(): THREE.Vector3 {
    return this.scale.clone();
  }
  
  distanceTo(other: Transform): number {
    return this.position.distanceTo(other.position);
  }
  
  serialize(): any {
    return {
      position: {
        x: this.position.x,
        y: this.position.y,
        z: this.position.z
      },
      rotation: {
        x: this.rotation.x,
        y: this.rotation.y,
        z: this.rotation.z
      },
      scale: {
        x: this.scale.x,
        y: this.scale.y,
        z: this.scale.z
      }
    };
  }
  
  deserialize(data: any): void {
    this.position.set(data.position.x, data.position.y, data.position.z);
    this.rotation.set(data.rotation.x, data.rotation.y, data.rotation.z);
    this.scale.set(data.scale.x, data.scale.y, data.scale.z);
  }
}
