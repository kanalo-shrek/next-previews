---
name: next-previews
description: SwiftUI-style component previews for Next.js - add `export const previews` to see components in isolation at /previews
user-invocable: false
---

# next-previews

Component preview system for Next.js. Add `export const previews` to any component file and it automatically appears in the preview UI at `/previews`.

## Quick Reference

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

## Adding Previews

See [adding-previews.md](./adding-previews.md) for:
- API styles (raw JSX, single, multiple)
- Complex state previews
- Composition patterns

## Best Practices

See [best-practices.md](./best-practices.md) for:
- Preview all variants and states
- Responsive layout testing
- Dark mode support
- Edge cases and realistic data

## Plugin Setup

See [plugin-setup.md](./plugin-setup.md) for:
- `withPreviews()` configuration
- Auto-scanning behavior
- File watching
