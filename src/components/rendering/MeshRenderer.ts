import { BaseComponent } from '../../core/Component';
import * as THREE from 'three';

export class MeshRenderer extends BaseComponent {
  private mesh: THREE.Mesh;
  private material: THREE.Material;
  private geometry: THREE.Geometry;
  
  constructor(entity: any, geometry: THREE.Geometry, material: THREE.Material) {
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
    
    console.log('Mesh renderer initialized');
  }
  
  update(deltaTime: number): void {
    if (!this.active) return;
    
    // Sync mesh with entity transform
    this.mesh.position.copy(this.entity.transform.position);
    this.mesh.rotation.copy(this.entity.transform.rotation);
    this.mesh.scale.copy(this.entity.transform.scale);
  }
  
  getMesh(): THREE.Mesh {
    return this.mesh;
  }
  
  getMaterial(): THREE.Material {
    return this.material;
  }
  
  getGeometry(): THREE.Geometry {
    return this.geometry;
  }
  
  setMaterial(material: THREE.Material): void {
    this.material = material;
    this.mesh.material = material;
  }
  
  setGeometry(geometry: THREE.Geometry): void {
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
