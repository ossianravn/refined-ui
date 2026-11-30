import type { ComponentProps } from "react"
import { cn } from "@/refined/lib/utils"

const variants = {
  neutral: "bg-fill text-muted-foreground",
  solid: "bg-foreground text-background",
  positive: "text-positive inset-ring inset-ring-positive/30",
  negative: "text-negative inset-ring inset-ring-negative/30",
} as const

type BadgeProps = ComponentProps<"span"> & { variant?: keyof typeof variants }

function Badge({ variant = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      data-variant={variant}
      className={cn(
        "text-caption inline-flex h-5 shrink-0 items-center rounded-badge px-1.5 whitespace-nowrap",
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}

export { Badge }
