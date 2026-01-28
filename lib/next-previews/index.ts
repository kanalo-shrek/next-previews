// next-previews core API
import type { ReactNode } from "react"

export interface PreviewDefinition {
  title: string
  render: () => ReactNode
}

// All valid input types for the previews export
export type PreviewInput =
  | ReactNode
  | PreviewDefinition
  | PreviewDefinition[]
  | (() => ReactNode)

// The main preview helper - creates a titled preview
export function preview(
  title: string,
  render: () => ReactNode
): PreviewDefinition {
  return { title, render }
}

// Normalize all the API variations into a consistent array of PreviewDefinitions
export function normalizePreviews(
  exported: ReactNode | PreviewDefinition | PreviewDefinition[] | (() => ReactNode)
): PreviewDefinition[] {
  // Array of previews
  if (Array.isArray(exported)) {
    return exported
  }

  // Single preview definition (from preview() helper)
  if (
    typeof exported === "object" &&
    exported !== null &&
    "title" in exported &&
    "render" in exported
  ) {
    return [exported as PreviewDefinition]
  }

  // Function that returns JSX (not a preview definition)
  if (typeof exported === "function") {
    return [{ title: "Default", render: exported as () => ReactNode }]
  }

  // Raw JSX element
  return [{ title: "Default", render: () => exported }]
}
