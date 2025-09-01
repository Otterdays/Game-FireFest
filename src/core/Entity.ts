import { nanoid } from 'nanoid';
import { Transform } from './Transform';
import { Component } from './Component';
import { EventEmitter } from './EventEmitter';

export class Entity {
  public readonly id: string;
  public transform: Transform;
  public active: boolean = true;
  
  private components = new Map<string, Component>();
  private eventEmitter = new EventEmitter();
  
  constructor(id?: string) {
    this.id = id || nanoid();
    this.transform = new Transform();
  }

  async initialize(): Promise<void> {
    // Initialize all components
    for (const component of this.components.values()) {
      if (component.initialize) {
        await component.initialize();
      }
    }
  }
  
  addComponent<T extends Component>(component: T): T {
    this.components.set(component.constructor.name, component);
    return component;
  }
  
  getComponent<T extends Component>(type: new (...args: any[]) => T): T | null;
  getComponent(type: string): Component | null;
  getComponent(type: any): Component | null {
    if (typeof type === 'string') {
      return this.components.get(type) || null;
    }
    return (this.components.get(type.name) as Component) || null;
  }
  
  hasComponent<T extends Component>(type: new (...args: any[]) => T): boolean {
    return this.components.has(type.name);
  }
  
  removeComponent<T extends Component>(type: new (...args: any[]) => T): void {
    const component = this.components.get(type.name);
    if (component) {
      component.destroy();
      this.components.delete(type.name);
    }
  }
  
  getAllComponents(): Component[] {
    return Array.from(this.components.values());
  }
  
    update(deltaTime: number): void {
    if (!this.active) return;

    for (const component of this.components.values()) {
      if (component.active) {
        component.update(deltaTime);
      } else {
        console.log(`Component ${component.constructor.name} is not active`);
      }
    }
  }
  
  emit(event: string, data?: any): void {
    this.eventEmitter.emit(event, data);
  }
  
  on(event: string, callback: Function): void {
    this.eventEmitter.on(event, callback);
  }
  
  off(event: string, callback: Function): void {
    this.eventEmitter.off(event, callback);
  }
  
  destroy(): void {
    // Destroy all components
    for (const component of this.components.values()) {
      component.destroy();
    }
    this.components.clear();
    
    // Clear event listeners
    this.eventEmitter.removeAllListeners();
    
    this.active = false;
  }
  
  serialize(): any {
    return {
      id: this.id,
      active: this.active,
      transform: this.transform.serialize(),
      components: Array.from(this.components.entries()).map(([name, component]) => ({
        name,
        data: component.serialize()
      }))
    };
  }
  
  deserialize(data: any): void {
    this.active = data.active;
    this.transform.deserialize(data.transform);
    
    // Components will be deserialized by the component system
  }
}
