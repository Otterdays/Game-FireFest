<!-- PRESERVATION RULE: Never delete or replace content. Append or annotate only. -->
# AGENTS.md — Fire-Fest

## Project
Fire-Fest is a Three.js + TypeScript + Vite voxel battlefield game using an ECS (`THE_BRAIN_ENGN`) and Cannon.js physics (`THE_PHS-X_ENGN`).

## Always Read First
1. `docs/project/SUMMARY.md`
2. `docs/project/scratchpad.md`
3. `docs/project/CHANGELOG.md`
4. This file (`AGENTS.md`)

## Docs Layout (existing)
- Status docs live under `docs/project/` (scratchpad, SUMMARY, CHANGELOG)
- Architecture/reference under `docs/` and `docs/reference/`
- Debug notes: `docs/project/debugs/debug_[timestamp].md`
- Prefer append/annotate — never delete prior doc content

## Critical Physics Rules (AI bots + players)
- Character rigid bodies **must** use `fixedRotation = true` (prevents tip-over / visual “disappear”)
- Sync order: physics step → RigidBody syncs body→transform → MeshRenderer syncs transform→mesh
- Do **not** create duplicate ground planes (physics world already has one from `THE_PHS_X_ENGN`)
- Mesh and body share the same world-space position; never parent character meshes under rotated helpers without updating physics
- Safety floor clamp: if `body.position.y < -5`, reset to spawn height (anti-tunnel)

## AI Bots
- Entity: `src/entities/AIBot.ts`
- Behavior: `src/components/ai/AIBehavior.ts`
- Spawned from `GameEngine.createInitialScene()`
- Bots reuse the same mesh/physics setup as players (capsule visual, cylinder collider, fixedRotation)

## Coding Conventions
- Conventional commits: `feat|fix|docs|refactor|chore|test`
- Branches: `cursor/<descriptive-name>-db09` for cloud agents; otherwise `feature/` `fix/` `chore/` `docs/`
- KISS / YAGNI / fail fast
- Trace comments: `// [TRACE: filename.md]` when linking to docs
- No hardcoded secrets / env-specific URLs in source

## Launch
- Windows: `launch.bat` (runs `npm install` then `npm run dev`)
- Dev server: Vite via `config/vite.config.ts` — default **http://localhost:3000/** (next free port if busy)
- Scripts must keep `--config config/vite.config.ts` (config is not at repo root)

## Workflow Checklist
- [ ] Update `docs/project/scratchpad.md` during work
- [ ] Log bugs under `docs/project/debugs/`
- [ ] Update CHANGELOG when shipping a fix
- [ ] Type-check before commit (`npm run type-check`)
