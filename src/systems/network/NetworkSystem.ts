import { io, Socket } from 'socket.io-client';

export interface NetworkConfig {
  serverUrl: string;
  reconnectAttempts: number;
  reconnectDelay: number;
  timeout: number;
  autoConnect: boolean;
}

export interface NetworkMessage {
  type: string;
  data: any;
  timestamp: number;
  playerId?: string;
}

export class NetworkSystem {
  private config: NetworkConfig;
  private socket: Socket | null = null;
  private connected: boolean = false;
  private latency: number = 0;
  private lastPingTime: number = 0;
  
  constructor(config?: Partial<NetworkConfig>) {
    this.config = {
      serverUrl: 'ws://localhost:3000',
      reconnectAttempts: 5,
      reconnectDelay: 1000,
      timeout: 5000,
      autoConnect: true,
      ...config
    };
  }
  
  async initialize(): Promise<void> {
    if (this.config.autoConnect) {
      await this.connect();
    }
    console.log('Network system initialized');
  }
  
  async connect(): Promise<void> {
    return new Promise((resolve) => {
      try {
        this.socket = io(this.config.serverUrl, {
          reconnection: true,
          reconnectionAttempts: this.config.reconnectAttempts,
          reconnectionDelay: this.config.reconnectDelay,
          timeout: 2000 // Shorter timeout
        });
        
        this.socket.on('connect', () => {
          this.connected = true;
          console.log('Connected to server');
          resolve();
        });
        
        this.socket.on('disconnect', () => {
          this.connected = false;
          console.log('Disconnected from server');
        });
        
        this.socket.on('connect_error', (error) => {
          console.warn('Server not available, running in offline mode:', error.message);
          this.connected = false;
          this.socket = null;
          resolve(); // Don't reject, continue in offline mode
        });
        
        this.socket.on('pong', () => {
          this.latency = Date.now() - this.lastPingTime;
        });
        
        // Set up message handlers
        this.setupMessageHandlers();
        
        // Timeout after 2 seconds if no connection
        setTimeout(() => {
          if (!this.connected) {
            console.warn('Connection timeout, running in offline mode');
            this.connected = false;
            if (this.socket) {
              this.socket.disconnect();
              this.socket = null;
            }
            resolve();
          }
        }, 2000);
        
      } catch (error) {
        console.warn('Network connection failed, running in offline mode:', error);
        this.connected = false;
        resolve();
      }
    });
  }
  
  private setupMessageHandlers(): void {
    if (!this.socket) return;
    
    this.socket.on('game:state', (data) => {
      // Handle game state updates
      this.handleGameState(data);
    });
    
    this.socket.on('player:joined', (data) => {
      // Handle player joined
      this.handlePlayerJoined(data);
    });
    
    this.socket.on('player:left', (data) => {
      // Handle player left
      this.handlePlayerLeft(data);
    });
    
    this.socket.on('chat:message', (data) => {
      // Handle chat message
      this.handleChatMessage(data);
    });
  }
  
  private handleGameState(data: any): void {
    // Emit game state update event
    this.emit('game:stateUpdate', data);
  }
  
  private handlePlayerJoined(data: any): void {
    // Emit player joined event
    this.emit('player:joined', data);
  }
  
  private handlePlayerLeft(data: any): void {
    // Emit player left event
    this.emit('player:left', data);
  }
  
  private handleChatMessage(data: any): void {
    // Emit chat message event
    this.emit('chat:message', data);
  }
  
  send(message: NetworkMessage): void {
    if (this.socket && this.connected) {
      this.socket.emit(message.type, message.data);
    }
  }
  
  sendPlayerMovement(position: [number, number, number], rotation: [number, number, number]): void {
    this.send({
      type: 'player:move',
      data: { position, rotation },
      timestamp: Date.now()
    });
  }
  
  sendPlayerShoot(weapon: string, target: [number, number, number]): void {
    this.send({
      type: 'player:shoot',
      data: { weapon, target },
      timestamp: Date.now()
    });
  }
  
  sendChatMessage(message: string): void {
    this.send({
      type: 'chat:message',
      data: { message },
      timestamp: Date.now()
    });
  }
  
  ping(): void {
    if (this.socket && this.connected) {
      this.lastPingTime = Date.now();
      this.socket.emit('ping');
    }
  }
  
  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.connected = false;
    }
  }
  
  on(event: string, callback: (...args: any[]) => void): void {
    if (this.socket) {
      this.socket.on(event, callback);
    }
  }
  
  off(event: string, callback?: (...args: any[]) => void): void {
    if (this.socket) {
      if (callback) {
        this.socket.off(event, callback);
      } else {
        this.socket.off(event);
      }
    }
  }
  
  emit(event: string, data?: any): void {
    if (this.socket) {
      this.socket.emit(event, data);
    }
  }
  
  update(_deltaTime: number): void {
    // Send periodic ping
    if (Date.now() - this.lastPingTime > 5000) {
      this.ping();
    }
  }
  
  isConnected(): boolean {
    return this.connected;
  }
  
  getLatency(): number {
    return this.latency;
  }
  
  getSocket(): Socket | null {
    return this.socket;
  }
  
  destroy(): void {
    this.disconnect();
    console.log('Network system destroyed');
  }
}
