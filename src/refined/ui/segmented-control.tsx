import {
  SegmentedControl as SegmentedControlPrimitive,
  SegmentedControlIndicator,
  SegmentedControlItem as SegmentedControlItemPrimitive,
} from "@ui-sdk/react/segmented-control"
import type { ComponentProps, ReactNode } from "react"
import { cn } from "@/refined/lib/utils"

type SegmentedControlProps = Omit<
  ComponentProps<typeof SegmentedControlPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: ReactNode
}

/** Two to four short choices in a tinted track. A raised chip slides behind the chosen one. */
function SegmentedControl({ className, children, ...props }: SegmentedControlProps) {
  return (
    <SegmentedControlPrimitive
      className={cn(
        "relative isolate inline-flex rounded-control bg-fill p-0.5",
        className,
      )}
      {...props}
    >
      <SegmentedControlIndicator className="absolute top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) -z-10 h-(--segmented-control-indicator-height) w-(--segmented-control-indicator-width) rounded-[calc(var(--radius-control)-2px)] bg-raised shadow-raised transition-[top,left,width,height] duration-200 ease-out not-data-visible:hidden data-[activation-direction=none]:transition-none motion-reduce:transition-none" />
      {children}
    </SegmentedControlPrimitive>
  )
}

type SegmentedControlItemProps = Omit<
  ComponentProps<typeof SegmentedControlItemPrimitive>,
  "className" | "children"
> & { className?: string; children?: ReactNode }

function SegmentedControlItem({ className, children, ...props }: SegmentedControlItemProps) {
  return (
    <SegmentedControlItemPrimitive
      className={cn(
        "text-small inline-flex h-[calc(var(--control-height)-4px)] items-center justify-center gap-1.5 rounded-[calc(var(--radius-control)-2px)] px-3 whitespace-nowrap text-muted-foreground outline-ring transition-colors duration-150 select-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-1 data-checked:text-foreground data-disabled:opacity-45 [&_svg]:size-4",
        className,
      )}
      {...props}
    >
      {children}
    </SegmentedControlItemPrimitive>
  )
}

export { SegmentedControl, SegmentedControlItem }
