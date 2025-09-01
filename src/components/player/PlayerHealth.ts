import { BaseComponent } from '../../core/Component';

export class PlayerHealth extends BaseComponent {
  private maxHealth: number = 100;
  private currentHealth: number = 100;
  private isDead: boolean = false;
  private regenerationRate: number = 0; // Health per second
  private regenerationDelay: number = 5000; // Delay before regeneration starts
  private lastDamageTime: number = 0;
  
  async initialize(): Promise<void> {
    console.log('Player health initialized');
  }
  
  update(deltaTime: number): void {
    if (!this.active || this.isDead) return;
    
    // Handle health regeneration
    if (this.regenerationRate > 0 && this.currentHealth < this.maxHealth) {
      const timeSinceLastDamage = Date.now() - this.lastDamageTime;
      if (timeSinceLastDamage >= this.regenerationDelay) {
        this.heal(this.regenerationRate * deltaTime);
      }
    }
  }
  
  takeDamage(amount: number, source?: string): void {
    if (this.isDead) return;
    
    this.currentHealth = Math.max(0, this.currentHealth - amount);
    this.lastDamageTime = Date.now();
    
    // Emit damage event
    this.emit('player:damage', { 
      amount, 
      currentHealth: this.currentHealth, 
      source 
    });
    
    if (this.currentHealth <= 0 && !this.isDead) {
      this.die();
    }
  }
  
  heal(amount: number): void {
    if (this.isDead) return;
    
    const oldHealth = this.currentHealth;
    this.currentHealth = Math.min(this.maxHealth, this.currentHealth + amount);
    
    // Emit heal event
    this.emit('player:heal', { 
      amount: this.currentHealth - oldHealth, 
      currentHealth: this.currentHealth 
    });
  }
  
  private die(): void {
    this.isDead = true;
    this.currentHealth = 0;
    
    // Emit death event
    this.emit('player:death', { player: this.entity });
  }
  
  revive(health: number = this.maxHealth): void {
    this.isDead = false;
    this.currentHealth = Math.min(this.maxHealth, health);
    
    // Emit revive event
    this.emit('player:revive', { health: this.currentHealth });
  }
  
  setMaxHealth(maxHealth: number): void {
    this.maxHealth = maxHealth;
    if (this.currentHealth > this.maxHealth) {
      this.currentHealth = this.maxHealth;
    }
  }
  
  setRegenerationRate(rate: number): void {
    this.regenerationRate = rate;
  }
  
  setRegenerationDelay(delay: number): void {
    this.regenerationDelay = delay;
  }
  
  getCurrentHealth(): number {
    return this.currentHealth;
  }
  
  getMaxHealth(): number {
    return this.maxHealth;
  }
  
  getHealthPercentage(): number {
    return (this.currentHealth / this.maxHealth) * 100;
  }
  
  isPlayerDead(): boolean {
    return this.isDead;
  }
  
  destroy(): void {
    console.log('Player health destroyed');
  }
  
  serialize(): any {
    return {
      maxHealth: this.maxHealth,
      currentHealth: this.currentHealth,
      isDead: this.isDead,
      regenerationRate: this.regenerationRate,
      regenerationDelay: this.regenerationDelay,
      lastDamageTime: this.lastDamageTime
    };
  }
  
  deserialize(data: any): void {
    this.maxHealth = data.maxHealth;
    this.currentHealth = data.currentHealth;
    this.isDead = data.isDead;
    this.regenerationRate = data.regenerationRate;
    this.regenerationDelay = data.regenerationDelay;
    this.lastDamageTime = data.lastDamageTime;
  }
}
