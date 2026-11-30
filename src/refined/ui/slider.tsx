import {
  Slider as SliderPrimitive,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@ui-sdk/react/slider"
import type { ComponentProps } from "react"
import { cn } from "@/refined/lib/utils"

type SliderProps = Omit<ComponentProps<typeof SliderPrimitive>, "className"> & {
  className?: string
  /** Names the thumb for screen readers when no Field label does. */
  thumbLabel?: string
}

function Slider({ className, thumbLabel, ...props }: SliderProps) {
  return (
    <SliderPrimitive className={cn("w-full", className)} {...props}>
      <SliderControl className="flex h-5 items-center data-disabled:opacity-45">
        <SliderTrack className="relative h-1 w-full rounded-full bg-fill-strong">
          <SliderIndicator className="h-full rounded-full bg-primary" />
          <SliderThumb
            aria-label={thumbLabel}
            className="size-4 rounded-full bg-white shadow-raised inset-ring inset-ring-input outline-ring transition-[scale] duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 data-dragging:scale-110"
          />
        </SliderTrack>
      </SliderControl>
    </SliderPrimitive>
  )
}

export { Slider }
