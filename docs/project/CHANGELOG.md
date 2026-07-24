# Changelog

All notable changes to Fire-Fest will be documented in this file.

## [0.76.1] - 2026-07-24

### Added
- **`launch.bat`**: Windows one-click install + `npm run dev`

### Fixed
- **Vite scripts**: `dev` / `build` / `preview` now pass `--config config/vite.config.ts`
- **Vite aliases**: `@*` paths resolve to project `src/` from `config/` (was incorrectly `config/src`)
- **Tailwind content**: Globs point at root HTML + `src/` so PostCSS no longer sees empty content

### Changed
- Package version remains `0.76.0` gameplay baseline; docs track tooling as **0.76.1**
- Project audit logged in `docs/project/scratchpad.md` (deps, tests, npm audit, physics contract)

## [0.76.0] - 2026-07-23

### Fixed
- **AI / character disappearance**: Characters no longer tip over or sink out of view while their physics body still exists
- **`fixedRotation`**: Player and AI bot rigid bodies stay upright (root cause of “vanished but still on map”)
- **Mesh ↔ physics sync**: RigidBody syncs body→transform and pushes mesh same tick; valid Euler→quaternion init
- **Duplicate ground**: Removed second physics plane from GameEngine (single ground owned by `THE_PHS_X_ENGN`)
- **Floor failsafe**: Bodies below `minY` recover to spawn height instead of tunneling forever
- **Typecheck**: Restored root `tsconfig.json` so `tsc` actually typechecks `src/`

### Added
- **AI bots**: `AIBot` entity + `AIBehavior` (wander/chase) — 3 bots spawn in the initial scene
- **AGENTS.md**: Agent workflow + physics contract for characters/bots
- **Debug log**: `docs/project/debugs/debug_20260723_ai_bot_disappear.md`
- **Physics regression tests**: tip-over vs fixedRotation + tunnel recover

### Changed
- Package version → `0.76.0`
- Name bubbles call `initialize()` so labels render
- Jump uses proximity grounded check

## [0.75.0] - 2024-12-11

### Fixed
- **Development Server**: Fixed hosting issues after file organization
- **HTML File Location**: Moved HTML files back to root directory for Vite compatibility
- **File References**: Updated all configuration files to point to correct locations
- **Asset Serving**: Maintained static assets in public/ folder
- **Development Workflow**: Restored full development server functionality

### Changed
- **File Organization**: HTML files moved back to root, static assets kept in public/
- **vite.config.ts**: Updated input path back to root index.html
- **tailwind.config.js**: Updated content path back to root index.html
- **PauseMenuSystem.ts**: Updated navigation path back to root start-menu.html
- **Version Numbers**: Updated to v0.75 across all documentation files
- **Package Version**: Updated package.json to v0.75.0

### Technical Details
- **Vite Behavior**: Vite expects HTML entry points in root directory for development
- **Static Assets**: Can be served from public/ folder without issues
- **Development vs Production**: Different file organization requirements for each environment
- **Server Port**: Development server running on port 5173 (Vite default)

## [0.74.0] - 2024-12-11

### Added
- **Project Structure Organization**: Created logical folder structure for better organization
- **New Folders**: config/, public/, legal/, build/ folders created
- **Professional Structure**: Follows industry standards for project organization

### Changed
- **File Organization**: Moved 11 files into appropriate folders
- **Configuration Files**: Moved to `config/` folder (postcss.config.js, tailwind.config.js, tsconfig.json, vite.config.ts)
- **Public Assets**: Moved to `public/` folder (index.html, game.html, start-menu.html, firefest.png)
- **Legal Documents**: Moved to `legal/` folder (LICENSE, LICENSE-IDENTIFIER.md)
- **Build Artifacts**: Moved to `build/` folder (SBOM.txt)
- **File References**: Updated all references to new file locations
- **vite.config.ts**: Updated input path and postcss path
- **tailwind.config.js**: Updated content path
- **PauseMenuSystem.ts**: Updated navigation path
- **Version Numbers**: Updated to v0.74 across all documentation files
- **Package Version**: Updated package.json to v0.74.0

### Removed
- **Root Clutter**: Removed configuration and asset files from root directory
- **Scattered Files**: Consolidated related files into appropriate folders

### Fixed
- **File Organization**: All files now properly organized by purpose
- **Reference Paths**: All file references updated to new locations
- **Build Configuration**: Build system updated to work with new structure

## [0.73.0] - 2024-12-11

### Added
- **Documentation Consolidation**: Merged related documentation files for better organization
- **Software Bill of Materials (SBOM)**: Created comprehensive package list with versions and dates
- **File Structure Optimization**: Reduced documentation files from 12 to 9 (-25% reduction)

### Changed
- **ARCHITECTURE.md + COMPONENTS.md** → **TECHNICAL_ARCHITECTURE.md**
- **README.md + TECH_STACK.md** → **PROJECT_OVERVIEW.md**
- **three.js-dump.md + three.js-dump_2.md** → **THREE_JS_CHANGELOG.md**
- **Version Numbers**: Updated to v0.73 across all documentation files
- **Package Version**: Updated package.json to v0.73.0

### Removed
- **COMPONENTS.md**: Merged into TECHNICAL_ARCHITECTURE.md
- **TECH_STACK.md**: Merged into PROJECT_OVERVIEW.md
- **three.js-dump_2.md**: Merged into THREE_JS_CHANGELOG.md

### Fixed
- **Documentation Organization**: Related content now grouped together for easier navigation
- **File Redundancy**: Eliminated duplicate content across multiple files
- **Maintenance Overhead**: Reduced number of files to maintain and update

## [0.01.1] - 2024-12-01

### Added
- **Three.js r179 Upgrade**: Successfully updated from r160 to latest version
- **Comprehensive Knowledge Base**: Complete Three.js r161-r179 documentation
- **Name Bubble System**: Player name display with billboard rendering
- **Proper Player Entity**: Full ECS implementation with components
- **System Architecture**: Complete System base class for all game systems
- **Component Integration**: MeshRenderer, RigidBody, PlayerController properly integrated

### Changed
- **Three.js Version**: Updated from r160 to r179 (latest)
- **Player Architecture**: Converted from simple mesh to proper Player entity
- **Component System**: Enhanced with proper initialization and lifecycle management
- **Documentation**: Added comprehensive Three.js knowledge base

### Fixed
- **Entity Initialization**: Fixed missing initialize() method in Entity base class
- **Component Integration**: Proper component initialization and lifecycle management
- **Import Errors**: Resolved System import issues and duplicate method warnings
- **TypeScript Errors**: Fixed all compilation errors with Three.js r179

### Technical Details
- **Player Entity**: Now includes MeshRenderer, RigidBody, and PlayerController components
- **Name Bubble Rendering**: Canvas-based text rendering with billboard effect
- **Distance-based Visibility**: Name bubbles fade based on camera distance
- **System Base Class**: Abstract System class for all game systems
- **Knowledge Base**: 18 versions of Three.js changes documented (r161-r179)

## [0.01.0] - 2024-12-01

### Added
- **Core Game Engine (-THE_BRAIN_ENGN-)**: Complete entity-component system with game loop
- **Physics System (-THE_PHS-X_ENGN-)**: Cannon.js integration with rigid body support
- **3D Scene Rendering**: Three.js scene with lighting and ground plane
- **Player Movement**: WASD controls with mouse look and jumping mechanics
- **Weapon System**: Assault rifle with firing mechanics and ammo management
- **UI Framework**: HUD with health bar, ammo counter, and crosshair
- **Input System**: Keyboard, mouse, and gamepad support
- **Audio System**: 3D spatial audio with Howler.js integration
- **Network System**: Socket.io multiplayer foundation
- **Advanced Loading Screen**: 2.5-second minimum load time with progress tracking
- **Error Handling**: Comprehensive error handling with retry mechanism
- **Timeout Protection**: 5-second initialization timeout prevents hanging
- **Debug Logging**: Detailed step-by-step initialization logging

### Fixed
- **Audio System Timeout**: Non-blocking audio initialization with graceful degradation
- **Loading Screen Issues**: Resolved 40% loading stuck problem
- **Duplicate Member Errors**: Fixed duplicate method names in InputSystem and AudioSystem
- **CORS Issues**: Proper development server setup eliminates file:// protocol errors
- **TypeScript Errors**: Resolved compilation issues and missing type definitions

### Changed
- **Engine Naming**: Renamed to -THE_BRAIN_ENGN- (game engine) and -THE_PHS-X_ENGN- (physics)
- **Loading Experience**: Enhanced with animated progress bar and percentage display
- **Error Recovery**: Click-to-retry functionality eliminates need for manual refresh
- **Development Workflow**: Improved debugging with granular error tracking

### Technical Details
- **Build System**: Vite 5.0+ with TypeScript 5.3+ and optimized configuration
- **Dependencies**: 20+ bleeding-edge packages including Three.js r160+
- **Architecture**: Modular ECS system with component-based design
- **Performance**: Optimized rendering pipeline with code splitting
- **Testing**: Vitest framework with comprehensive test coverage planned

## [0.00.0] - 2024-11-30

### Added
- **Project Foundation**: Initial project setup with Vite and TypeScript
- **Documentation**: Comprehensive guides (README, ARCHITECTURE, TECH_STACK, COMPONENTS)
- **Build Configuration**: Optimized Vite setup with code splitting
- **Dependency Management**: Latest bleeding-edge package versions
- **Component Architecture**: ECS system design and implementation plan

---

**Legend:**
- 🎮 Game Features
- 🔧 Technical Improvements  
- 🐛 Bug Fixes
- 📚 Documentation
- ⚡ Performance
- 🎨 UI/UX
