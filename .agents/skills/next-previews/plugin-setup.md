# Plugin Setup

## Installation

The plugin is included in the project. Enable it in `next.config.ts`:

```ts
import type { NextConfig } from "next";
const { withPreviews } = require("./lib/next-previews/plugin");

const nextConfig: NextConfig = {
  // your config
};

export default withPreviews(nextConfig);
```

## How It Works

On dev server start, the plugin:

1. **Scans** `components/`, `lib/`, `app/` directories
2. **Finds** files with `export const previews`
3. **Generates** `lib/next-previews/.generated/registry.ts`
4. **Generates** `app/(previews)/p/` route (gitignored)
5. **Watches** for file changes and regenerates

## Auto-Discovery

The plugin looks for ES module exports:

```tsx
// Detected
export const previews = [...]
export const previews = preview("Title", () => <Component />)
export const previews = <Component />

// Not detected (CommonJS)
module.exports = { previews: [...] }
```

## File Watching

When you add/remove `export const previews` from a file:
- The registry auto-regenerates
- Changes appear in the preview UI
- No server restart needed

## Directories Scanned

Default directories:
- `components/`
- `lib/`
- `app/`

## Generated Files

The plugin generates (all gitignored):
```
lib/next-previews/.generated/registry.ts   # Component registry
app/(previews)/p/[[...path]]/page.tsx      # Preview route
app/(previews)/layout.tsx                  # Route layout
```

These are regenerated on each dev start.

## Preview UI

Access previews at:
```
http://localhost:3000/p
```

Features:
- Sidebar with component tree
- Tabs for multiple previews
- Viewport toggle (mobile/tablet/desktop)
- Theme toggle (light/dark)

## Production

The `app/(previews)/` folder is gitignored and only generated locally during `npm run dev`.

In production builds (CI/CD):
- The preview route doesn't exist (404)
- Unused `export const previews` get tree-shaken by the bundler
- No build-time transforms needed

## Troubleshooting

### Previews Not Appearing

1. Check the file has `export const previews`
2. Restart the dev server
3. Check console for `[next-previews] Found X components`

### Infinite Loop (Hot Reloading)

The plugin excludes `.generated/` from file watching. If you see infinite regeneration:
1. Stop the server
2. Delete `lib/next-previews/.generated/`
3. Restart

### Import Errors

Make sure imports use the `@/` alias:
```tsx
import { preview } from "@/lib/next-previews"
```
