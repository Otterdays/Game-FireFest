<!-- PRESERVATION RULE: Never delete or replace content. Append or annotate only. -->
# Style Guide — Fire-Fest

## Trace tags
`// [TRACE: filename.md]` links code to a debug/docs note (e.g. `debug_20260723_ai_bot_disappear.md`).

## Comments
- WHY only, not WHAT
- Prefixes: `TODO:` `FIXME:` `NOTE:`

## Naming
- `camelCase` JS/TS values • `PascalCase` classes • `kebab-case` CSS

## Physics / characters
See `AGENTS.md` — characters and AI bots must use `fixedRotation`, single ground owner, and mesh sync after body→transform.

## Limits (soft)
- ~100 char/line • ~50 lines/function • ~400 lines/file when practical
