import { BaseComponent } from '../../core/Component';
import * as THREE from 'three';

export enum WeaponType {
  ASSAULT_RIFLE = 'assault_rifle',
  SNIPER_RIFLE = 'sniper_rifle',
  SHOTGUN = 'shotgun',
  PISTOL = 'pistol',
  GRENADE = 'grenade'
}

export interface WeaponStats {
  damage: number;
  range: number;
  fireRate: number; // rounds per minute
  accuracy: number; // 0-1
  recoil: number; // 0-1
  reloadTime: number; // seconds
  ammoPerShot: number;
  maxAmmo: number;
  weight: number;
}

export abstract class Weapon extends BaseComponent {
  protected stats: WeaponStats;
  protected ammo: number;
  protected isReloading: boolean = false;
  protected lastFireTime: number = 0;
  protected reloadStartTime: number = 0;
  
  constructor(entity: any, stats: WeaponStats) {
    super(entity);
    this.stats = stats;
    this.ammo = stats.maxAmmo;
  }
  
  async initialize(): Promise<void> {
    console.log(`${this.getWeaponType()} weapon initialized`);
  }
  
  update(_deltaTime: number): void {
    if (!this.active) return;
    
    // Handle reloading
    if (this.isReloading) {
      const reloadTime = Date.now() - this.reloadStartTime;
      if (reloadTime >= this.stats.reloadTime * 1000) {
        this.finishReload();
      }
    }
  }
  
  fire(target: THREE.Vector3): boolean {
    if (!this.canFire()) return false;
    
    const now = Date.now();
    const fireInterval = 60000 / this.stats.fireRate;
    
    if (now - this.lastFireTime < fireInterval) return false;
    
    // Use ammo
    this.ammo -= this.stats.ammoPerShot;
    this.lastFireTime = now;
    
    // Create bullet/projectile
    const bullet = this.createBullet(target);
    
    // Emit fire event
    this.emit('weapon:fire', { 
      weapon: this, 
      bullet, 
      target,
      ammo: this.ammo
    });
    
    return true;
  }
  
  reload(): boolean {
    if (this.isReloading || this.ammo >= this.stats.maxAmmo) {
      return false;
    }
    
    this.isReloading = true;
    this.reloadStartTime = Date.now();
    
    // Emit reload start event
    this.emit('weapon:reloadStart', { weapon: this });
    
    return true;
  }
  
  private finishReload(): void {
    this.ammo = this.stats.maxAmmo;
    this.isReloading = false;
    
    // Emit reload complete event
    this.emit('weapon:reloadComplete', { weapon: this });
  }
  
  canFire(): boolean {
    return !this.isReloading && this.ammo >= this.stats.ammoPerShot;
  }
  
  canReload(): boolean {
    return !this.isReloading && this.ammo < this.stats.maxAmmo;
  }
  
  abstract createBullet(target: THREE.Vector3): any;
  abstract getWeaponType(): WeaponType;
  
  getStats(): WeaponStats {
    return { ...this.stats };
  }
  
  getAmmo(): number {
    return this.ammo;
  }
  
  getMaxAmmo(): number {
    return this.stats.maxAmmo;
  }
  
  getAmmoPercentage(): number {
    return (this.ammo / this.stats.maxAmmo) * 100;
  }
  
  isWeaponReloading(): boolean {
    return this.isReloading;
  }
  
  getReloadProgress(): number {
    if (!this.isReloading) return 0;
    
    const reloadTime = Date.now() - this.reloadStartTime;
    return Math.min(1, reloadTime / (this.stats.reloadTime * 1000));
  }
  
  destroy(): void {
    console.log(`${this.getWeaponType()} weapon destroyed`);
  }
  
  serialize(): any {
    return {
      type: this.getWeaponType(),
      stats: this.stats,
      ammo: this.ammo,
      isReloading: this.isReloading,
      lastFireTime: this.lastFireTime,
      reloadStartTime: this.reloadStartTime
    };
  }
  
  deserialize(data: any): void {
    this.stats = data.stats;
    this.ammo = data.ammo;
    this.isReloading = data.isReloading;
    this.lastFireTime = data.lastFireTime;
    this.reloadStartTime = data.reloadStartTime;
  }
}
