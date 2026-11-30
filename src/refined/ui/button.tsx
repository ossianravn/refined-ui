import { Button as ButtonPrimitive } from "@ui-sdk/react/button"
import type { ComponentProps } from "react"
import { cn } from "@/refined/lib/utils"

const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary: "bg-secondary text-foreground-soft hover:bg-fill-strong",
  outline: "text-foreground-soft inset-ring inset-ring-input hover:bg-fill",
  ghost: "text-foreground-soft hover:bg-fill",
} as const

const sizes = {
  default: "h-(--control-height) px-4",
  lg: "h-(--field-height) px-5",
  icon: "size-(--control-height)",
} as const

type ButtonProps = Omit<ComponentProps<typeof ButtonPrimitive>, "className"> & {
  className?: string
  variant?: keyof typeof variants
  size?: keyof typeof sizes
}

/** A pill. Put an icon before the label and the start padding tightens to match it. */
function Button({
  className,
  variant = "secondary",
  size = "default",
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-variant={variant}
      data-size={size}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full whitespace-nowrap outline-ring transition-[background-color,scale] duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.97] data-disabled:pointer-events-none data-disabled:opacity-45 has-[>svg:first-child]:ps-3 [&_svg]:size-4 [&_svg]:shrink-0",
        variants[variant],
        sizes[size],
        size === "icon" && "px-0 has-[>svg:first-child]:ps-0",
        className,
      )}
      {...props}
    />
  )
}

export { Button }
export type { ButtonProps }
