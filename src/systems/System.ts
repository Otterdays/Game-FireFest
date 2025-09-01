export abstract class System {
  protected active: boolean = true;

  abstract initialize(): Promise<void>;
  abstract update(deltaTime: number): void;
  abstract destroy(): void;

  setActive(active: boolean): void {
    this.active = active;
  }

  isActive(): boolean {
    return this.active;
  }
}
