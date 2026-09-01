<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Design system

All UI and frontend work **must** follow [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md):

- Run the anti-slop audit before finishing any page or component.
- Use semantic tokens from `src/app/globals.css` — avoid scattering raw hex values.
- Preserve Thuis Verduurzaamd brand cues per **Client Brand Guide** in `DESIGN_SYSTEM.md`: Evergreen, Turf Green, Canary Yellow, Poppins + Inter.
- Do not add generic SaaS patterns (gradient heroes, icon tiles on every feature, universal card grids, fade-up-on-scroll, hover lift on everything).
- Signature motif to keep: the interactive woning warmte diagram (`HouseSystemDiagram`).
