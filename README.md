<div align="center">

# 🔥 Fire‑Fest: Next‑Gen Battlefield Game

![Fire‑Fest Battlefield](firefest.png)

**Cutting‑edge Three.js multiplayer battlefield built with TypeScript + Vite**

**Version 0.01.1** · Player entity, name bubbles, pause menu, Three.js r179

[![License: Proprietary](https://img.shields.io/badge/License-Proprietary-red.svg)](LICENSE)
[![Version](https://img.shields.io/badge/Version-0.01.1-blue.svg)](docs/project/CHANGELOG.md)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3+-blue.svg)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-r179+-green.svg)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0+-purple.svg)](https://vitejs.dev/)
[![CI](https://github.com/AfyKirby1/Fire-Fest/actions/workflows/ci.yml/badge.svg)](https://github.com/AfyKirby1/Fire-Fest/actions)

</div>

## 📋 Table of Contents

- **[Status & Highlights](#-status--highlights)**
- **[Controls](#-controls)**
- **[Quick Start](#-quick-start)**
- **[Tech Stack](#-tech-stack)**
- **[Project Structure](#-project-structure)**
- **[Documentation](#-documentation)**
- **[Contributing](#-contributing)**
- **[License](#-license)**

## ✅ Status & Highlights

- **Core engine (-THE_BRAIN_ENGN-)**: ECS with render/physics/input/audio/network systems
- **Rendering**: Three.js scene, ambient + directional lights, resize-safe camera controller
- **Physics**: Cannon‑ES (-THE_PHS-X_ENGN-) ground + player body integration
- **Input**: Keyboard, mouse, pointer‑lock, basic gamepad plumbing
- **Player**: Entity with `PlayerController`, `RigidBody`, name bubble UI
- **Pause Menu**: Escape to toggle, pointer‑lock safe resume flow
- **Loading**: Polished 2.5s minimum with realistic staged progress
- **Networking**: Socket.io client initialized; continues gracefully offline

Planned: post‑processing, PBR, AI, advanced weapons and destructible environments.

## 🎮 Controls

- **Move**: `W A S D`
- **Look**: Mouse (pointer‑lock)
- **Jump**: `Space`
- **Pause/Resume**: `Esc`
- **Action A**: `X` (reserved)
- **Action B**: `Z` (reserved)

## 🚀 Quick Start

Prereqs: Node.js 20+, Git, modern WebGL2 browser.

```bash
git clone https://github.com/AfyKirby1/Fire-Fest.git
cd Fire-Fest
npm install
npm run dev
```

- Open `http://localhost:3000` → Landing page → Start Menu → Game (`game.html`)
- Production build: `npm run build`, preview: `npm run preview`

## 🧰 Tech Stack

- **Three.js r179+** · **TypeScript 5.3+** · **Vite 5+** · **Node 20+**
- **Cannon‑ES**, **postprocessing**, **Zustand/Immer**, **Howler/Tone**, **Socket.io**

## 🗂 Project Structure

```
src/
├─ core/          # Engine core (events, render loop, engine)
├─ systems/       # Rendering, physics, input, audio, network, UI
├─ components/    # MeshRenderer, RigidBody, PlayerController, etc.
├─ entities/      # Player and future game entities
└─ ...
```

## 📚 Documentation

- **Docs Hub**: [docs/README.md](docs/README.md)
- **Architecture**: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- **Components**: [docs/COMPONENTS.md](docs/COMPONENTS.md)
- **Tech Stack**: [docs/TECH_STACK.md](docs/TECH_STACK.md)
- **Three.js KB**: [docs/THREE_JS_KNOWLEDGE_BASE.md](docs/THREE_JS_KNOWLEDGE_BASE.md)
- **Summary**: [docs/project/SUMMARY.md](docs/project/SUMMARY.md)
- **Changelog**: [docs/project/CHANGELOG.md](docs/project/CHANGELOG.md)
- **Contributing**: [docs/project/CONTRIBUTING.md](docs/project/CONTRIBUTING.md)

## 🤝 Contributing

Please read [docs/project/CONTRIBUTING.md](docs/project/CONTRIBUTING.md). Use our issue and PR templates for a smooth review flow.

## ⚠️ License

This is a proprietary project. See [LICENSE](LICENSE) for terms. Redistribution and public use are prohibited without permission.

---

<div align="center">

Built with ❤️ by the Fire‑Fest team · © 2025

[Repository](https://github.com/AfyKirby1/Fire-Fest) · [Issues](https://github.com/AfyKirby1/Fire-Fest/issues)

</div>
