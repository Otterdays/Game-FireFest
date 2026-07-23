import { BaseComponent } from '../../core/Component';
import * as THREE from 'three';

export class MeshRenderer extends BaseComponent {
  private mesh: THREE.Mesh;
  private material: THREE.Material;
  private geometry: THREE.BufferGeometry;
  
  constructor(entity: any, geometry: THREE.BufferGeometry, material: THREE.Material) {
    super(entity);
    this.geometry = geometry;
    this.material = material;
    this.mesh = new THREE.Mesh(geometry, material);
  }
  
  async initialize(): Promise<void> {
    // Set initial position
    this.mesh.position.copy(this.entity.transform.position);
    this.mesh.rotation.copy(this.entity.transform.rotation);
    this.mesh.scale.copy(this.entity.transform.scale);
    
    // Enable shadows for player mesh
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    
    console.log('Mesh renderer initialized');
  }
  
  /** Sync mesh pose from entity transform (also called by RigidBody same-tick). */
  syncFromTransform(): void {
    this.mesh.position.copy(this.entity.transform.position);
    this.mesh.rotation.copy(this.entity.transform.rotation);
    this.mesh.scale.copy(this.entity.transform.scale);
  }

  update(_deltaTime: number): void {
    if (!this.active) {
      return;
    }

    // [TRACE: debug_20260723_ai_bot_disappear.md] keep mesh ↔ world transform aligned
    this.syncFromTransform();
  }
  
  getMesh(): THREE.Mesh {
    return this.mesh;
  }
  
  getMaterial(): THREE.Material {
    return this.material;
  }
  
  getGeometry(): THREE.BufferGeometry {
    return this.geometry;
  }
  
  setMaterial(material: THREE.Material): void {
    this.material = material;
    this.mesh.material = material;
  }
  
  setGeometry(geometry: THREE.BufferGeometry): void {
    this.geometry = geometry;
    this.mesh.geometry = geometry;
  }
  
  setVisible(visible: boolean): void {
    this.mesh.visible = visible;
  }
  
  isVisible(): boolean {
    return this.mesh.visible;
  }
  
  setCastShadow(castShadow: boolean): void {
    this.mesh.castShadow = castShadow;
  }
  
  setReceiveShadow(receiveShadow: boolean): void {
    this.mesh.receiveShadow = receiveShadow;
  }
  
  destroy(): void {
    // Dispose of geometry and material
    this.geometry.dispose();
    if (Array.isArray(this.material)) {
      this.material.forEach(material => material.dispose());
    } else {
      this.material.dispose();
    }
    
    console.log('Mesh renderer destroyed');
  }
  
  serialize(): any {
    return {
      visible: this.mesh.visible,
      castShadow: this.mesh.castShadow,
      receiveShadow: this.mesh.receiveShadow
    };
  }
  
  deserialize(data: any): void {
    this.mesh.visible = data.visible;
    this.mesh.castShadow = data.castShadow;
    this.mesh.receiveShadow = data.receiveShadow;
  }
}
