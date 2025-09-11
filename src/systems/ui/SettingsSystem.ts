import { EventEmitter } from '../../core/EventEmitter';

export interface GameSettings {
  // Audio Settings
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  voiceVolume: number;
  audioEnabled: boolean;
  
  // Graphics Settings
  resolution: string;
  fullscreen: boolean;
  vsync: boolean;
  antiAliasing: boolean;
  shadows: boolean;
  particleEffects: boolean;
  renderDistance: number;
  textureQuality: 'low' | 'medium' | 'high' | 'ultra';
  
  // Gameplay Settings
  mouseSensitivity: number;
  invertMouse: boolean;
  fov: number;
  crosshairStyle: 'default' | 'dot' | 'cross' | 'circle';
  crosshairColor: string;
  showFPS: boolean;
  showPing: boolean;
  
  // Controls Settings
  keyBindings: Record<string, string>;
  autoRun: boolean;
  toggleCrouch: boolean;
  toggleSprint: boolean;
  
  // UI Settings
  uiScale: number;
  showHUD: boolean;
  showMinimap: boolean;
  showDamageNumbers: boolean;
  showKillFeed: boolean;
  language: string;
  
  // Advanced Settings
  debugMode: boolean;
  developerConsole: boolean;
  performanceMode: 'quality' | 'balanced' | 'performance';
}

export interface SettingsSystemConfig {
  container: HTMLElement;
  gameEngine?: any;
}

export class SettingsSystem extends EventEmitter {
  private container: HTMLElement;
  private gameEngine: any;
  private isInitialized: boolean = false;
  private currentSettings: GameSettings;
  private defaultSettings: GameSettings;
  private pendingSettings: GameSettings;
  private hasUnsavedChanges: boolean = false;

  constructor(config: SettingsSystemConfig) {
    super();
    this.container = config.container;
    this.gameEngine = config.gameEngine;
    this.defaultSettings = this.getDefaultSettings();
    this.currentSettings = this.loadSettings();
    this.pendingSettings = { ...this.currentSettings };
    this.hasUnsavedChanges = false;
  }

  async initialize(): Promise<void> {
    if (this.isInitialized) return;

    console.log('Initializing SettingsSystem...');
    
    // Create settings menu HTML
    this.createSettingsMenuHTML();
    
    // Set up event listeners
    this.setupEventListeners();
    
    // Don't apply settings during initialization - only when user clicks Apply
    // this.applySettings(this.currentSettings);
    
    this.isInitialized = true;
    console.log('SettingsSystem initialized');
  }

  private getDefaultSettings(): GameSettings {
    return {
      // Audio Settings
      masterVolume: 0.8,
      musicVolume: 0.6,
      sfxVolume: 0.8,
      voiceVolume: 0.7,
      audioEnabled: true,
      
      // Graphics Settings
      resolution: '1920x1080',
      fullscreen: false,
      vsync: true,
      antiAliasing: true,
      shadows: true,
      particleEffects: true,
      renderDistance: 100,
      textureQuality: 'high',
      
      // Gameplay Settings
      mouseSensitivity: 1.0,
      invertMouse: false,
      fov: 75,
      crosshairStyle: 'default',
      crosshairColor: '#ffffff',
      showFPS: false,
      showPing: false,
      
      // Controls Settings
      keyBindings: {
        'forward': 'KeyW',
        'backward': 'KeyS',
        'left': 'KeyA',
        'right': 'KeyD',
        'jump': 'Space',
        'crouch': 'KeyC',
        'sprint': 'ShiftLeft',
        'reload': 'KeyR',
        'interact': 'KeyE',
        'inventory': 'KeyI',
        'map': 'KeyM',
        'pause': 'Escape'
      },
      autoRun: false,
      toggleCrouch: false,
      toggleSprint: false,
      
      // UI Settings
      uiScale: 1.0,
      showHUD: true,
      showMinimap: true,
      showDamageNumbers: true,
      showKillFeed: true,
      language: 'en',
      
      // Advanced Settings
      debugMode: false,
      developerConsole: false,
      performanceMode: 'balanced'
    };
  }

  private loadSettings(): GameSettings {
    try {
      const saved = localStorage.getItem('firefest-settings');
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...this.defaultSettings, ...parsed };
      }
    } catch (error) {
      console.warn('Failed to load settings:', error);
    }
    return { ...this.defaultSettings };
  }

  private saveSettings(): void {
    try {
      localStorage.setItem('firefest-settings', JSON.stringify(this.currentSettings));
      this.emit('settingsChanged', this.currentSettings);
    } catch (error) {
      console.warn('Failed to save settings:', error);
    }
  }

  private createSettingsMenuHTML(): void {
    const settingsHTML = `
      <div id="settingsMenu" class="settings-menu">
        <div class="settings-content">
          <div class="settings-header">
            <h2 class="settings-title">SETTINGS</h2>
            <button class="settings-close" id="settingsCloseBtn">✕</button>
          </div>
          
          <div class="settings-tabs">
            <button class="settings-tab active" data-tab="audio">AUDIO</button>
            <button class="settings-tab" data-tab="graphics">GRAPHICS</button>
            <button class="settings-tab" data-tab="gameplay">GAMEPLAY</button>
            <button class="settings-tab" data-tab="controls">CONTROLS</button>
            <button class="settings-tab" data-tab="ui">UI</button>
            <button class="settings-tab" data-tab="advanced">ADVANCED</button>
          </div>
          
          <div class="settings-body">
            <!-- Audio Settings -->
            <div class="settings-panel active" id="audio-panel">
              <div class="settings-group">
                <h3>Audio Settings</h3>
                
                <div class="setting-item">
                  <label class="setting-label">
                    <input type="checkbox" id="audioEnabled" ${this.currentSettings.audioEnabled ? 'checked' : ''}>
                    Enable Audio
                  </label>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">Master Volume</label>
                  <div class="setting-control">
                    <input type="range" id="masterVolume" min="0" max="1" step="0.1" value="${this.currentSettings.masterVolume}">
                    <span class="setting-value">${Math.round(this.currentSettings.masterVolume * 100)}%</span>
                  </div>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">Music Volume</label>
                  <div class="setting-control">
                    <input type="range" id="musicVolume" min="0" max="1" step="0.1" value="${this.currentSettings.musicVolume}">
                    <span class="setting-value">${Math.round(this.currentSettings.musicVolume * 100)}%</span>
                  </div>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">SFX Volume</label>
                  <div class="setting-control">
                    <input type="range" id="sfxVolume" min="0" max="1" step="0.1" value="${this.currentSettings.sfxVolume}">
                    <span class="setting-value">${Math.round(this.currentSettings.sfxVolume * 100)}%</span>
                  </div>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">Voice Volume</label>
                  <div class="setting-control">
                    <input type="range" id="voiceVolume" min="0" max="1" step="0.1" value="${this.currentSettings.voiceVolume}">
                    <span class="setting-value">${Math.round(this.currentSettings.voiceVolume * 100)}%</span>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Graphics Settings -->
            <div class="settings-panel" id="graphics-panel">
              <div class="settings-group">
                <h3>Graphics Settings</h3>
                
                <div class="setting-item">
                  <label class="setting-label">Resolution</label>
                  <div class="setting-control">
                    <select id="resolution">
                      <option value="1280x720" ${this.currentSettings.resolution === '1280x720' ? 'selected' : ''}>1280x720</option>
                      <option value="1920x1080" ${this.currentSettings.resolution === '1920x1080' ? 'selected' : ''}>1920x1080</option>
                      <option value="2560x1440" ${this.currentSettings.resolution === '2560x1440' ? 'selected' : ''}>2560x1440</option>
                      <option value="3840x2160" ${this.currentSettings.resolution === '3840x2160' ? 'selected' : ''}>3840x2160</option>
                    </select>
                  </div>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">
                    <input type="checkbox" id="fullscreen" ${this.currentSettings.fullscreen ? 'checked' : ''}>
                    Fullscreen
                  </label>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">
                    <input type="checkbox" id="vsync" ${this.currentSettings.vsync ? 'checked' : ''}>
                    VSync
                  </label>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">
                    <input type="checkbox" id="antiAliasing" ${this.currentSettings.antiAliasing ? 'checked' : ''}>
                    Anti-Aliasing
                  </label>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">
                    <input type="checkbox" id="shadows" ${this.currentSettings.shadows ? 'checked' : ''}>
                    Shadows
                  </label>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">
                    <input type="checkbox" id="particleEffects" ${this.currentSettings.particleEffects ? 'checked' : ''}>
                    Particle Effects
                  </label>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">Render Distance</label>
                  <div class="setting-control">
                    <input type="range" id="renderDistance" min="50" max="200" step="10" value="${this.currentSettings.renderDistance}">
                    <span class="setting-value">${this.currentSettings.renderDistance}m</span>
                  </div>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">Texture Quality</label>
                  <div class="setting-control">
                    <select id="textureQuality">
                      <option value="low" ${this.currentSettings.textureQuality === 'low' ? 'selected' : ''}>Low</option>
                      <option value="medium" ${this.currentSettings.textureQuality === 'medium' ? 'selected' : ''}>Medium</option>
                      <option value="high" ${this.currentSettings.textureQuality === 'high' ? 'selected' : ''}>High</option>
                      <option value="ultra" ${this.currentSettings.textureQuality === 'ultra' ? 'selected' : ''}>Ultra</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Gameplay Settings -->
            <div class="settings-panel" id="gameplay-panel">
              <div class="settings-group">
                <h3>Gameplay Settings</h3>
                
                <div class="setting-item">
                  <label class="setting-label">Mouse Sensitivity</label>
                  <div class="setting-control">
                    <input type="range" id="mouseSensitivity" min="0.1" max="3.0" step="0.1" value="${this.currentSettings.mouseSensitivity}">
                    <span class="setting-value">${this.currentSettings.mouseSensitivity}x</span>
                  </div>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">
                    <input type="checkbox" id="invertMouse" ${this.currentSettings.invertMouse ? 'checked' : ''}>
                    Invert Mouse
                  </label>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">Field of View</label>
                  <div class="setting-control">
                    <input type="range" id="fov" min="60" max="120" step="5" value="${this.currentSettings.fov}">
                    <span class="setting-value">${this.currentSettings.fov}°</span>
                  </div>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">Crosshair Style</label>
                  <div class="setting-control">
                    <select id="crosshairStyle">
                      <option value="default" ${this.currentSettings.crosshairStyle === 'default' ? 'selected' : ''}>Default</option>
                      <option value="dot" ${this.currentSettings.crosshairStyle === 'dot' ? 'selected' : ''}>Dot</option>
                      <option value="cross" ${this.currentSettings.crosshairStyle === 'cross' ? 'selected' : ''}>Cross</option>
                      <option value="circle" ${this.currentSettings.crosshairStyle === 'circle' ? 'selected' : ''}>Circle</option>
                    </select>
                  </div>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">Crosshair Color</label>
                  <div class="setting-control">
                    <input type="color" id="crosshairColor" value="${this.currentSettings.crosshairColor}">
                  </div>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">
                    <input type="checkbox" id="showFPS" ${this.currentSettings.showFPS ? 'checked' : ''}>
                    Show FPS
                  </label>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">
                    <input type="checkbox" id="showPing" ${this.currentSettings.showPing ? 'checked' : ''}>
                    Show Ping
                  </label>
                </div>
              </div>
            </div>
            
            <!-- Controls Settings -->
            <div class="settings-panel" id="controls-panel">
              <div class="settings-group">
                <h3>Controls Settings</h3>
                
                <div class="setting-item">
                  <label class="setting-label">
                    <input type="checkbox" id="autoRun" ${this.currentSettings.autoRun ? 'checked' : ''}>
                    Auto Run
                  </label>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">
                    <input type="checkbox" id="toggleCrouch" ${this.currentSettings.toggleCrouch ? 'checked' : ''}>
                    Toggle Crouch
                  </label>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">
                    <input type="checkbox" id="toggleSprint" ${this.currentSettings.toggleSprint ? 'checked' : ''}>
                    Toggle Sprint
                  </label>
                </div>
                
                <div class="keybindings">
                  <h4>Key Bindings</h4>
                  <div class="keybinding-list">
                    ${Object.entries(this.currentSettings.keyBindings).map(([action, key]) => `
                      <div class="keybinding-item">
                        <span class="keybinding-action">${action.toUpperCase()}</span>
                        <button class="keybinding-key" data-action="${action}">${this.getKeyDisplayName(key)}</button>
                      </div>
                    `).join('')}
                  </div>
                </div>
              </div>
            </div>
            
            <!-- UI Settings -->
            <div class="settings-panel" id="ui-panel">
              <div class="settings-group">
                <h3>UI Settings</h3>
                
                <div class="setting-item">
                  <label class="setting-label">UI Scale</label>
                  <div class="setting-control">
                    <input type="range" id="uiScale" min="0.5" max="2.0" step="0.1" value="${this.currentSettings.uiScale}">
                    <span class="setting-value">${this.currentSettings.uiScale}x</span>
                  </div>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">
                    <input type="checkbox" id="showHUD" ${this.currentSettings.showHUD ? 'checked' : ''}>
                    Show HUD
                  </label>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">
                    <input type="checkbox" id="showMinimap" ${this.currentSettings.showMinimap ? 'checked' : ''}>
                    Show Minimap
                  </label>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">
                    <input type="checkbox" id="showDamageNumbers" ${this.currentSettings.showDamageNumbers ? 'checked' : ''}>
                    Show Damage Numbers
                  </label>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">
                    <input type="checkbox" id="showKillFeed" ${this.currentSettings.showKillFeed ? 'checked' : ''}>
                    Show Kill Feed
                  </label>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">Language</label>
                  <div class="setting-control">
                    <select id="language">
                      <option value="en" ${this.currentSettings.language === 'en' ? 'selected' : ''}>English</option>
                      <option value="es" ${this.currentSettings.language === 'es' ? 'selected' : ''}>Español</option>
                      <option value="fr" ${this.currentSettings.language === 'fr' ? 'selected' : ''}>Français</option>
                      <option value="de" ${this.currentSettings.language === 'de' ? 'selected' : ''}>Deutsch</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Advanced Settings -->
            <div class="settings-panel" id="advanced-panel">
              <div class="settings-group">
                <h3>Advanced Settings</h3>
                
                <div class="setting-item">
                  <label class="setting-label">
                    <input type="checkbox" id="debugMode" ${this.currentSettings.debugMode ? 'checked' : ''}>
                    Debug Mode
                  </label>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">
                    <input type="checkbox" id="developerConsole" ${this.currentSettings.developerConsole ? 'checked' : ''}>
                    Developer Console
                  </label>
                </div>
                
                <div class="setting-item">
                  <label class="setting-label">Performance Mode</label>
                  <div class="setting-control">
                    <select id="performanceMode">
                      <option value="quality" ${this.currentSettings.performanceMode === 'quality' ? 'selected' : ''}>Quality</option>
                      <option value="balanced" ${this.currentSettings.performanceMode === 'balanced' ? 'selected' : ''}>Balanced</option>
                      <option value="performance" ${this.currentSettings.performanceMode === 'performance' ? 'selected' : ''}>Performance</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="settings-footer">
            <button class="settings-button reset" id="resetSettingsBtn">RESET TO DEFAULTS</button>
            <button class="settings-button cancel" id="cancelSettingsBtn">CANCEL</button>
            <button class="settings-button apply" id="applySettingsBtn">APPLY</button>
          </div>
        </div>
      </div>
    `;

    this.container.insertAdjacentHTML('beforeend', settingsHTML);
  }

  private setupEventListeners(): void {
    // Close button
    const closeBtn = document.getElementById('settingsCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', () => this.hide());

    // Tab switching
    const tabs = document.querySelectorAll('.settings-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => this.switchTab(tab.getAttribute('data-tab')!));
    });

    // Settings controls
    this.setupSettingsControls();

    // Footer buttons
    const resetBtn = document.getElementById('resetSettingsBtn');
    const applyBtn = document.getElementById('applySettingsBtn');
    const cancelBtn = document.getElementById('cancelSettingsBtn');
    
    if (resetBtn) resetBtn.addEventListener('click', () => this.resetToDefaults());
    if (applyBtn) applyBtn.addEventListener('click', () => this.applyPendingSettings());
    if (cancelBtn) cancelBtn.addEventListener('click', () => this.cancelSettings());

    // Click outside to close
    const settingsMenu = document.getElementById('settingsMenu');
    if (settingsMenu) {
      settingsMenu.addEventListener('click', (e) => {
        if (e.target === settingsMenu) {
          this.hide();
        }
      });
    }
  }

  private setupSettingsControls(): void {
    // Audio controls
    const audioEnabled = document.getElementById('audioEnabled') as HTMLInputElement;
    const masterVolume = document.getElementById('masterVolume') as HTMLInputElement;
    const musicVolume = document.getElementById('musicVolume') as HTMLInputElement;
    const sfxVolume = document.getElementById('sfxVolume') as HTMLInputElement;
    const voiceVolume = document.getElementById('voiceVolume') as HTMLInputElement;

    if (audioEnabled) {
      audioEnabled.addEventListener('change', (e) => {
        this.pendingSettings.audioEnabled = (e.target as HTMLInputElement).checked;
        this.updateVolumeDisplay();
        this.markAsUnsaved();
      });
    }

    const volumeSliders = [
      { element: masterVolume, setting: 'masterVolume' },
      { element: musicVolume, setting: 'musicVolume' },
      { element: sfxVolume, setting: 'sfxVolume' },
      { element: voiceVolume, setting: 'voiceVolume' }
    ];

    volumeSliders.forEach(({ element, setting }) => {
      if (element) {
        element.addEventListener('input', (e) => {
          const value = parseFloat((e.target as HTMLInputElement).value);
          (this.pendingSettings as any)[setting] = value;
          this.updateVolumeDisplay();
          this.markAsUnsaved();
        });
      }
    });

    // Graphics controls
    const resolution = document.getElementById('resolution') as HTMLSelectElement;
    const fullscreen = document.getElementById('fullscreen') as HTMLInputElement;
    const vsync = document.getElementById('vsync') as HTMLInputElement;
    const antiAliasing = document.getElementById('antiAliasing') as HTMLInputElement;
    const shadows = document.getElementById('shadows') as HTMLInputElement;
    const particleEffects = document.getElementById('particleEffects') as HTMLInputElement;
    const renderDistance = document.getElementById('renderDistance') as HTMLInputElement;
    const textureQuality = document.getElementById('textureQuality') as HTMLSelectElement;

    if (resolution) {
      resolution.addEventListener('change', (e) => {
        this.currentSettings.resolution = (e.target as HTMLSelectElement).value;
      });
    }

    if (fullscreen) {
      fullscreen.addEventListener('change', (e) => {
        this.currentSettings.fullscreen = (e.target as HTMLInputElement).checked;
      });
    }

    if (vsync) {
      vsync.addEventListener('change', (e) => {
        this.currentSettings.vsync = (e.target as HTMLInputElement).checked;
      });
    }

    if (antiAliasing) {
      antiAliasing.addEventListener('change', (e) => {
        this.currentSettings.antiAliasing = (e.target as HTMLInputElement).checked;
      });
    }

    if (shadows) {
      shadows.addEventListener('change', (e) => {
        this.currentSettings.shadows = (e.target as HTMLInputElement).checked;
      });
    }

    if (particleEffects) {
      particleEffects.addEventListener('change', (e) => {
        this.currentSettings.particleEffects = (e.target as HTMLInputElement).checked;
      });
    }

    if (renderDistance) {
      renderDistance.addEventListener('input', (e) => {
        this.currentSettings.renderDistance = parseInt((e.target as HTMLInputElement).value);
        this.updateRenderDistanceDisplay();
      });
    }

    if (textureQuality) {
      textureQuality.addEventListener('change', (e) => {
        this.currentSettings.textureQuality = (e.target as HTMLSelectElement).value as any;
      });
    }

    // Gameplay controls
    const mouseSensitivity = document.getElementById('mouseSensitivity') as HTMLInputElement;
    const invertMouse = document.getElementById('invertMouse') as HTMLInputElement;
    const fov = document.getElementById('fov') as HTMLInputElement;
    const crosshairStyle = document.getElementById('crosshairStyle') as HTMLSelectElement;
    const crosshairColor = document.getElementById('crosshairColor') as HTMLInputElement;
    const showFPS = document.getElementById('showFPS') as HTMLInputElement;
    const showPing = document.getElementById('showPing') as HTMLInputElement;

    if (mouseSensitivity) {
      mouseSensitivity.addEventListener('input', (e) => {
        this.currentSettings.mouseSensitivity = parseFloat((e.target as HTMLInputElement).value);
        this.updateMouseSensitivityDisplay();
      });
    }

    if (invertMouse) {
      invertMouse.addEventListener('change', (e) => {
        this.currentSettings.invertMouse = (e.target as HTMLInputElement).checked;
      });
    }

    if (fov) {
      fov.addEventListener('input', (e) => {
        this.currentSettings.fov = parseInt((e.target as HTMLInputElement).value);
        this.updateFOVDisplay();
      });
    }

    if (crosshairStyle) {
      crosshairStyle.addEventListener('change', (e) => {
        this.currentSettings.crosshairStyle = (e.target as HTMLSelectElement).value as any;
      });
    }

    if (crosshairColor) {
      crosshairColor.addEventListener('change', (e) => {
        this.currentSettings.crosshairColor = (e.target as HTMLInputElement).value;
      });
    }

    if (showFPS) {
      showFPS.addEventListener('change', (e) => {
        this.currentSettings.showFPS = (e.target as HTMLInputElement).checked;
      });
    }

    if (showPing) {
      showPing.addEventListener('change', (e) => {
        this.currentSettings.showPing = (e.target as HTMLInputElement).checked;
      });
    }

    // UI controls
    const uiScale = document.getElementById('uiScale') as HTMLInputElement;
    const showHUD = document.getElementById('showHUD') as HTMLInputElement;
    const showMinimap = document.getElementById('showMinimap') as HTMLInputElement;
    const showDamageNumbers = document.getElementById('showDamageNumbers') as HTMLInputElement;
    const showKillFeed = document.getElementById('showKillFeed') as HTMLInputElement;
    const language = document.getElementById('language') as HTMLSelectElement;

    if (uiScale) {
      uiScale.addEventListener('input', (e) => {
        this.currentSettings.uiScale = parseFloat((e.target as HTMLInputElement).value);
        this.updateUIScaleDisplay();
      });
    }

    if (showHUD) {
      showHUD.addEventListener('change', (e) => {
        this.currentSettings.showHUD = (e.target as HTMLInputElement).checked;
      });
    }

    if (showMinimap) {
      showMinimap.addEventListener('change', (e) => {
        this.currentSettings.showMinimap = (e.target as HTMLInputElement).checked;
      });
    }

    if (showDamageNumbers) {
      showDamageNumbers.addEventListener('change', (e) => {
        this.currentSettings.showDamageNumbers = (e.target as HTMLInputElement).checked;
      });
    }

    if (showKillFeed) {
      showKillFeed.addEventListener('change', (e) => {
        this.currentSettings.showKillFeed = (e.target as HTMLInputElement).checked;
      });
    }

    if (language) {
      language.addEventListener('change', (e) => {
        this.currentSettings.language = (e.target as HTMLSelectElement).value;
      });
    }

    // Advanced controls
    const debugMode = document.getElementById('debugMode') as HTMLInputElement;
    const developerConsole = document.getElementById('developerConsole') as HTMLInputElement;
    const performanceMode = document.getElementById('performanceMode') as HTMLSelectElement;

    if (debugMode) {
      debugMode.addEventListener('change', (e) => {
        this.currentSettings.debugMode = (e.target as HTMLInputElement).checked;
      });
    }

    if (developerConsole) {
      developerConsole.addEventListener('change', (e) => {
        this.currentSettings.developerConsole = (e.target as HTMLInputElement).checked;
      });
    }

    if (performanceMode) {
      performanceMode.addEventListener('change', (e) => {
        this.currentSettings.performanceMode = (e.target as HTMLSelectElement).value as any;
      });
    }

    // Key binding controls
    this.setupKeyBindingControls();
  }

  private setupKeyBindingControls(): void {
    const keybindingKeys = document.querySelectorAll('.keybinding-key');
    keybindingKeys.forEach(keyBtn => {
      keyBtn.addEventListener('click', () => {
        this.startKeyBinding(keyBtn as HTMLElement);
      });
    });
  }

  private startKeyBinding(keyBtn: HTMLElement): void {
    const action = keyBtn.getAttribute('data-action');
    if (!action) return;

    keyBtn.textContent = 'Press a key...';
    keyBtn.classList.add('recording');

    const handleKeyPress = (e: KeyboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      
      const keyCode = e.code;
      this.currentSettings.keyBindings[action] = keyCode;
      keyBtn.textContent = this.getKeyDisplayName(keyCode);
      keyBtn.classList.remove('recording');
      
      document.removeEventListener('keydown', handleKeyPress);
    };

    document.addEventListener('keydown', handleKeyPress);
  }

  private getKeyDisplayName(keyCode: string): string {
    const keyMap: Record<string, string> = {
      'KeyW': 'W',
      'KeyA': 'A',
      'KeyS': 'S',
      'KeyD': 'D',
      'KeyC': 'C',
      'KeyE': 'E',
      'KeyR': 'R',
      'KeyI': 'I',
      'KeyM': 'M',
      'Space': 'Space',
      'ShiftLeft': 'Shift',
      'ShiftRight': 'Shift',
      'ControlLeft': 'Ctrl',
      'ControlRight': 'Ctrl',
      'AltLeft': 'Alt',
      'AltRight': 'Alt',
      'Escape': 'Esc',
      'Enter': 'Enter',
      'Tab': 'Tab',
      'Backspace': 'Backspace',
      'Delete': 'Delete',
      'ArrowUp': '↑',
      'ArrowDown': '↓',
      'ArrowLeft': '←',
      'ArrowRight': '→'
    };

    return keyMap[keyCode] || keyCode.replace('Key', '');
  }

  private switchTab(tabName: string): void {
    // Update tab buttons
    const tabs = document.querySelectorAll('.settings-tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    const activeTab = document.querySelector(`[data-tab="${tabName}"]`);
    if (activeTab) activeTab.classList.add('active');

    // Update panels
    const panels = document.querySelectorAll('.settings-panel');
    panels.forEach(panel => panel.classList.remove('active'));
    const activePanel = document.getElementById(`${tabName}-panel`);
    if (activePanel) activePanel.classList.add('active');
  }

  private updateVolumeDisplay(): void {
    const masterVolume = document.getElementById('masterVolume') as HTMLInputElement;
    const musicVolume = document.getElementById('musicVolume') as HTMLInputElement;
    const sfxVolume = document.getElementById('sfxVolume') as HTMLInputElement;
    const voiceVolume = document.getElementById('voiceVolume') as HTMLInputElement;

    if (masterVolume) {
      const value = masterVolume.nextElementSibling as HTMLElement;
      if (value) value.textContent = `${Math.round(parseFloat(masterVolume.value) * 100)}%`;
    }

    if (musicVolume) {
      const value = musicVolume.nextElementSibling as HTMLElement;
      if (value) value.textContent = `${Math.round(parseFloat(musicVolume.value) * 100)}%`;
    }

    if (sfxVolume) {
      const value = sfxVolume.nextElementSibling as HTMLElement;
      if (value) value.textContent = `${Math.round(parseFloat(sfxVolume.value) * 100)}%`;
    }

    if (voiceVolume) {
      const value = voiceVolume.nextElementSibling as HTMLElement;
      if (value) value.textContent = `${Math.round(parseFloat(voiceVolume.value) * 100)}%`;
    }
  }

  private updateRenderDistanceDisplay(): void {
    const renderDistance = document.getElementById('renderDistance') as HTMLInputElement;
    if (renderDistance) {
      const value = renderDistance.nextElementSibling as HTMLElement;
      if (value) value.textContent = `${renderDistance.value}m`;
    }
  }

  private updateMouseSensitivityDisplay(): void {
    const mouseSensitivity = document.getElementById('mouseSensitivity') as HTMLInputElement;
    if (mouseSensitivity) {
      const value = mouseSensitivity.nextElementSibling as HTMLElement;
      if (value) value.textContent = `${mouseSensitivity.value}x`;
    }
  }

  private updateFOVDisplay(): void {
    const fov = document.getElementById('fov') as HTMLInputElement;
    if (fov) {
      const value = fov.nextElementSibling as HTMLElement;
      if (value) value.textContent = `${fov.value}°`;
    }
  }

  private updateUIScaleDisplay(): void {
    const uiScale = document.getElementById('uiScale') as HTMLInputElement;
    if (uiScale) {
      const value = uiScale.nextElementSibling as HTMLElement;
      if (value) value.textContent = `${uiScale.value}x`;
    }
  }

  private resetToDefaults(): void {
    if (confirm('Are you sure you want to reset all settings to defaults?')) {
      this.currentSettings = { ...this.defaultSettings };
      this.updateAllDisplays();
      this.saveSettings();
    }
  }

  private updateAllDisplays(): void {
    // Update all form elements with pending settings
    Object.entries(this.pendingSettings).forEach(([key, value]) => {
      const element = document.getElementById(key) as HTMLInputElement | HTMLSelectElement;
      if (element) {
        if (element.type === 'checkbox') {
          (element as HTMLInputElement).checked = value as boolean;
        } else if (element.type === 'range') {
          (element as HTMLInputElement).value = value.toString();
        } else {
          element.value = value.toString();
        }
      }
    });

    // Update displays
    this.updateVolumeDisplay();
    this.updateRenderDistanceDisplay();
    this.updateMouseSensitivityDisplay();
    this.updateFOVDisplay();
    this.updateUIScaleDisplay();
  }

  private applySettings(settings?: GameSettings): void {
    const settingsToApply = settings || this.currentSettings;
    
    // Apply audio settings to game engine (if available)
    if (this.gameEngine?.audioSystem) {
      this.gameEngine.audioSystem.setMasterVolume(settingsToApply.masterVolume);
      this.gameEngine.audioSystem.setMusicVolume(settingsToApply.musicVolume);
      this.gameEngine.audioSystem.setSFXVolume(settingsToApply.sfxVolume);
      this.gameEngine.audioSystem.setVoiceVolume(settingsToApply.voiceVolume);
      this.gameEngine.audioSystem.setEnabled(settingsToApply.audioEnabled);
    }
    
    // Apply audio settings to start menu elements (if available)
    this.applyStartMenuAudioSettings(settingsToApply);

    // Apply graphics settings
    if (this.gameEngine?.renderSystem) {
      this.gameEngine.renderSystem.setResolution(settingsToApply.resolution);
      this.gameEngine.renderSystem.setFullscreen(settingsToApply.fullscreen);
      this.gameEngine.renderSystem.setVSync(settingsToApply.vsync);
      this.gameEngine.renderSystem.setAntiAliasing(settingsToApply.antiAliasing);
      this.gameEngine.renderSystem.setShadows(settingsToApply.shadows);
      this.gameEngine.renderSystem.setParticleEffects(settingsToApply.particleEffects);
      this.gameEngine.renderSystem.setRenderDistance(settingsToApply.renderDistance);
      this.gameEngine.renderSystem.setTextureQuality(settingsToApply.textureQuality);
    }

    // Apply gameplay settings
    if (this.gameEngine?.inputSystem) {
      this.gameEngine.inputSystem.setMouseSensitivity(settingsToApply.mouseSensitivity);
      this.gameEngine.inputSystem.setInvertMouse(settingsToApply.invertMouse);
      this.gameEngine.inputSystem.setKeyBindings(settingsToApply.keyBindings);
    }

    if (this.gameEngine?.camera) {
      this.gameEngine.camera.setFOV(settingsToApply.fov);
    }

    // Apply UI settings
    document.documentElement.style.setProperty('--ui-scale', settingsToApply.uiScale.toString());
    
    // Show/hide UI elements
    const hud = document.getElementById('hud');
    if (hud) hud.style.display = settingsToApply.showHUD ? 'flex' : 'none';

    // Save settings
    this.saveSettings();
    
    this.emit('settingsApplied', settingsToApply);
  }

  private markAsUnsaved(): void {
    this.hasUnsavedChanges = true;
    this.updateApplyButton();
  }

  private updateApplyButton(): void {
    const applyBtn = document.getElementById('applySettings');
    if (applyBtn) {
      applyBtn.style.opacity = this.hasUnsavedChanges ? '1' : '0.5';
      applyBtn.style.pointerEvents = this.hasUnsavedChanges ? 'auto' : 'none';
    }
  }

  private applyStartMenuAudioSettings(settings: GameSettings): void {
    // Apply to start menu audio elements
    const bgMusic = document.getElementById('bg-music') as HTMLAudioElement;
    const clickSound = document.getElementById('click-sound') as HTMLAudioElement;
    const hoverSound = document.getElementById('hover-sound') as HTMLAudioElement;
    const explosionSound = document.getElementById('explosion-sound') as HTMLAudioElement;
    
    if (bgMusic) {
      const newVolume = settings.musicVolume * settings.masterVolume;
      console.log('Applying audio settings:', {
        audioEnabled: settings.audioEnabled,
        musicVolume: settings.musicVolume,
        masterVolume: settings.masterVolume,
        newVolume: newVolume,
        currentlyPaused: bgMusic.paused
      });
      
      bgMusic.volume = newVolume;
      if (!settings.audioEnabled) {
        console.log('Audio disabled, pausing music');
        bgMusic.pause();
      } else if (bgMusic.paused) {
        console.log('Audio enabled and music paused, starting playback');
        bgMusic.play().catch(err => console.log('Error playing music:', err));
      } else {
        console.log('Audio enabled and music already playing');
      }
    }
    
    if (clickSound) {
      clickSound.volume = settings.sfxVolume * settings.masterVolume;
    }
    
    if (hoverSound) {
      hoverSound.volume = settings.sfxVolume * settings.masterVolume;
    }
    
    if (explosionSound) {
      explosionSound.volume = settings.sfxVolume * settings.masterVolume;
    }
    
    // Update the sound toggle display
    const soundToggle = document.getElementById('sound-toggle');
    if (soundToggle) {
      const soundIcon = soundToggle.querySelector('.sound-icon');
      const soundText = soundToggle.querySelector('span:last-child');
      
      if (soundIcon) {
        soundIcon.textContent = settings.audioEnabled ? '🔊' : '🔇';
      }
      
      if (soundText) {
        soundText.textContent = `SOUND: ${settings.audioEnabled ? 'ON' : 'OFF'}`;
      }
    }
  }

  show(): void {
    if (!this.isInitialized) {
      this.initialize();
    }

    // Reset pending settings to current settings
    this.pendingSettings = { ...this.currentSettings };
    this.hasUnsavedChanges = false;
    this.updateAllDisplays();
    this.updateApplyButton();

    // Don't apply settings when opening - just show the menu
    // Settings will only be applied when user clicks Apply

    const settingsMenu = document.getElementById('settingsMenu');
    if (settingsMenu) {
      settingsMenu.classList.add('visible');
    }
  }

  hide(): void {
    if (this.hasUnsavedChanges) {
      const confirmed = confirm('You have unsaved changes. Are you sure you want to close without applying?');
      if (!confirmed) {
        return;
      }
    }
    
    const settingsMenu = document.getElementById('settingsMenu');
    if (settingsMenu) {
      settingsMenu.classList.remove('visible');
    }
  }

  applyPendingSettings(): void {
    this.currentSettings = { ...this.pendingSettings };
    this.hasUnsavedChanges = false;
    this.updateApplyButton();
    this.applySettings(this.currentSettings);
    this.saveSettings();
    console.log('Settings applied and saved');
  }

  cancelSettings(): void {
    this.pendingSettings = { ...this.currentSettings };
    this.hasUnsavedChanges = false;
    this.updateAllDisplays();
    this.updateApplyButton();
    console.log('Settings cancelled, reverted to current settings');
  }

  getSettings(): GameSettings {
    return { ...this.currentSettings };
  }

  setSettings(settings: Partial<GameSettings>): void {
    this.currentSettings = { ...this.currentSettings, ...settings };
    this.updateAllDisplays();
    this.applySettings();
  }

  destroy(): void {
    const settingsMenu = document.getElementById('settingsMenu');
    if (settingsMenu) {
      settingsMenu.remove();
    }
    
    this.isInitialized = false;
    console.log('SettingsSystem destroyed');
  }
}
