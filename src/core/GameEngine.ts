import * as THREE from 'three';
import { nanoid } from 'nanoid';
import { Entity } from './Entity';
import { EventSystem } from './EventSystem';
import { RenderSystem } from '../systems/rendering/RenderSystem';
import { THE_PHS_X_ENGN } from '../systems/physics/PhysicsSystem'; // THE_PHS-X_ENGN
import { InputSystem } from '../systems/input/InputSystem';
import { AudioSystem } from '../systems/audio/AudioSystem';
import { NetworkSystem } from '../systems/network/NetworkSystem';
import { NameBubbleSystem } from '../systems/ui/NameBubbleSystem';
import { PauseMenuSystem } from '../systems/ui/PauseMenuSystem';
import { Player } from '../entities/Player';
import { AIBot } from '../entities/AIBot';

export interface GameConfig {
  canvas: HTMLCanvasElement;
  width: number;
  height: number;
  debug: boolean;
  maxFPS: number;
}

export class THE_BRAIN_ENGN {
  // @ts-ignore - Intentionally unused for future use
  private _config: GameConfig; // Prefix with underscore to indicate intentionally unused
  private isRunning: boolean = false;
  private lastTime: number = 0;
  private targetFrameTime: number = 0;
  
  // Core systems
  private renderSystem: RenderSystem;
  private physicsSystem: THE_PHS_X_ENGN; // THE_PHS-X_ENGN
  private inputSystem: InputSystem;
  private audioSystem: AudioSystem;
  private networkSystem: NetworkSystem;
  private nameBubbleSystem: NameBubbleSystem;
  private pauseMenuSystem: PauseMenuSystem;
  private eventSystem: EventSystem;
  
  // Game state
  private entities: Map<string, Entity> = new Map();
  private gameState: 'loading' | 'running' | 'paused' | 'stopped' = 'loading';
  
  constructor(config: GameConfig) {
    this._config = config;
    this.targetFrameTime = 1000 / config.maxFPS;
    
    // Initialize systems
    this.eventSystem = new EventSystem();
    this.renderSystem = new RenderSystem(config.canvas, config.width, config.height);
    this.physicsSystem = new THE_PHS_X_ENGN(); // THE_PHS-X_ENGN
    this.inputSystem = new InputSystem();
    this.audioSystem = new AudioSystem();
    this.networkSystem = new NetworkSystem();
    this.nameBubbleSystem = new NameBubbleSystem();
    this.pauseMenuSystem = new PauseMenuSystem({ 
      container: document.body,
      gameEngine: this 
    });
  }
  
  async initialize(): Promise<void> {
    try {
      // Initialize core systems (required)
      console.log('Initializing render system...');
      await this.renderSystem.initialize();
      console.log('Render system initialized');
      
      console.log('Initializing physics system...');
      await this.physicsSystem.initialize(); // THE_PHS-X_ENGN
      console.log('Physics system initialized');
      
      console.log('Initializing input system...');
      await this.inputSystem.initialize();
      this.inputSystem.setCanvas(this._config.canvas); // Set canvas for pointer lock
      console.log('Input system initialized');
      
      console.log('Initializing audio system...');
      try {
        await this.audioSystem.initialize();
        console.log('Audio system initialized');
      } catch (audioError) {
        console.warn('Audio system failed to initialize, continuing without audio:', audioError);
      }
      
      // Initialize network system (optional - won't fail if server unavailable)
      try {
        console.log('Initializing network system...');
        await this.networkSystem.initialize();
        console.log('Network system initialized');
      } catch (networkError) {
        console.warn('Network system failed to initialize, continuing in offline mode:', networkError);
      }
      
      // Initialize name bubble system
      console.log('Initializing name bubble system...');
      await this.nameBubbleSystem.initialize();
      this.nameBubbleSystem.setScene(this.renderSystem.getScene());
      this.nameBubbleSystem.setCamera(this.renderSystem.getCamera());
      console.log('Name bubble system initialized');

      console.log('Initializing pause menu system...');
      await this.pauseMenuSystem.initialize();
      console.log('Pause menu system initialized');
      
      // Set up event listeners
      console.log('Setting up event listeners...');
      this.setupEventListeners();
      console.log('Event listeners set up');
      
      // Create initial game objects
      console.log('Creating initial scene...');
      await this.createInitialScene();
      console.log('Initial scene created');
      
      this.gameState = 'running';
      console.log('-THE_BRAIN_ENGN- initialized successfully');
    } catch (error) {
      console.error('Failed to initialize game engine:', error);
      throw error;
    }
  }
  
  private setupEventListeners(): void {
    // Window resize
    window.addEventListener('resize', () => this.handleResize());
    
    // Visibility change
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pause();
      } else {
        this.resume();
      }
    });
    
    // Game events
    this.eventSystem.on('entity:destroy', (entityId: string) => {
      this.destroyEntity(entityId);
    });
  }
  
  private async createInitialScene(): Promise<void> {
    // Visual ground only — physics ground already created in THE_PHS_X_ENGN.initialize()
    // [TRACE: debug_20260723_ai_bot_disappear.md] do NOT add a second physics plane
    const groundGeometry = new THREE.PlaneGeometry(100, 100);
    const groundMaterial = new THREE.MeshLambertMaterial({ color: 0x90EE90 });
    const groundMesh = new THREE.Mesh(groundGeometry, groundMaterial);
    groundMesh.rotation.x = -Math.PI / 2;
    groundMesh.position.y = -1;
    groundMesh.receiveShadow = true;
    this.renderSystem.addObject(groundMesh);
    
    console.log('Visual ground created (physics ground owned by THE_PHS_X_ENGN)');
    
    // Create some basic lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(50, 50, 50);
    directionalLight.castShadow = true;
    
    this.renderSystem.addLight(ambientLight);
    this.renderSystem.addLight(directionalLight);
    
    // Create player entity
    const player = new Player('player');
    this.entities.set('player', player);
    
    // Initialize player
    await player.initialize();
    
    // Add player mesh to render system
    this.renderSystem.addObject(player.getMesh());
    
    // Add player physics body to physics system
    const playerBody = player.getRigidBody().getBody();
    this.physicsSystem.addBody(playerBody, 'player');
    
    console.log('Player physics body added at:', playerBody.position);
    
    // Set input system on player controller
    player.getPlayerController().setInputSystem(this.inputSystem);
    
    // Connect player mouse look to camera controller
    player.on('player:look', (data: { deltaX: number, deltaY: number }) => {
      this.renderSystem.getCameraController().handleMouseLook(data.deltaX, data.deltaY);
    });
    
    // Add name bubble for player
    this.nameBubbleSystem.addPlayerName(player, 'Bean');
    
    // Spawn AI bots (same upright physics contract as player)
    await this.spawnAIBots(player);
    
    // Set player as camera target after a brief delay to ensure everything is initialized
    setTimeout(() => {
      console.log('Setting player mesh as camera target:', player.getMesh());
      this.renderSystem.setCameraTarget(player.getMesh());
    }, 100);

    console.log('Player entity created and initialized');
  }

  private async spawnAIBots(player: Player): Promise<void> {
    const botDefs = [
      { id: 'bot-alpha', name: 'Bot Alpha', color: 0xff6b35, position: new THREE.Vector3(8, 2, 6) },
      { id: 'bot-bravo', name: 'Bot Bravo', color: 0xe74c3c, position: new THREE.Vector3(-7, 2, 8) },
      { id: 'bot-charlie', name: 'Bot Charlie', color: 0xf1c40f, position: new THREE.Vector3(6, 2, -9) }
    ];

    for (const def of botDefs) {
      const bot = new AIBot(def.id, {
        name: def.name,
        color: def.color,
        position: def.position
      });

      this.entities.set(def.id, bot);
      await bot.initialize();

      this.renderSystem.addObject(bot.getMesh());
      this.physicsSystem.addBody(bot.getRigidBody().getBody(), def.id);
      bot.setChaseTarget(player);
      this.nameBubbleSystem.addPlayerName(bot, def.name);

      console.log(`Spawned AI bot ${def.name} at`, def.position);
    }
  }
  
  createEntity(id?: string): Entity {
    const entityId = id || nanoid();
    const entity = new Entity(entityId);
    this.entities.set(entityId, entity);
    
    this.eventSystem.emit('entity:created', entity);
    return entity;
  }
  
  getEntity(id: string): Entity | undefined {
    return this.entities.get(id);
  }
  
  destroyEntity(id: string): void {
    const entity = this.entities.get(id);
    if (entity) {
      entity.destroy();
      this.entities.delete(id);
      this.eventSystem.emit('entity:destroyed', entity);
    }
  }
  
  start(): void {
    if (this.isRunning) return;
    
    this.isRunning = true;
    this.lastTime = performance.now();
    this.gameLoop();
  }
  
  pause(): void {
    this.gameState = 'paused';
  }
  
  resume(): void {
    this.gameState = 'running';
  }
  
  stop(): void {
    this.isRunning = false;
    this.gameState = 'stopped';
  }
  
  private gameLoop(): void {
    if (!this.isRunning) return;
    
    const currentTime = performance.now();
    const deltaTime = currentTime - this.lastTime;
    
    if (deltaTime >= this.targetFrameTime) {
      this.update(deltaTime);
      this.render();
      this.lastTime = currentTime;
    }
    
    requestAnimationFrame(() => this.gameLoop());
  }
  
  private update(deltaTime: number): void {
    if (this.gameState !== 'running') return;
    
    // Update systems
    this.inputSystem.update(deltaTime);
    this.physicsSystem.update(deltaTime); // THE_PHS-X_ENGN
    this.renderSystem.update(deltaTime); // Update camera controller
    
    // Debug player position occasionally
    const playerEntity = this.entities.get('player');
    if (playerEntity instanceof Player && Math.random() < 0.01) {
      const mesh = playerEntity.getMesh();
      console.log(
        `Player transform: ${playerEntity.transform.position.x.toFixed(2)}, ${playerEntity.transform.position.y.toFixed(2)}, ${playerEntity.transform.position.z.toFixed(2)}`
      );
      console.log(
        `Player mesh: ${mesh.position.x.toFixed(2)}, ${mesh.position.y.toFixed(2)}, ${mesh.position.z.toFixed(2)}`
      );
    }
    
    this.audioSystem.update(deltaTime);
    this.networkSystem.update(deltaTime);
    this.nameBubbleSystem.update(deltaTime);
    
    // Update entities
    for (const entity of this.entities.values()) {
      entity.update(deltaTime);
    }
    
    // Emit update event
    this.eventSystem.emit('game:update', { deltaTime });
  }
  
  private render(): void {
    this.renderSystem.render();
  }
  
  private handleResize(): void {
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    this.renderSystem.resize(width, height);
  }
  
  destroy(): void {
    this.stop();
    
    // Destroy all entities
    for (const entity of this.entities.values()) {
      entity.destroy();
    }
    this.entities.clear();
    
    // Destroy systems
    this.renderSystem.destroy();
    this.physicsSystem.destroy(); // THE_PHS-X_ENGN
    this.inputSystem.destroy();
    this.audioSystem.destroy();
    this.networkSystem.destroy();
    this.nameBubbleSystem.destroy();
    
    console.log('-THE_BRAIN_ENGN- destroyed');
  }
  
  // Getters
  get isGameRunning(): boolean {
    return this.isRunning;
  }
  
  get currentGameState(): string {
    return this.gameState;
  }
  
  get entityCount(): number {
    return this.entities.size;
  }
  
  get events(): EventSystem {
    return this.eventSystem;
  }
  
  get renderer(): RenderSystem {
    return this.renderSystem;
  }
  
  get physics(): THE_PHS_X_ENGN { // THE_PHS-X_ENGN
    return this.physicsSystem;
  }
  
  get input(): InputSystem {
    return this.inputSystem;
  }
  
  get audio(): AudioSystem {
    return this.audioSystem;
  }
  
  get network(): NetworkSystem {
    return this.networkSystem;
  }
  
  get nameBubbles(): NameBubbleSystem {
    return this.nameBubbleSystem;
  }
  
  get pauseMenu(): PauseMenuSystem {
    return this.pauseMenuSystem;
  }
}
