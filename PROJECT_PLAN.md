# SHAXAY Terminal Portfolio - Concept & Implementation Plan

## Vision
Interactive portfolio website styled as an early-2000s retro terminal.
The site should feel like a usable operating system shell, not a standard scrolling landing page.

## Core Experience
1. Boot sequence on load (`SHAXAY_OS`, memory check, kernel load).
2. Prompt invites user to type `help`.
3. Navigation happens through commands, not page sections.
4. Output appears as terminal logs with pixel-art and CRT visual effects.

## Visual Direction
- Retro CRT look: scanlines, glow, low-intensity flicker, subtle noise.
- Pixel vibe: monospaced/pixel-style typography.
- Color themes via command:
  - `amber`
  - `phosphor` (green)
  - `ice` (blue)

## Command Set (MVP)
- `help` - list commands
- `about` - profile summary
- `skills` - skill bars
- `projects` - list project catalog
- `open <id>` - detailed project view
- `contact` - social/contact endpoints
- `theme <name>` - switch color theme
- `clear` - clear terminal output

## Hidden Flavor Commands
- `sudo`
- `hack`
- `reveal`

## Technical Stack
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion (for controlled boot and reveal animations)

## Data Model
Terminal content is data-driven via constants:
- Profile summary
- Skills array with levels
- Projects array with id/title/stack/description/links
- Contact endpoints

## MVP Milestones
1. Initialize Next.js project.
2. Build full-screen terminal shell with CRT overlays.
3. Implement boot sequence and typed output.
4. Implement command parser + history + command handlers.
5. Implement themes and hidden commands.
6. Polish mobile layout and keyboard UX.

## Post-MVP Enhancements
- Tab autocomplete
- Command aliases
- Ambient random system warnings
- Optional sound effects toggle
