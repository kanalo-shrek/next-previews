"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { preview } from "@/lib/next-previews"
import { Github, Mail, Loader2, AlertCircle, CheckCircle } from "lucide-react"

interface LoginFormProps {
  state?: "default" | "loading" | "error" | "success"
  errorMessage?: string
}

export function LoginForm({ state = "default", errorMessage }: LoginFormProps) {
  const isLoading = state === "loading"
  const isError = state === "error"
  const isSuccess = state === "success"

  return (
    <Card className="w-[380px]">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">Sign in</CardTitle>
        <CardDescription>
          Choose your preferred sign in method
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid grid-cols-2 gap-4">
          <Button variant="outline" disabled={isLoading}>
            <Github className="mr-2 h-4 w-4" />
            GitHub
          </Button>
          <Button variant="outline" disabled={isLoading}>
            <Mail className="mr-2 h-4 w-4" />
            Email
          </Button>
        </div>
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">
              Or continue with
            </span>
          </div>
        </div>

        {isError && (
          <div className="flex items-center gap-2 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-600 dark:border-red-900 dark:bg-red-950 dark:text-red-400">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            {errorMessage || "Invalid email or password"}
          </div>
        )}

        {isSuccess && (
          <div className="flex items-center gap-2 rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-600 dark:border-green-900 dark:bg-green-950 dark:text-green-400">
            <CheckCircle className="h-4 w-4 flex-shrink-0" />
            Success! Redirecting...
          </div>
        )}

        <div className="grid gap-2">
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <Input
            id="email"
            type="email"
            placeholder="m@example.com"
            disabled={isLoading || isSuccess}
            aria-invalid={isError}
            defaultValue={isError ? "wrong@example.com" : undefined}
          />
        </div>
        <div className="grid gap-2">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-sm font-medium">Password</label>
            <a href="#" className="text-sm text-primary hover:underline">Forgot password?</a>
          </div>
          <Input
            id="password"
            type="password"
            disabled={isLoading || isSuccess}
            aria-invalid={isError}
          />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Button className="w-full" disabled={isLoading || isSuccess}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isLoading ? "Signing in..." : isSuccess ? "Signed in!" : "Sign in"}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <a href="#" className="text-primary hover:underline">Sign up</a>
        </p>
      </CardFooter>
    </Card>
  )
}

export const previews = [
  preview("Default", () => <LoginForm />),

  preview("Loading", () => <LoginForm state="loading" />),

  preview("Error", () => (
    <LoginForm state="error" errorMessage="Invalid email or password. Please try again." />
  )),

  preview("Success", () => <LoginForm state="success" />),

  preview("Filled", () => (
    <Card className="w-[380px]">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">Sign in</CardTitle>
        <CardDescription>Choose your preferred sign in method</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid grid-cols-2 gap-4">
          <Button variant="outline"><Github className="mr-2 h-4 w-4" />GitHub</Button>
          <Button variant="outline"><Mail className="mr-2 h-4 w-4" />Email</Button>
        </div>
        <div className="relative">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
          </div>
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Email</label>
          <Input type="email" defaultValue="sarah@example.com" />
        </div>
        <div className="grid gap-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Password</label>
            <a href="#" className="text-sm text-primary hover:underline">Forgot password?</a>
          </div>
          <Input type="password" defaultValue="password123" />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Button className="w-full">Sign in</Button>
        <p className="text-center text-sm text-muted-foreground">
          Don't have an account? <a href="#" className="text-primary hover:underline">Sign up</a>
        </p>
      </CardFooter>
    </Card>
  )),
]
