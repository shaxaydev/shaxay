# SHAXAY / Terminal Portfolio

A portfolio interface reimagined as an interactive terminal. Built as a UI experiment with a boot sequence, typed commands, and a guided navigation mode.

[**Live experiment**](https://shaxay.vercel.app) · [**Current portfolio**](https://shaxay.dev/en)

## Inside

- Terminal commands for navigating the profile, services, projects, and contact information.
- Guided tabs and quick actions alongside keyboard input.
- Four themes: mono, amber, phosphor, and ice.
- English and Russian interfaces.
- Animated boot sequence and content transitions.

The project entries in this experiment are sample content. For real project case studies, visit [shaxay.dev](https://shaxay.dev/en#projects).

## Stack

Next.js 16 · React 19 · TypeScript · Framer Motion

## Run locally

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

```bash
npm run lint    # Check with ESLint
npm run build   # Create a production build
npm start       # Serve the production build
```

## Project map

| Path | Purpose |
| :--- | :--- |
| `src/app/` | Application shell, page, and global styles |
| `src/features/terminal/components/` | Terminal, boot screen, guided navigation, and modal UI |
| `src/features/terminal/hooks/` | Terminal command engine |
| `src/features/terminal/config.ts` | Commands, themes, quick actions, and sample projects |
| `src/features/terminal/i18n.ts` | English and Russian copy |

---

Built by [Shakhzod](https://github.com/shaxaydev) · [shaxay.dev](https://shaxay.dev/en)
