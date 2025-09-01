import { Entity } from './Entity';

export interface Component {
  readonly id: string;
  readonly entity: Entity;
  readonly active: boolean;
  
  initialize(): Promise<void>;
  update(deltaTime: number): void;
  destroy(): void;
  serialize(): any;
  deserialize(data: any): void;
}

export abstract class BaseComponent implements Component {
  public readonly id: string;
  public readonly entity: Entity;
  public active: boolean = true;
  
  constructor(entity: Entity) {
    this.id = this.generateId();
    this.entity = entity;
  }
  
  private generateId(): string {
    return `${this.constructor.name}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
  
  abstract initialize(): Promise<void>;
  abstract update(deltaTime: number): void;
  abstract destroy(): void;
  abstract serialize(): any;
  abstract deserialize(data: any): void;
  
  protected emit(event: string, data?: any): void {
    this.entity.emit(event, data);
  }
  
  protected on(event: string, callback: Function): void {
    this.entity.on(event, callback);
  }
  
  protected off(event: string, callback: Function): void {
    this.entity.off(event, callback);
  }
}
