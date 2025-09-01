import { THE_BRAIN_ENGN } from './core/GameEngine';

class FireFestGame {
  public gameEngine!: THE_BRAIN_ENGN;
  private canvas: HTMLCanvasElement;
  private loadingScreen: HTMLElement;
  private progressBar: HTMLElement;
  private loadingPercentage: HTMLElement;
  
  constructor() {
    this.canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
    this.loadingScreen = document.getElementById('loadingScreen') as HTMLElement;
    this.progressBar = document.getElementById('progressBar') as HTMLElement;
    this.loadingPercentage = document.getElementById('loadingPercentage') as HTMLElement;
    
    if (!this.canvas) {
      throw new Error('Game canvas not found');
    }
    
    this.initializeGame();
  }
  
  private async initializeGame(): Promise<void> {
    const startTime = Date.now();
    const minLoadTime = 2500; // 2.5 seconds minimum
    const maxInitTime = 5000; // 5 seconds maximum for initialization
    
    try {
      // Add timeout to prevent hanging
      const initPromise = this.performInitialization();
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Initialization timeout after 5 seconds')), maxInitTime);
      });
      
      await Promise.race([initPromise, timeoutPromise]);
      
      // Ensure minimum load time
      const elapsedTime = Date.now() - startTime;
      const remainingTime = Math.max(0, minLoadTime - elapsedTime);
      
      if (remainingTime > 0) {
        console.log(`Waiting ${remainingTime}ms to complete minimum load time...`);
        await new Promise(resolve => setTimeout(resolve, remainingTime));
      }
      
      this.updateProgress(100);
      
      // Hide loading screen after a brief delay
      setTimeout(() => {
        console.log('Hiding loading screen...');
        this.hideLoadingScreen();
        console.log('Loading screen hidden');
        console.log('Fire-Fest game started successfully!');
      }, 500);
      
    } catch (error) {
      console.error('Failed to initialize game:', error);
      this.showErrorWithRetry('Failed to initialize game. Click to retry or refresh the page.');
    }
  }
  
  private async performInitialization(): Promise<void> {
    console.log('Starting game initialization...');
    
    // Show loading screen
    this.showLoadingScreen();
    console.log('Loading screen shown');
    
    // Start loading progress
    this.updateProgress(10);
    
    // Create game engine
    console.log('Creating game engine...');
    this.gameEngine = new THE_BRAIN_ENGN({
      canvas: this.canvas,
      width: window.innerWidth,
      height: window.innerHeight,
      debug: true,
      maxFPS: 60
    });
    console.log('Game engine created');
    this.updateProgress(25);
    
    // Set up input system canvas
    console.log('Setting up input system...');
    try {
      this.gameEngine.input.setCanvas(this.canvas);
      console.log('Input system canvas set');
      this.updateProgress(40);
    } catch (error) {
      console.error('Error setting up input system:', error);
      throw error;
    }
    
    // Initialize game engine
    console.log('Initializing game engine...');
    try {
      await this.gameEngine.initialize();
      console.log('Game engine initialized');
      this.updateProgress(70);
    } catch (error) {
      console.error('Error initializing game engine:', error);
      throw error;
    }
    
    // Start the game
    console.log('Starting game...');
    this.gameEngine.start();
    console.log('Game started');
    this.updateProgress(85);
    
    // Set up UI updates
    console.log('Setting up UI updates...');
    this.setupUIUpdates();
    console.log('UI updates set up');
    this.updateProgress(95);
  }
  
  private showLoadingScreen(): void {
    this.loadingScreen.classList.remove('hidden');
    this.updateProgress(0);
  }
  
  private hideLoadingScreen(): void {
    this.loadingScreen.classList.add('hidden');
  }
  
  private updateProgress(percent: number): void {
    this.progressBar.style.width = `${percent}%`;
    if (this.loadingPercentage) {
      this.loadingPercentage.textContent = `${Math.round(percent)}%`;
    }
  }
  
  // @ts-ignore - Intentionally unused for future use
  private _showError(message: string): void {
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(255, 0, 0, 0.9);
      color: white;
      padding: 20px;
      border-radius: 8px;
      text-align: center;
      z-index: 10000;
    `;
    errorDiv.textContent = message;
    document.body.appendChild(errorDiv);
  }
  
  private showErrorWithRetry(message: string): void {
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(255, 0, 0, 0.9);
      color: white;
      padding: 20px;
      border-radius: 8px;
      font-size: 16px;
      z-index: 10000;
      text-align: center;
      max-width: 400px;
      cursor: pointer;
    `;
    errorDiv.textContent = message;
    errorDiv.addEventListener('click', () => {
      document.body.removeChild(errorDiv);
      this.initializeGame();
    });
    document.body.appendChild(errorDiv);
  }
  
  private setupUIUpdates(): void {
    // Update UI every frame
    const updateUI = () => {
      if (this.gameEngine.isGameRunning) {
        this.updateHUD();
        requestAnimationFrame(updateUI);
      }
    };
    
    updateUI();
  }
  
  private updateHUD(): void {
    // Update health bar
    const healthFill = document.getElementById('healthFill') as HTMLElement;
    const healthText = document.getElementById('healthText') as HTMLElement;
    
    if (healthFill && healthText) {
      // For now, show default health values
      healthFill.style.width = '100%';
      healthText.textContent = '100';
    }
    
    // Update ammo counter
    const ammoCounter = document.getElementById('ammoCounter') as HTMLElement;
    if (ammoCounter) {
      // For now, show default ammo values
      ammoCounter.textContent = '30 / 30';
    }
  }
  
  public destroy(): void {
    if (this.gameEngine) {
      this.gameEngine.destroy();
    }
  }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const game = new FireFestGame();
  
  // Handle window resize
  window.addEventListener('resize', () => {
    if (game.gameEngine) {
      game.gameEngine.renderer.resize(window.innerWidth, window.innerHeight);
    }
  });
  
  // Handle page unload
  window.addEventListener('beforeunload', () => {
    game.destroy();
  });
});

// Handle errors
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
});
