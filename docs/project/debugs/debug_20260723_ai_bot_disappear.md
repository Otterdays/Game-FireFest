<!-- PRESERVATION RULE: Never delete or replace content. Append or annotate only. -->
# Debug: AI Bot Disappearance

**Date**: 2026-07-23  
**Status**: FIXED (v0.76)  
**Branch**: `cursor/fix-ai-bot-disappear-db09`

## Symptom
User reports AI bots disappear after playing for a bit, while still seeming to exist on the map. Suspects glitching through ground / model–world relation issues.

## Audit Findings

### 1. AI bots were not implemented (primary product gap)
- No `src/components/ai/`, no `AIBot` entity, no bot spawn in `GameEngine`
- AI only exists as **planned** docs (`docs/IMPROVEMENTS_ROADMAP.md`, architecture snippets, landing page marketing)
- Offline game only creates a single local `Player` entity

### 2. Character physics would make any agent “disappear” (root technical cause)
When character bodies tip / tunnel, mesh follows physics underground while the entity/body still exists — matches “gone on user end, still on map”.

| Bug | Location | Effect |
|-----|----------|--------|
| No `fixedRotation` on character bodies | `Player.ts` / `RigidBody.ts` | Cylinder tip-over → mesh flops / sinks from camera view |
| RigidBody overwrites transform rotation from physics quat every frame | `RigidBody.update` | Fights PlayerController yaw; amplifies tumble |
| Quaternion init uses Euler xyz + `w=1` | `RigidBody.initialize` | Invalid orientation at spawn |
| Duplicate ground bodies | `PhysicsSystem.createGround` + `GameEngine.createInitialScene` | Two planes in world; map key `'ground'` overwritten |
| Mesh sync before physics→transform | Entity component insert order | One-frame / order desync risk |
| No floor failsafe | — | Tunneling leaves body at y << 0 forever |
| `isGrounded` never set true | `PlayerController` | Jump broken (related, not disappearance) |

### 3. Why “still exist on the map”
- Entity stays in `entities` Map
- Cannon body stays in world
- Name bubble may still track transform
- Visual mesh is underground / tipped → appears “gone”

## Fix Plan
1. Lock character rotation (`fixedRotation`) + sync yaw intentionally
2. Remove duplicate physics ground from GameEngine
3. Enforce RigidBody → MeshRenderer update order
4. Add safety Y clamp / respawn if fallen through
5. Implement real AIBot + wander/chase AI using the fixed physics path
6. Spawn bots in initial scene so “play with AI bots” is real
7. Document in scratchpad / CHANGELOG / AGENTS.md

## Attempts
1. Full repo audit (src, docs, remote branches) — no prior bot code found
2. Implementing physics + AI bot fix on branch `cursor/fix-ai-bot-disappear-db09`
3. Verified with Cannon sim + vitest: tip-over without fixedRotation; upright with it
4. `npm run type-check` + physics tests green

## Resolution
Shipped upright character physics + real AIBot spawns. Bots no longer vanish underground while still existing in the entity/physics maps.
