import {
  Select,
  SelectContent as SelectContentPrimitive,
  SelectItem as SelectItemPrimitive,
  SelectItemIndicator,
  SelectTrigger as SelectTriggerPrimitive,
  SelectValue,
} from "@ui-sdk/react/select"
import { CheckIcon, ChevronDownIcon } from "lucide-react"
import type { ComponentProps, ReactNode } from "react"
import { cn } from "@/refined/lib/utils"

type WithClassName<T> = Omit<T, "className" | "children"> & {
  className?: string
  children?: ReactNode
}

type SelectTriggerProps = WithClassName<ComponentProps<typeof SelectTriggerPrimitive>> & {
  /** `field` is a bordered box for forms; `inline` is bare text with a chevron, for a toolbar or a card header. */
  variant?: "field" | "inline"
}

function SelectTrigger({ className, variant = "field", children, ...props }: SelectTriggerProps) {
  return (
    <SelectTriggerPrimitive
      data-variant={variant}
      className={cn(
        "group/trigger inline-flex items-center justify-between gap-2 text-left whitespace-nowrap text-foreground-soft outline-ring transition-[background-color,box-shadow] duration-150 focus-visible:outline-2 data-disabled:opacity-45 data-placeholder:text-subtle-foreground",
        variant === "field"
          ? "h-(--field-height) rounded-control bg-panel ps-3 pe-2.5 inset-ring inset-ring-input hover:inset-ring-subtle-foreground focus-visible:outline-offset-0 data-open:inset-ring-subtle-foreground"
          : "h-(--control-height) rounded-control px-2 -mx-2 hover:bg-fill focus-visible:outline-offset-0 data-open:bg-fill",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronDownIcon
        aria-hidden
        strokeWidth={1.75}
        className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-open/trigger:rotate-180"
      />
    </SelectTriggerPrimitive>
  )
}

function SelectContent({
  className,
  ...props
}: WithClassName<ComponentProps<typeof SelectContentPrimitive>>) {
  return (
    <SelectContentPrimitive
      data-surface="base"
      sideOffset={6}
      className={cn(
        "max-h-(--available-height) min-w-[max(var(--anchor-width),9rem)] origin-(--transform-origin) overflow-y-auto rounded-card border-0 bg-popover p-1 text-popover-foreground shadow-popover outline-none transition-[opacity,scale] duration-150 data-ending-style:opacity-0 data-starting-style:scale-[0.97] data-starting-style:opacity-0 motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  )
}

function SelectItem({
  className,
  children,
  ...props
}: WithClassName<ComponentProps<typeof SelectItemPrimitive>>) {
  return (
    <SelectItemPrimitive
      className={cn(
        "flex h-8 items-center justify-between gap-6 rounded-control px-2.5 whitespace-nowrap text-foreground-soft outline-none select-none data-disabled:opacity-45 data-highlighted:bg-fill data-selected:text-foreground",
        className,
      )}
      {...props}
    >
      {children}
      <SelectItemIndicator className="text-primary-text">
        <CheckIcon aria-hidden strokeWidth={2} className="size-4" />
      </SelectItemIndicator>
    </SelectItemPrimitive>
  )
}

export { Select, SelectContent, SelectItem, SelectTrigger, SelectValue }
