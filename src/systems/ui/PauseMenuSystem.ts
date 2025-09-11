import { EventEmitter } from '../../core/EventEmitter';
import { SettingsSystem } from './SettingsSystem';

export interface PauseMenuConfig {
  container: HTMLElement;
  gameEngine?: any;
}

export class PauseMenuSystem extends EventEmitter {
  private container: HTMLElement;
  private gameEngine: any;
  private isPaused: boolean = false;
  private isInitialized: boolean = false;
  private escapeHandler: (e: KeyboardEvent) => void;
  private settingsSystem: SettingsSystem;

  constructor(config: PauseMenuConfig) {
    super();
    this.container = config.container;
    this.gameEngine = config.gameEngine;
    this.escapeHandler = this.handleEscapeKey.bind(this);
    this.settingsSystem = new SettingsSystem({
      container: this.container,
      gameEngine: this.gameEngine
    });
  }

  async initialize(): Promise<void> {
    if (this.isInitialized) return;

    console.log('Initializing PauseMenuSystem...');
    
    // Initialize settings system
    await this.settingsSystem.initialize();
    
    // Create pause menu HTML
    this.createPauseMenuHTML();
    
    // Set up event listeners
    this.setupEventListeners();
    
    this.isInitialized = true;
    console.log('PauseMenuSystem initialized');
  }

  private createPauseMenuHTML(): void {
    const pauseMenuHTML = `
      <div id="pauseMenu" class="pause-menu">
        <div class="pause-menu-content">
          <h2 class="pause-title">PAUSED</h2>
          <div class="pause-options">
            <button class="pause-option resume" id="resumeBtn">RESUME</button>
            <button class="pause-option" id="settingsBtn">SETTINGS</button>
            <button class="pause-option" id="restartBtn">RESTART</button>
            <button class="pause-option" id="mainMenuBtn">MAIN MENU</button>
          </div>
        </div>
      </div>
    `;

    this.container.insertAdjacentHTML('beforeend', pauseMenuHTML);
  }

  private setupEventListeners(): void {
    // Button event listeners
    const resumeBtn = document.getElementById('resumeBtn');
    const settingsBtn = document.getElementById('settingsBtn');
    const restartBtn = document.getElementById('restartBtn');
    const mainMenuBtn = document.getElementById('mainMenuBtn');

    if (resumeBtn) resumeBtn.addEventListener('click', () => this.resume());
    if (settingsBtn) settingsBtn.addEventListener('click', () => this.showSettings());
    if (restartBtn) restartBtn.addEventListener('click', () => this.restart());
    if (mainMenuBtn) mainMenuBtn.addEventListener('click', () => this.goToMainMenu());

    // Escape key listener
    document.addEventListener('keydown', this.escapeHandler);

    // Click outside to resume
    const pauseMenu = document.getElementById('pauseMenu');
    if (pauseMenu) {
      pauseMenu.addEventListener('click', (e) => {
        if (e.target === pauseMenu) {
          this.resume();
        }
      });
    }
  }

  private handleEscapeKey(e: KeyboardEvent): void {
    if (e.code === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      
      if (this.isPaused) {
        this.resume();
      } else {
        this.pause();
      }
    }
  }

  pause(): void {
    if (this.isPaused) return;

    console.log('Pausing game...');
    this.isPaused = true;
    
    // Show pause menu
    const pauseMenu = document.getElementById('pauseMenu');
    if (pauseMenu) {
      pauseMenu.classList.add('visible');
    }

    // Pause game engine
    if (this.gameEngine) {
      this.gameEngine.pause();
    }

    // Disable pointer lock requests
    if (this.gameEngine?.input) {
      this.gameEngine.input.setAllowPointerLock(false);
    }

    // Show cursor
    document.body.style.cursor = 'default';

    // Emit pause event
    this.emit('pause');

    console.log('Game paused');
  }

  async resume(): Promise<void> {
    if (!this.isPaused) return;

    console.log('Resuming game...');
    this.isPaused = false;
    
    // Hide pause menu
    const pauseMenu = document.getElementById('pauseMenu');
    if (pauseMenu) {
      pauseMenu.classList.remove('visible');
    }

    // Re-enable pointer lock and reset input
    if (this.gameEngine?.input) {
      this.gameEngine.input.setAllowPointerLock(true);
      this.gameEngine.input.resetInputState();
    }

    // Resume game engine
    if (this.gameEngine) {
      this.gameEngine.resume();
    }

    // Wait for state to settle
    await this.delay(100);

    // Hide cursor and request pointer lock
    document.body.style.cursor = 'none';
    const canvas = document.getElementById('gameCanvas');
    if (canvas) {
      canvas.requestPointerLock();
    }

    // Wait for pointer lock to establish
    await this.delay(100);

    // Emit resume event
    this.emit('resume');

    console.log('Game resumed');
  }

  private showSettings(): void {
    this.settingsSystem.show();
  }

  private restart(): void {
    if (confirm('Are you sure you want to restart the game?')) {
      window.location.reload();
    }
  }

  private goToMainMenu(): void {
    if (confirm('Are you sure you want to return to the main menu?')) {
      window.location.href = 'start-menu.html';
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  setGameEngine(gameEngine: any): void {
    this.gameEngine = gameEngine;
  }

  getIsPaused(): boolean {
    return this.isPaused;
  }

  destroy(): void {
    // Remove event listeners
    document.removeEventListener('keydown', this.escapeHandler);
    
    // Destroy settings system
    this.settingsSystem.destroy();
    
    // Remove pause menu HTML
    const pauseMenu = document.getElementById('pauseMenu');
    if (pauseMenu) {
      pauseMenu.remove();
    }
    
    this.isInitialized = false;
    console.log('PauseMenuSystem destroyed');
  }
}
