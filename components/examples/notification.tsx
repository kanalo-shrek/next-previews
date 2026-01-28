import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { preview } from "@/lib/next-previews"
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from "lucide-react"

type NotificationType = "success" | "error" | "warning" | "info"

interface NotificationProps {
  type: NotificationType
  title: string
  message: string
  dismissible?: boolean
}

const icons: Record<NotificationType, React.ReactNode> = {
  success: <CheckCircle className="h-5 w-5 text-green-500" />,
  error: <AlertCircle className="h-5 w-5 text-red-500" />,
  warning: <AlertTriangle className="h-5 w-5 text-yellow-500" />,
  info: <Info className="h-5 w-5 text-blue-500" />,
}

const styles: Record<NotificationType, string> = {
  success: "border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950",
  error: "border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950",
  warning: "border-yellow-200 bg-yellow-50 dark:border-yellow-900 dark:bg-yellow-950",
  info: "border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950",
}

export function Notification({ type, title, message, dismissible = true }: NotificationProps) {
  return (
    <Card className={`w-[380px] ${styles[type]}`}>
      <CardContent className="flex gap-3 p-4">
        <div className="flex-shrink-0 mt-0.5">{icons[type]}</div>
        <div className="flex-1 space-y-1">
          <p className="text-sm font-medium">{title}</p>
          <p className="text-sm text-muted-foreground">{message}</p>
        </div>
        {dismissible && (
          <Button variant="ghost" size="icon" className="h-6 w-6 flex-shrink-0">
            <X className="h-4 w-4" />
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

export const previews = [
  preview("Success", () => (
    <Notification
      type="success"
      title="Changes saved"
      message="Your preferences have been updated successfully."
    />
  )),

  preview("Error", () => (
    <Notification
      type="error"
      title="Something went wrong"
      message="There was an error processing your request. Please try again."
    />
  )),

  preview("Warning", () => (
    <Notification
      type="warning"
      title="Storage almost full"
      message="You've used 90% of your storage. Consider upgrading your plan."
    />
  )),

  preview("Info", () => (
    <Notification
      type="info"
      title="New feature available"
      message="Check out our new dark mode support in settings."
    />
  )),

  preview("Stack", () => (
    <div className="flex flex-col gap-3">
      <Notification type="success" title="Deployed" message="Your app is live." />
      <Notification type="info" title="Update" message="New version available." />
      <Notification type="warning" title="Heads up" message="Rate limit approaching." />
    </div>
  )),
]
