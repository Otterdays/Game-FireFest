import { defineConfig } from 'vite';
import { resolve } from 'path';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  // Base configuration
  base: './',
  
  // Build configuration
  build: {
    target: 'es2022',
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: true,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      input: {
        main: resolve(fileURLToPath(new URL('..', import.meta.url)), 'index.html'),
      },
      output: {
        manualChunks: {
          // Core Three.js libraries
          'three-core': ['three'],
          'three-extras': ['three-stdlib', 'postprocessing'],
          
          // Physics and networking
          'physics': ['cannon-es'],
          'networking': ['socket.io-client', 'webrtc', 'peerjs'],
          
          // State management and utilities
          'state': ['zustand', 'immer'],
          'utils': ['lodash-es', 'nanoid', 'rxjs'],
          
          // Audio and animation
          'audio': ['tone', 'howler'],
          'animation': ['gsap'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
  
  // Development server
  server: {
    port: 3000,
    host: true,
    open: true,
    cors: true,
    hmr: {
      overlay: true,
    },
  },
  
  // Preview server
  preview: {
    port: 4173,
    host: true,
    open: true,
  },
  
  // Path resolution (config/ → project root via ..)
  resolve: {
    alias: {
      '@': resolve(fileURLToPath(new URL('../src', import.meta.url))),
      '@core': resolve(fileURLToPath(new URL('../src/core', import.meta.url))),
      '@components': resolve(fileURLToPath(new URL('../src/components', import.meta.url))),
      '@systems': resolve(fileURLToPath(new URL('../src/systems', import.meta.url))),
      '@entities': resolve(fileURLToPath(new URL('../src/entities', import.meta.url))),
      '@networking': resolve(fileURLToPath(new URL('../src/networking', import.meta.url))),
      '@ui': resolve(fileURLToPath(new URL('../src/ui', import.meta.url))),
      '@assets': resolve(fileURLToPath(new URL('../src/assets', import.meta.url))),
      '@utils': resolve(fileURLToPath(new URL('../src/utils', import.meta.url))),
      '@types': resolve(fileURLToPath(new URL('../src/types', import.meta.url))),
    },
  },
  
  // CSS configuration
  css: {
    postcss: './config/postcss.config.js',
  },
  
  // Environment variables
  define: {
    __DEV__: JSON.stringify(process.env['NODE_ENV'] === 'development'),
    __VERSION__: JSON.stringify(process.env['npm_package_version']),
  },
  
  // Optimize dependencies
  optimizeDeps: {
    include: [
      'three',
      'three-stdlib',
      'postprocessing',
      'cannon-es',
      'socket.io-client',
      'zustand',
      'lodash-es',
      'rxjs',
      'gsap',
    ],
    exclude: ['@types/three'],
  },
  
  // Worker configuration
  worker: {
    format: 'es',
  },
  
  // Asset handling
  assetsInclude: [
    '**/*.gltf',
    '**/*.glb',
    '**/*.fbx',
    '**/*.obj',
    '**/*.mtl',
    '**/*.dae',
    '**/*.ktx2',
    '**/*.basis',
    '**/*.draco',
  ],
});
