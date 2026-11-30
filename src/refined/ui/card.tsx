import type { ComponentProps } from "react"
import { cn } from "@/refined/lib/utils"

/** A white block with a hairline edge. It has no shadow; depth is for things that float. */
function Card({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      data-slot="card"
      className={cn("rounded-card border border-line bg-card text-card-foreground", className)}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: ComponentProps<"header">) {
  return (
    <header
      data-slot="card-header"
      className={cn("flex min-h-8 items-center justify-between gap-4", className)}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: ComponentProps<"h2">) {
  return <h2 data-slot="card-title" className={cn("text-foreground-soft", className)} {...props} />
}

export { Card, CardHeader, CardTitle }
