"use client"

import { ChevronRight, FileCode, Folder } from "lucide-react"
import { useState } from "react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import type { TreeNode } from "../registry"

interface PreviewSidebarProps {
  tree: TreeNode
  selectedPath: string | null
  onSelect: (path: string) => void
}

export function PreviewSidebar({ tree, selectedPath, onSelect }: PreviewSidebarProps) {
  return (
    <Sidebar>
      <SidebarHeader className="border-b px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground text-xs font-bold">
            P
          </div>
          <span className="font-semibold">Previews</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Components</SidebarGroupLabel>
          <SidebarMenu>
            {tree.children.map((node) => (
              <FolderItem
                key={node.name}
                node={node}
                selectedPath={selectedPath}
                onSelect={onSelect}
              />
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}

interface FolderItemProps {
  node: TreeNode
  selectedPath: string | null
  onSelect: (path: string) => void
}

// Top-level folder (renders SidebarMenuItem)
function FolderItem({ node, selectedPath, onSelect }: FolderItemProps) {
  const [isOpen, setIsOpen] = useState(true)

  // If this node has a direct path (leaf at top level), render as file
  if (node.path) {
    return (
      <SidebarMenuItem>
        <SidebarMenuButton
          isActive={selectedPath === node.path}
          onClick={() => onSelect(node.path!)}
        >
          <FileCode className="size-4" />
          <span>{node.name}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    )
  }

  // Folder with children
  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="group/collapsible">
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton>
            <ChevronRight className="size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
            <Folder className="size-4" />
            <span>{node.name}</span>
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {node.children.map((child) => (
              <SubItem
                key={child.name}
                node={child}
                selectedPath={selectedPath}
                onSelect={onSelect}
              />
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  )
}

// Nested items (renders SidebarMenuSubItem - cannot nest further)
function SubItem({ node, selectedPath, onSelect }: FolderItemProps) {
  const [isOpen, setIsOpen] = useState(true)

  // Leaf node - file
  if (node.path) {
    return (
      <SidebarMenuSubItem>
        <SidebarMenuSubButton
          isActive={selectedPath === node.path}
          onClick={() => onSelect(node.path!)}
        >
          <FileCode className="size-4" />
          <span>{node.name}</span>
        </SidebarMenuSubButton>
      </SidebarMenuSubItem>
    )
  }

  // Sub-folder - render as collapsible but with proper nesting
  // Use a div wrapper instead of nesting li > li
  return (
    <SidebarMenuSubItem>
      <Collapsible open={isOpen} onOpenChange={setIsOpen} className="group/sub-collapsible w-full">
        <CollapsibleTrigger asChild>
          <SidebarMenuSubButton className="w-full">
            <ChevronRight className="size-4 transition-transform duration-200 group-data-[state=open]/sub-collapsible:rotate-90" />
            <Folder className="size-4" />
            <span>{node.name}</span>
          </SidebarMenuSubButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="ml-4 mt-1 flex flex-col gap-1">
            {node.children.map((child) => (
              <NestedItem
                key={child.name}
                node={child}
                selectedPath={selectedPath}
                onSelect={onSelect}
              />
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </SidebarMenuSubItem>
  )
}

// Deeply nested items - uses div/button instead of li to avoid nesting issues
function NestedItem({ node, selectedPath, onSelect }: FolderItemProps) {
  if (node.path) {
    return (
      <button
        onClick={() => onSelect(node.path!)}
        className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ${
          selectedPath === node.path ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" : ""
        }`}
      >
        <FileCode className="size-4" />
        <span>{node.name}</span>
      </button>
    )
  }

  // For even deeper folders, just show children inline
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2 px-2 py-1 text-sm text-muted-foreground">
        <Folder className="size-4" />
        <span>{node.name}</span>
      </div>
      <div className="ml-4 flex flex-col gap-1">
        {node.children.map((child) => (
          <NestedItem
            key={child.name}
            node={child}
            selectedPath={selectedPath}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  )
}

// --- Previews (dogfooding!) ---
// Note: Can't render actual PreviewSidebar in a preview because it uses
// fixed positioning and SidebarProvider which conflicts with the preview UI.
// Instead we show a static mockup of the sidebar structure.
import { preview } from "../index"
import { ScrollArea } from "@/components/ui/scroll-area"

// Static mockup that looks like the sidebar without the fixed positioning issues
function SidebarMockup({ selectedPath }: { selectedPath: string | null }) {
  const items = [
    { name: "components", isFolder: true, children: [
      { name: "ui", isFolder: true, children: [
        { name: "button", path: "components/ui/button" },
        { name: "card", path: "components/ui/card" },
        { name: "input", path: "components/ui/input" },
      ]},
      { name: "examples", isFolder: true, children: [
        { name: "login-form", path: "components/examples/login-form" },
        { name: "pricing-card", path: "components/examples/pricing-card" },
      ]},
    ]},
  ]

  return (
    <div className="w-[256px] h-[400px] border rounded-lg bg-sidebar text-sidebar-foreground">
      <div className="border-b px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground text-xs font-bold">
            P
          </div>
          <span className="font-semibold">Previews</span>
        </div>
      </div>
      <ScrollArea className="h-[340px]">
        <div className="p-2">
          <div className="text-xs font-medium text-sidebar-foreground/70 px-2 py-1">Components</div>
          {items.map((folder) => (
            <div key={folder.name} className="ml-2">
              <div className="flex items-center gap-2 px-2 py-1.5 text-sm">
                <ChevronRight className="size-4" />
                <Folder className="size-4" />
                <span>{folder.name}</span>
              </div>
              {folder.children?.map((subfolder: any) => (
                <div key={subfolder.name} className="ml-4">
                  <div className="flex items-center gap-2 px-2 py-1.5 text-sm text-muted-foreground">
                    <ChevronRight className="size-4" />
                    <Folder className="size-4" />
                    <span>{subfolder.name}</span>
                  </div>
                  {subfolder.children?.map((file: any) => (
                    <div
                      key={file.name}
                      className={`ml-6 flex items-center gap-2 px-2 py-1.5 text-sm rounded-md ${
                        selectedPath === file.path
                          ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                          : "hover:bg-sidebar-accent/50"
                      }`}
                    >
                      <FileCode className="size-4" />
                      <span>{file.name}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}

export const previews = [
  preview("Default", () => <SidebarMockup selectedPath={null} />),

  preview("With Selection", () => <SidebarMockup selectedPath="components/ui/button" />),

  preview("Structure", () => (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground max-w-md">
        The sidebar renders a tree of components with previews.
        It uses shadcn's Sidebar components with collapsible folders.
      </p>
      <SidebarMockup selectedPath="components/examples/login-form" />
    </div>
  )),
]
