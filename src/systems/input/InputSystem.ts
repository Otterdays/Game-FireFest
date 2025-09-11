export interface InputState {
  // Movement
  moveForward: boolean;
  moveBackward: boolean;
  moveLeft: boolean;
  moveRight: boolean;
  jump: boolean;
  crouch: boolean;
  
  // Mouse
  mouseX: number;
  mouseY: number;
  mouseDeltaX: number;
  mouseDeltaY: number;
  mouseButtons: {
    left: boolean;
    right: boolean;
    middle: boolean;
  };
  
  // Keys
  keys: Set<string>;
  
  // Gamepad
  gamepadConnected: boolean;
  gamepadButtons: boolean[];
  gamepadAxes: number[];
}

export class InputSystem {
  private inputState: InputState;
  private canvas: HTMLCanvasElement;
  private isPointerLocked: boolean = false;
  private allowPointerLock: boolean = true;
  private mouseSensitivity: number = 1.0;
  private invertMouse: boolean = false;
  private keyBindings: Map<string, string> = new Map();
  
  constructor() {
    this.inputState = {
      moveForward: false,
      moveBackward: false,
      moveLeft: false,
      moveRight: false,
      jump: false,
      crouch: false,
      mouseX: 0,
      mouseY: 0,
      mouseDeltaX: 0,
      mouseDeltaY: 0,
      mouseButtons: {
        left: false,
        right: false,
        middle: false
      },
      keys: new Set(),
      gamepadConnected: false,
      gamepadButtons: [],
      gamepadAxes: []
    };
    
    // Initialize canvas as null, will be set later
    this.canvas = null as any;
  }
  
  async initialize(): Promise<void> {
    this.setupEventListeners();
    console.log('Input system initialized');
  }
  
  private setupEventListeners(): void {
    // Keyboard events
    document.addEventListener('keydown', (event) => this.handleKeyDown(event));
    document.addEventListener('keyup', (event) => this.handleKeyUp(event));
    
    // Mouse events
    document.addEventListener('mousedown', (event) => this.handleMouseDown(event));
    document.addEventListener('mouseup', (event) => this.handleMouseUp(event));
    document.addEventListener('mousemove', (event) => this.handleMouseMove(event));
    document.addEventListener('wheel', (event) => this.handleWheel(event));
    
    // Pointer lock events
    document.addEventListener('pointerlockchange', () => this.handlePointerLockChange());
    document.addEventListener('pointerlockerror', () => this.handlePointerLockError());
    
    // Gamepad events
    window.addEventListener('gamepadconnected', (event) => this.handleGamepadConnected(event));
    window.addEventListener('gamepaddisconnected', (event) => this.handleGamepadDisconnected(event));
  }
  
  private handleKeyDown(event: KeyboardEvent): void {
    // Don't process Escape key at all - let pause menu handle it
    if (event.code === 'Escape') {
      return;
    }
    
    this.inputState.keys.add(event.code);
    
    switch (event.code) {
      case 'KeyW':
      case 'ArrowUp':
        this.inputState.moveForward = true;
        break;
      case 'KeyS':
      case 'ArrowDown':
        this.inputState.moveBackward = true;
        break;
      case 'KeyA':
      case 'ArrowLeft':
        this.inputState.moveLeft = true;
        break;
      case 'KeyD':
      case 'ArrowRight':
        this.inputState.moveRight = true;
        break;
      case 'Space':
        this.inputState.jump = true;
        event.preventDefault();
        break;
      case 'KeyC':
        this.inputState.crouch = true;
        break;
    }
  }
  
  private handleKeyUp(event: KeyboardEvent): void {
    this.inputState.keys.delete(event.code);
    
    switch (event.code) {
      case 'KeyW':
      case 'ArrowUp':
        this.inputState.moveForward = false;
        break;
      case 'KeyS':
      case 'ArrowDown':
        this.inputState.moveBackward = false;
        break;
      case 'KeyA':
      case 'ArrowLeft':
        this.inputState.moveLeft = false;
        break;
      case 'KeyD':
      case 'ArrowRight':
        this.inputState.moveRight = false;
        break;
      case 'Space':
        this.inputState.jump = false;
        break;
      case 'KeyC':
        this.inputState.crouch = false;
        break;
    }
  }
  
  private handleMouseDown(event: MouseEvent): void {
    switch (event.button) {
      case 0:
        this.inputState.mouseButtons.left = true;
        break;
      case 1:
        this.inputState.mouseButtons.middle = true;
        break;
      case 2:
        this.inputState.mouseButtons.right = true;
        break;
    }
    
    // Request pointer lock on left click
    if (event.button === 0 && !this.isPointerLocked && this.allowPointerLock) {
      this.requestPointerLock();
    }
  }
  
  private handleMouseUp(event: MouseEvent): void {
    switch (event.button) {
      case 0:
        this.inputState.mouseButtons.left = false;
        break;
      case 1:
        this.inputState.mouseButtons.middle = false;
        break;
      case 2:
        this.inputState.mouseButtons.right = false;
        break;
    }
  }
  
  private handleMouseMove(event: MouseEvent): void {
    if (this.isPointerLocked) {
      let deltaX = event.movementX * this.mouseSensitivity;
      let deltaY = event.movementY * this.mouseSensitivity;
      
      // Apply mouse inversion if enabled
      if (this.invertMouse) {
        deltaY = -deltaY;
      }
      
      this.inputState.mouseDeltaX += deltaX;
      this.inputState.mouseDeltaY += deltaY;
      // Only log occasionally to avoid spam
      if (Math.random() < 0.01) {
        console.log(`Mouse move (locked): movementX=${event.movementX}, movementY=${event.movementY}, accumulated deltaX=${this.inputState.mouseDeltaX}, deltaY=${this.inputState.mouseDeltaY}`);
      }
    } else {
      this.inputState.mouseX = event.clientX;
      this.inputState.mouseY = event.clientY;
    }
  }
  
  private handleWheel(event: WheelEvent): void {
    // Handle mouse wheel events
    event.preventDefault();
  }
  
  private handlePointerLockChange(): void {
    this.isPointerLocked = document.pointerLockElement === this.canvas;
    console.log('Pointer lock changed:', this.isPointerLocked ? 'LOCKED' : 'UNLOCKED');
  }
  
  private handlePointerLockError(): void {
    console.error('Pointer lock failed');
    this.isPointerLocked = false;
  }
  
  private handleGamepadConnected(event: GamepadEvent): void {
    this.inputState.gamepadConnected = true;
    console.log('Gamepad connected:', event.gamepad.id);
  }
  
  private handleGamepadDisconnected(event: GamepadEvent): void {
    this.inputState.gamepadConnected = false;
    console.log('Gamepad disconnected:', event.gamepad.id);
  }
  
  requestPointerLock(): void {
    if (this.canvas && !this.isPointerLocked && this.allowPointerLock) {
      console.log('Requesting pointer lock...');
      this.canvas.requestPointerLock();
    } else {
      console.log('Cannot request pointer lock - canvas:', !!this.canvas, 'already locked:', this.isPointerLocked, 'allowed:', this.allowPointerLock);
    }
  }
  
  exitPointerLock(): void {
    if (this.isPointerLocked) {
      document.exitPointerLock();
    }
  }
  
  setCanvas(canvas: HTMLCanvasElement): void {
    this.canvas = canvas;
  }
  
  update(_deltaTime: number): void {
    // Update gamepad state
    if (this.inputState.gamepadConnected) {
      const gamepads = navigator.getGamepads();
      if (gamepads[0]) {
        const gamepad = gamepads[0];
        this.inputState.gamepadButtons = Array.from(gamepad.buttons.map(button => button.pressed));
        this.inputState.gamepadAxes = Array.from(gamepad.axes);
      }
    }
    
    // Don't reset mouse delta here - let the components consume it
    // The mouse delta will be reset when components read it
  }
  
  getInputState(): InputState {
    return { ...this.inputState };
  }
  
  isKeyPressed(key: string): boolean {
    return this.inputState.keys.has(key);
  }
  
  isMouseButtonPressed(button: 'left' | 'right' | 'middle'): boolean {
    return this.inputState.mouseButtons[button];
  }
  
  getMousePosition(): { x: number; y: number } {
    return {
      x: this.inputState.mouseX,
      y: this.inputState.mouseY
    };
  }
  
  getMouseDelta(): { x: number; y: number } {
    return {
      x: this.inputState.mouseDeltaX,
      y: this.inputState.mouseDeltaY
    };
  }
  
  getPointerLocked(): boolean {
    return this.isPointerLocked;
  }
  
  setAllowPointerLock(allow: boolean): void {
    this.allowPointerLock = allow;
    console.log('Pointer lock allowed:', allow);
  }
  
  getAllowPointerLock(): boolean {
    return this.allowPointerLock;
  }
  
  resetInputState(): void {
    // Reset all input states to prevent stuck keys
    this.inputState.keys.clear();
    this.inputState.moveForward = false;
    this.inputState.moveBackward = false;
    this.inputState.moveLeft = false;
    this.inputState.moveRight = false;
    this.inputState.jump = false;
    this.inputState.crouch = false;
    this.inputState.mouseButtons.left = false;
    this.inputState.mouseButtons.right = false;
    this.inputState.mouseButtons.middle = false;
    this.inputState.mouseDeltaX = 0;
    this.inputState.mouseDeltaY = 0;
    console.log('Input state reset');
  }
  
  resetMouseDelta(): void {
    this.inputState.mouseDeltaX = 0;
    this.inputState.mouseDeltaY = 0;
  }
  
  setMouseSensitivity(sensitivity: number): void {
    this.mouseSensitivity = Math.max(0.1, Math.min(5.0, sensitivity));
    console.log('Mouse sensitivity set to:', this.mouseSensitivity);
  }
  
  getMouseSensitivity(): number {
    return this.mouseSensitivity;
  }
  
  setInvertMouse(invert: boolean): void {
    this.invertMouse = invert;
    console.log('Mouse inversion set to:', invert);
  }
  
  getInvertMouse(): boolean {
    return this.invertMouse;
  }
  
  setKeyBindings(bindings: Record<string, string>): void {
    this.keyBindings.clear();
    for (const [action, key] of Object.entries(bindings)) {
      this.keyBindings.set(action, key);
    }
    console.log('Key bindings updated:', bindings);
  }
  
  getKeyBindings(): Record<string, string> {
    const bindings: Record<string, string> = {};
    for (const [action, key] of this.keyBindings.entries()) {
      bindings[action] = key;
    }
    return bindings;
  }
  
  destroy(): void {
    // Remove event listeners
    document.removeEventListener('keydown', this.handleKeyDown);
    document.removeEventListener('keyup', this.handleKeyUp);
    document.removeEventListener('mousedown', this.handleMouseDown);
    document.removeEventListener('mouseup', this.handleMouseUp);
    document.removeEventListener('mousemove', this.handleMouseMove);
    document.removeEventListener('wheel', this.handleWheel);
    document.removeEventListener('pointerlockchange', this.handlePointerLockChange);
    document.removeEventListener('pointerlockerror', this.handlePointerLockError);
    window.removeEventListener('gamepadconnected', this.handleGamepadConnected);
    window.removeEventListener('gamepaddisconnected', this.handleGamepadDisconnected);
    
    console.log('Input system destroyed');
  }
}
