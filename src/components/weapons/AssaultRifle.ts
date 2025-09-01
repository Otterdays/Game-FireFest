import { Weapon, WeaponType, WeaponStats } from './Weapon';
import * as THREE from 'three';

export class AssaultRifle extends Weapon {
  constructor(entity: any) {
    const stats: WeaponStats = {
      damage: 25,
      range: 200,
      fireRate: 600, // rounds per minute
      accuracy: 0.8,
      recoil: 0.3,
      reloadTime: 2.5,
      ammoPerShot: 1,
      maxAmmo: 30,
      weight: 3.5
    };
    
    super(entity, stats);
  }
  
  createBullet(target: THREE.Vector3): any {
    const direction = target.clone().sub(this.entity.transform.position).normalize();
    
    // Add some spread based on accuracy
    const spread = (1 - this.stats.accuracy) * 0.1;
    direction.x += (Math.random() - 0.5) * spread;
    direction.y += (Math.random() - 0.5) * spread;
    direction.z += (Math.random() - 0.5) * spread;
    direction.normalize();
    
    return {
      position: this.entity.transform.position.clone(),
      direction: direction,
      damage: this.stats.damage,
      range: this.stats.range,
      speed: 1000,
      type: 'bullet'
    };
  }
  
  getWeaponType(): WeaponType {
    return WeaponType.ASSAULT_RIFLE;
  }
}
