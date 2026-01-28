"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { preview } from "@/lib/next-previews"

interface LandingPageProps {
  mode?: "dev" | "marketing"
}

const codeExample = `import { preview } from "@/lib/next-previews"

export function Button({ variant, children }) {
  return <button className={variant}>{children}</button>
}

export const previews = [
  preview("Default", () => <Button>Click me</Button>),
  preview("Primary", () => <Button variant="primary">Submit</Button>),
  preview("Disabled", () => <Button disabled>Nope</Button>),
]`

const devFeatures = [
  {
    icon: "🔍",
    title: "Auto-Discovery",
    description: "Scans components/, lib/, app/ for export const previews",
  },
  {
    icon: "⚡",
    title: "Turbopack Compatible",
    description: "Works with Next.js 15+ and Turbopack out of the box",
  },
  {
    icon: "🔄",
    title: "File Watching",
    description: "Registry regenerates on file changes. No restart needed.",
  },
  {
    icon: "📦",
    title: "Zero Config",
    description: "Just wrap your config with withPreviews() and you're done",
  },
]

const marketingFeatures = [
  {
    icon: "✨",
    title: "Instant Feedback",
    description: "See your components render as you build them",
  },
  {
    icon: "📱",
    title: "Responsive Testing",
    description: "Toggle between mobile, tablet, and desktop viewports",
  },
  {
    icon: "🌙",
    title: "Theme Support",
    description: "Switch between light and dark mode with one click",
  },
  {
    icon: "🎯",
    title: "Focused Development",
    description: "Work on components in isolation, free from app state",
  },
]

export function LandingPage({ mode = "dev" }: LandingPageProps) {
  const isDev = mode === "dev"
  const features = isDev ? devFeatures : marketingFeatures

  return (
    <div className={`min-h-screen ${isDev ? "bg-zinc-950 text-zinc-100" : "bg-gradient-to-b from-background to-muted/30"}`}>
      {/* Hero */}
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <Badge variant={isDev ? "outline" : "secondary"} className="text-sm">
            {isDev ? "Developer Preview" : "Proof of Concept"}
          </Badge>

          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight">
            {isDev ? "next-previews" : "Preview Components Like SwiftUI"}
          </h1>

          <p className={`text-xl max-w-2xl mx-auto ${isDev ? "text-zinc-400" : "text-muted-foreground"}`}>
            {isDev ? (
              <>
                Add{" "}
                <code className="px-1.5 py-0.5 rounded bg-zinc-800 font-mono text-sm text-emerald-400">
                  export const previews
                </code>{" "}
                to any component. See it at{" "}
                <code className="px-1.5 py-0.5 rounded bg-zinc-800 font-mono text-sm text-emerald-400">
                  /previews
                </code>
              </>
            ) : (
              "The fastest way to build, test, and showcase your React components. Inspired by SwiftUI's #Preview macro."
            )}
          </p>

          <div className="flex gap-4 justify-center pt-4">
            <Button
              asChild
              size="lg"
              className={isDev ? "bg-emerald-600 hover:bg-emerald-700" : ""}
            >
              <Link href="/previews">
                {isDev ? "Open Preview UI →" : "Try It Now"}
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className={isDev ? "border-zinc-700 text-zinc-300 hover:bg-zinc-800" : ""}
            >
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                {isDev ? "View Source" : "Learn More"}
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Code Example - Dev only */}
      {isDev && (
        <div className="container mx-auto px-4 pb-20">
          <Card className="max-w-2xl mx-auto overflow-hidden bg-zinc-900 border-zinc-800">
            <div className="flex items-center gap-2 px-4 py-3 bg-zinc-800/50 border-b border-zinc-800">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="text-sm text-zinc-500 ml-2">
                components/ui/button.tsx
              </span>
            </div>
            <CardContent className="p-0">
              <pre className="p-4 overflow-x-auto text-sm text-zinc-300">
                <code>{codeExample}</code>
              </pre>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Video/Demo placeholder - Marketing only */}
      {!isDev && (
        <div className="container mx-auto px-4 pb-20">
          <Card className="max-w-3xl mx-auto overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="text-6xl">🎬</div>
                <p className="text-muted-foreground">Demo video would go here</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Features */}
      <div className="container mx-auto px-4 pb-20">
        <h2 className={`text-3xl font-bold text-center mb-12 ${isDev ? "text-zinc-100" : ""}`}>
          {isDev ? "How It Works" : "Features"}
        </h2>
        <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {features.map((feature) => (
            <div key={feature.title} className={isDev ? "text-zinc-300" : ""}>
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className={`text-lg font-semibold mb-2 ${isDev ? "text-zinc-100" : ""}`}>
                {feature.title}
              </h3>
              <p className={isDev ? "text-zinc-400" : "text-muted-foreground"}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="container mx-auto px-4 pb-20">
        <Card className={`max-w-2xl mx-auto ${isDev ? "bg-zinc-900 border-zinc-800" : ""}`}>
          <CardContent className="p-8 text-center space-y-4">
            <h2 className={`text-2xl font-bold ${isDev ? "text-zinc-100" : ""}`}>
              {isDev ? "This page has previews too" : "See it in action"}
            </h2>
            <p className={isDev ? "text-zinc-400" : "text-muted-foreground"}>
              {isDev
                ? "Meta, right? Check out the dev vs marketing mode previews."
                : "Browse the example components and see how previews work."
              }
            </p>
            <Button asChild className={isDev ? "bg-emerald-600 hover:bg-emerald-700" : ""}>
              <Link href="/previews">
                {isDev ? "View Page Previews" : "Open Preview UI"}
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className={`border-t py-8 ${isDev ? "border-zinc-800" : ""}`}>
        <div className={`container mx-auto px-4 text-center text-sm ${isDev ? "text-zinc-500" : "text-muted-foreground"}`}>
Built with Next.js, shadcn/ui, and Tailwind CSS
        </div>
      </footer>
    </div>
  )
}

export default function Home() {
  return <LandingPage mode="marketing" />
}

export const previews = [
  preview("Dev Mode", () => <LandingPage mode="dev" />),
  preview("Marketing Mode", () => <LandingPage mode="marketing" />),
]
