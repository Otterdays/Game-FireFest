import { BaseComponent } from '../../core/Component';
import { Weapon } from '../weapons/Weapon';

export class PlayerInventory extends BaseComponent {
  private weapons: Weapon[] = [];
  private activeWeaponIndex: number = 0;
  private maxWeapons: number = 3;
  private maxAmmo: number = 300; // Total ammo capacity
  private currentAmmo: number = 300;
  
  async initialize(): Promise<void> {
    console.log('Player inventory initialized');
  }
  
  update(deltaTime: number): void {
    if (!this.active) return;
    
    // Update all weapons
    for (const weapon of this.weapons) {
      weapon.update(deltaTime);
    }
  }
  
  addWeapon(weapon: Weapon): boolean {
    if (this.weapons.length >= this.maxWeapons) {
      return false;
    }
    
    this.weapons.push(weapon);
    
    // Emit weapon added event
    this.emit('weapon:added', { weapon });
    
    return true;
  }
  
  removeWeapon(weapon: Weapon): boolean {
    const index = this.weapons.indexOf(weapon);
    if (index === -1) return false;
    
    this.weapons.splice(index, 1);
    
    // Adjust active weapon index if necessary
    if (this.activeWeaponIndex >= this.weapons.length) {
      this.activeWeaponIndex = Math.max(0, this.weapons.length - 1);
    }
    
    // Emit weapon removed event
    this.emit('weapon:removed', { weapon });
    
    return true;
  }
  
  switchWeapon(index: number): boolean {
    if (index < 0 || index >= this.weapons.length) {
      return false;
    }
    
    this.activeWeaponIndex = index;
    
    // Emit weapon switch event
    this.emit('weapon:switch', { 
      weapon: this.getActiveWeapon(),
      index: this.activeWeaponIndex
    });
    
    return true;
  }
  
  switchToNextWeapon(): boolean {
    if (this.weapons.length <= 1) return false;
    
    const nextIndex = (this.activeWeaponIndex + 1) % this.weapons.length;
    return this.switchWeapon(nextIndex);
  }
  
  switchToPreviousWeapon(): boolean {
    if (this.weapons.length <= 1) return false;
    
    const prevIndex = this.activeWeaponIndex === 0 
      ? this.weapons.length - 1 
      : this.activeWeaponIndex - 1;
    
    return this.switchWeapon(prevIndex);
  }
  
  getActiveWeapon(): Weapon | null {
    return this.weapons[this.activeWeaponIndex] || null;
  }
  
  getWeapon(index: number): Weapon | null {
    return this.weapons[index] || null;
  }
  
  getAllWeapons(): Weapon[] {
    return [...this.weapons];
  }
  
  getWeaponCount(): number {
    return this.weapons.length;
  }
  
  getActiveWeaponIndex(): number {
    return this.activeWeaponIndex;
  }
  
  addAmmo(amount: number): number {
    const oldAmmo = this.currentAmmo;
    this.currentAmmo = Math.min(this.maxAmmo, this.currentAmmo + amount);
    
    // Emit ammo added event
    this.emit('ammo:added', { 
      amount: this.currentAmmo - oldAmmo, 
      total: this.currentAmmo 
    });
    
    return this.currentAmmo - oldAmmo;
  }
  
  useAmmo(amount: number): boolean {
    if (this.currentAmmo < amount) {
      return false;
    }
    
    this.currentAmmo -= amount;
    
    // Emit ammo used event
    this.emit('ammo:used', { amount, remaining: this.currentAmmo });
    
    return true;
  }
  
  getCurrentAmmo(): number {
    return this.currentAmmo;
  }
  
  getMaxAmmo(): number {
    return this.maxAmmo;
  }
  
  setMaxAmmo(maxAmmo: number): void {
    this.maxAmmo = maxAmmo;
    if (this.currentAmmo > this.maxAmmo) {
      this.currentAmmo = this.maxAmmo;
    }
  }
  
  setMaxWeapons(maxWeapons: number): void {
    this.maxWeapons = maxWeapons;
    
    // Remove excess weapons if necessary
    if (this.weapons.length > this.maxWeapons) {
      this.weapons = this.weapons.slice(0, this.maxWeapons);
      if (this.activeWeaponIndex >= this.weapons.length) {
        this.activeWeaponIndex = Math.max(0, this.weapons.length - 1);
      }
    }
  }
  
  destroy(): void {
    // Destroy all weapons
    for (const weapon of this.weapons) {
      weapon.destroy();
    }
    this.weapons = [];
    
    console.log('Player inventory destroyed');
  }
  
  serialize(): any {
    return {
      weapons: this.weapons.map(weapon => weapon.serialize()),
      activeWeaponIndex: this.activeWeaponIndex,
      maxWeapons: this.maxWeapons,
      maxAmmo: this.maxAmmo,
      currentAmmo: this.currentAmmo
    };
  }
  
  deserialize(data: any): void {
    this.activeWeaponIndex = data.activeWeaponIndex;
    this.maxWeapons = data.maxWeapons;
    this.maxAmmo = data.maxAmmo;
    this.currentAmmo = data.currentAmmo;
    
    // Weapons will be deserialized by the weapon system
  }
}
