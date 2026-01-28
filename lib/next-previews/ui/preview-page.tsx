"use client"

import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { PreviewSidebar } from "./preview-sidebar"
import { PreviewViewport } from "./preview-viewport"
// Import from auto-generated registry
import { registry, buildTree } from "@/lib/next-previews/.generated/registry"

export function PreviewPage() {
  const router = useRouter()
  const pathname = usePathname()

  // Extract the component path from URL: /previews/components/ui/button -> components/ui/button
  const pathFromUrl = pathname.replace(/^\/previews\/?/, "") || null

  const [selectedPath, setSelectedPath] = useState<string | null>(pathFromUrl)

  // Sync URL changes to state
  useEffect(() => {
    setSelectedPath(pathFromUrl)
  }, [pathFromUrl])

  const tree = buildTree(registry)
  const selectedEntry = registry.find((e) => e.path === selectedPath)

  const handleSelect = (path: string) => {
    setSelectedPath(path)
    router.push(`/previews/${path}`)
  }

  return (
    <SidebarProvider>
      <PreviewSidebar
        tree={tree}
        selectedPath={selectedPath}
        onSelect={handleSelect}
      />
      <SidebarInset className="flex flex-col">
        {selectedEntry ? (
          <PreviewViewport
            componentName={selectedEntry.name}
            previews={selectedEntry.previews}
          />
        ) : (
          <div className="flex flex-1 items-center justify-center text-muted-foreground">
            <div className="text-center">
              <p className="text-lg font-medium">Select a component</p>
              <p className="text-sm">Choose from the sidebar to see previews</p>
              <p className="text-xs mt-4 text-muted-foreground/60">
                {registry.length} components with previews
              </p>
            </div>
          </div>
        )}
      </SidebarInset>
    </SidebarProvider>
  )
}
