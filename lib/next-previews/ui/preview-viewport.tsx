"use client"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { normalizePreviews, type PreviewDefinition, type PreviewInput } from "../index"
import { useState, useMemo } from "react"
import { Moon, Sun, Monitor, Tablet, Smartphone } from "lucide-react"

type Theme = "light" | "dark"
type Viewport = "desktop" | "tablet" | "mobile"

const viewportWidths: Record<Viewport, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "375px",
}

interface PreviewViewportProps {
  componentName: string
  previews: PreviewInput
}

export function PreviewViewport({ componentName, previews }: PreviewViewportProps) {
  const normalizedPreviews = useMemo(
    () => normalizePreviews(previews),
    [previews]
  )
  const [activeTab, setActiveTab] = useState(normalizedPreviews[0]?.title ?? "")
  const [theme, setTheme] = useState<Theme>("light")
  const [viewport, setViewport] = useState<Viewport>("desktop")

  const activePreview = normalizedPreviews.find((p) => p.title === activeTab)

  return (
    <div className="flex h-full flex-col">
      {/* Header with component name and controls */}
      <div className="flex items-center justify-between border-b bg-muted/30 px-4 py-2">
        <h2 className="text-sm font-medium">{componentName}</h2>

        <div className="flex items-center gap-3">
          {/* Viewport size toggle */}
          <ToggleGroup
            type="single"
            value={viewport}
            onValueChange={(v) => v && setViewport(v as Viewport)}
            className="gap-0 rounded-md border bg-background p-0.5"
          >
            <ToggleGroupItem
              value="mobile"
              aria-label="Mobile viewport"
              className="h-7 w-7 p-0 data-[state=on]:bg-muted"
            >
              <Smartphone className="size-3.5" />
            </ToggleGroupItem>
            <ToggleGroupItem
              value="tablet"
              aria-label="Tablet viewport"
              className="h-7 w-7 p-0 data-[state=on]:bg-muted"
            >
              <Tablet className="size-3.5" />
            </ToggleGroupItem>
            <ToggleGroupItem
              value="desktop"
              aria-label="Desktop viewport"
              className="h-7 w-7 p-0 data-[state=on]:bg-muted"
            >
              <Monitor className="size-3.5" />
            </ToggleGroupItem>
          </ToggleGroup>

          {/* Theme toggle */}
          <ToggleGroup
            type="single"
            value={theme}
            onValueChange={(v) => v && setTheme(v as Theme)}
            className="gap-0 rounded-md border bg-background p-0.5"
          >
            <ToggleGroupItem
              value="light"
              aria-label="Light mode"
              className="h-7 w-7 p-0 data-[state=on]:bg-muted"
            >
              <Sun className="size-3.5" />
            </ToggleGroupItem>
            <ToggleGroupItem
              value="dark"
              aria-label="Dark mode"
              className="h-7 w-7 p-0 data-[state=on]:bg-muted"
            >
              <Moon className="size-3.5" />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>

      {/* Preview tabs (if multiple) */}
      {normalizedPreviews.length > 1 && (
        <div className="border-b px-4">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="h-9 bg-transparent p-0">
              {normalizedPreviews.map((preview) => (
                <TabsTrigger
                  key={preview.title}
                  value={preview.title}
                  className="relative h-9 rounded-none border-b-2 border-transparent bg-transparent px-3 text-sm data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                >
                  {preview.title}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      )}

      {/* Preview canvas */}
      <div className="flex-1 overflow-auto bg-[repeating-conic-gradient(#f1f5f9_0%_25%,#ffffff_0%_50%)] dark:bg-[repeating-conic-gradient(#1e293b_0%_25%,#0f172a_0%_50%)] bg-[length:20px_20px] p-6">
        <div
          className="mx-auto transition-all duration-300"
          style={{ maxWidth: viewportWidths[viewport] }}
        >
          {activePreview && (
            <PreviewFrame key={activeTab} preview={activePreview} theme={theme} />
          )}
        </div>
      </div>

      {/* Viewport size indicator */}
      <div className="border-t bg-muted/30 px-4 py-1.5 text-center">
        <span className="text-xs text-muted-foreground">
          {viewport === "desktop" ? "Responsive" : viewportWidths[viewport]}
        </span>
      </div>
    </div>
  )
}

function PreviewFrame({ preview, theme }: { preview: PreviewDefinition; theme: Theme }) {
  return (
    <div
      className={`min-h-[200px] rounded-lg border shadow-sm transition-colors ${
        theme === "dark" ? "dark bg-slate-950" : "bg-white"
      }`}
    >
      <div className="p-8">
        {preview.render()}
      </div>
    </div>
  )
}

// --- Previews (dogfooding!) ---
import { preview } from "../index"
import { Button } from "@/components/ui/button"

export const previews = [
  preview("With Single Preview", () => (
    <div className="w-[600px] h-[400px] border rounded-lg overflow-hidden">
      <PreviewViewport
        componentName="Button"
        previews={preview("Default", () => <Button>Click me</Button>)}
      />
    </div>
  )),

  preview("With Multiple Previews", () => (
    <div className="w-[600px] h-[400px] border rounded-lg overflow-hidden">
      <PreviewViewport
        componentName="Button"
        previews={[
          preview("Primary", () => <Button>Primary</Button>),
          preview("Secondary", () => <Button variant="secondary">Secondary</Button>),
          preview("Destructive", () => <Button variant="destructive">Delete</Button>),
        ]}
      />
    </div>
  )),

  preview("Empty State", () => (
    <div className="w-[600px] h-[400px] border rounded-lg overflow-hidden">
      <PreviewViewport
        componentName="EmptyComponent"
        previews={[]}
      />
    </div>
  )),
]
