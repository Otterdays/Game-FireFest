import { System } from '../System';
import { PlayerName } from '../../components/player/PlayerName';
import * as THREE from 'three';

export interface NameBubbleSystemConfig {
  defaultName: string;
  fontSize: number;
  fontColor: string;
  backgroundColor: string;
  backgroundOpacity: number;
  padding: number;
  maxDistance: number;
  fadeDistance: number;
}

export class NameBubbleSystem extends System {
  private config: NameBubbleSystemConfig;
  private nameBubbles = new Map<string, PlayerName>();
  private scene: THREE.Scene | null = null;
  private camera: THREE.Camera | null = null;

  constructor(config: Partial<NameBubbleSystemConfig> = {}) {
    super();
    
    this.config = {
      defaultName: 'Bean',
      fontSize: 24,
      fontColor: '#ffffff',
      backgroundColor: '#000000',
      backgroundOpacity: 0.7,
      padding: 8,
      maxDistance: 100,
      fadeDistance: 80,
      ...config
    };
  }

  async initialize(): Promise<void> {
    console.log('Name bubble system initialized');
    return Promise.resolve();
  }

  setScene(scene: THREE.Scene): void {
    this.scene = scene;
  }

  setCamera(camera: THREE.Camera): void {
    this.camera = camera;
    
    // Update camera reference for all existing name bubbles
    this.nameBubbles.forEach(nameBubble => {
      nameBubble.setCamera(camera);
    });
  }

  addPlayerName(entity: any, name?: string): PlayerName {
    const playerName = name || this.config.defaultName;
    
    const nameBubble = new PlayerName(entity, {
      name: playerName,
      fontSize: this.config.fontSize,
      fontColor: this.config.fontColor,
      backgroundColor: this.config.backgroundColor,
      backgroundOpacity: this.config.backgroundOpacity,
      padding: this.config.padding,
      maxDistance: this.config.maxDistance,
      fadeDistance: this.config.fadeDistance
    });

    // Set camera reference
    if (this.camera) {
      nameBubble.setCamera(this.camera);
    }

    // Add to scene
    if (this.scene) {
      this.scene.add(nameBubble.getSprite());
      console.log(`Name bubble sprite added to scene for ${playerName}`);
    } else {
      console.error('No scene available for name bubble');
    }

    // Store reference
    this.nameBubbles.set(entity.id, nameBubble);

    // Ensure texture is drawn (constructor alone leaves blank canvas)
    void nameBubble.initialize();

    console.log(`Added name bubble for player: ${playerName} (${entity.id})`);
    return nameBubble;
  }

  removePlayerName(entityId: string): void {
    const nameBubble = this.nameBubbles.get(entityId);
    if (nameBubble) {
      // Remove from scene
      if (this.scene) {
        this.scene.remove(nameBubble.getSprite());
      }
      
      // Destroy component
      nameBubble.destroy();
      
      // Remove from map
      this.nameBubbles.delete(entityId);
      
      console.log(`Removed name bubble for player: ${entityId}`);
    }
  }

  updatePlayerName(entityId: string, newName: string): void {
    const nameBubble = this.nameBubbles.get(entityId);
    if (nameBubble) {
      nameBubble.setName(newName);
      console.log(`Updated name bubble for player ${entityId}: ${newName}`);
    }
  }

  getPlayerName(entityId: string): PlayerName | undefined {
    return this.nameBubbles.get(entityId);
  }

  getAllPlayerNames(): Map<string, PlayerName> {
    return new Map(this.nameBubbles);
  }

  setPlayerNameVisible(entityId: string, visible: boolean): void {
    const nameBubble = this.nameBubbles.get(entityId);
    if (nameBubble) {
      nameBubble.setVisible(visible);
    }
  }

  updateConfig(config: Partial<NameBubbleSystemConfig>): void {
    this.config = { ...this.config, ...config };
    
    // Update all existing name bubbles with new config
    this.nameBubbles.forEach(nameBubble => {
      nameBubble.updateConfig({
        fontSize: this.config.fontSize,
        fontColor: this.config.fontColor,
        backgroundColor: this.config.backgroundColor,
        backgroundOpacity: this.config.backgroundOpacity,
        padding: this.config.padding,
        maxDistance: this.config.maxDistance,
        fadeDistance: this.config.fadeDistance
      });
    });
  }

  update(deltaTime: number): void {
    // Update all name bubbles
    this.nameBubbles.forEach(nameBubble => {
      nameBubble.update(deltaTime);
    });
  }

  destroy(): void {
    // Destroy all name bubbles
    this.nameBubbles.forEach(nameBubble => {
      if (this.scene) {
        this.scene.remove(nameBubble.getSprite());
      }
      nameBubble.destroy();
    });
    
    this.nameBubbles.clear();
    console.log('Name bubble system destroyed');
  }

  serialize(): any {
    const serializedBubbles: any = {};
    this.nameBubbles.forEach((nameBubble, entityId) => {
      serializedBubbles[entityId] = nameBubble.serialize();
    });

    return {
      config: this.config,
      nameBubbles: serializedBubbles
    };
  }

  deserialize(data: any): void {
    this.config = { ...this.config, ...data.config };
    
    // Clear existing name bubbles
    this.destroy();
    
    // Recreate name bubbles from serialized data
    Object.entries(data.nameBubbles).forEach(([entityId, bubbleData]: [string, any]) => {
      // Note: This would require the entity to exist, which might not be the case
      // In a real implementation, you'd need to handle entity recreation
      console.log(`Would recreate name bubble for ${entityId}:`, bubbleData);
    });
  }
}
