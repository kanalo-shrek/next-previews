# next-previews

SwiftUI-style component previews for Next.js. A proof of concept.

## What is this?

This repo demonstrates a component preview system inspired by SwiftUI's `#Preview` macro. Add `export const previews` to any component file and it automatically appears in the preview UI at `/previews`.

```tsx
import { preview } from "@/lib/next-previews"

export function Button({ variant = "default", children }) {
  // component implementation
}

export const previews = [
  preview("Default", () => <Button>Click me</Button>),
  preview("Secondary", () => <Button variant="secondary">Click</Button>),
  preview("Disabled", () => <Button disabled>Nope</Button>),
]
```

## Features

- **Auto-discovery** - Plugin scans for `export const previews` and builds a registry
- **Colocated** - Previews live in the same file as the component
- **Lazy rendering** - Only the active preview tab renders
- **Viewport controls** - Toggle between mobile (375px), tablet (768px), and desktop
- **Theme toggle** - Switch between light and dark mode
- **File tree navigation** - Browse components in a sidebar

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000/previews](http://localhost:3000/previews) to see the preview UI.

## How It Works

1. `withPreviews()` wraps your Next.js config in `next.config.ts`
2. On dev server start, the plugin scans `components/`, `lib/`, `app/` for files with `export const previews`
3. It generates `lib/next-previews/.generated/registry.ts` with dynamic imports
4. The `/previews` route renders the preview UI using this registry
5. File watcher regenerates the registry when files change

## API

```tsx
import { preview } from "@/lib/next-previews"

// Simplest - raw JSX
export const previews = <Button>Click me</Button>

// With title
export const previews = preview("Primary", () => <Button>Click</Button>)

// Multiple previews
export const previews = [
  preview("Default", () => <Button>Click</Button>),
  preview("Disabled", () => <Button disabled>Nope</Button>),
]
```

## Project Structure

```
lib/next-previews/
├── index.ts              # Core API (preview function, types)
├── plugin.js             # Next.js plugin with file scanning
├── ui/
│   ├── preview-page.tsx  # Main preview page component
│   ├── preview-sidebar.tsx
│   └── preview-viewport.tsx
└── .generated/
    └── registry.ts       # Auto-generated (gitignored)

app/previews/
└── [[...path]]/
    └── page.tsx          # Preview route
```

## Status

This is a proof of concept exploring the idea. Not production-ready. Areas for future work:

- Production stripping (currently previews are included in prod builds)
- Async/server component previews
- Mock providers for context-dependent components
- Keyboard navigation
- Search/filter components

## Built With

- [Next.js 16](https://nextjs.org)
- [shadcn/ui](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com)
