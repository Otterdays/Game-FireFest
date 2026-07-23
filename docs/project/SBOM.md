<!-- PRESERVATION RULE: Never delete or replace content. Append or annotate only. -->
# Software Bill of Materials (SBOM)

## Notes
- [2026-07-23] No new runtime dependencies added for v0.76 AI bot / physics fix (uses existing `three`, `cannon-es`, `nanoid`).
- Full lockfile: `package-lock.json` (npm). Prior SBOM lived under `build/SBOM.txt` when present.

## Runtime (selected)
| Package | Version range (package.json) |
|---------|------------------------------|
| three | ^0.179.1 |
| cannon-es | ^0.20.0 |
| socket.io-client | ^4.7.5 |
| howler | ^2.2.3 |
| nanoid | ^5.0.4 |
| gsap | ^3.12.2 |
| zustand | ^4.4.7 |

## Dev (selected)
| Package | Version range |
|---------|----------------|
| vite | ^5.0.0 |
| typescript | ^5.3.0 |
| vitest | ^1.0.0 |
| eslint | ^8.55.0 |
