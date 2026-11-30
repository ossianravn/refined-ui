import { Switch as SwitchPrimitive, SwitchThumb } from "@ui-sdk/react/switch"
import type { ComponentProps } from "react"
import { cn } from "@/refined/lib/utils"

type SwitchProps = Omit<ComponentProps<typeof SwitchPrimitive>, "className"> & {
  className?: string
}

function Switch({ className, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive
      className={cn(
        "inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-fill-strong p-0.5 inset-ring inset-ring-input outline-ring transition-[background-color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 data-checked:bg-primary data-checked:inset-ring-primary data-disabled:opacity-45",
        className,
      )}
      {...props}
    >
      <SwitchThumb className="size-4 rounded-full bg-white shadow-raised transition-[translate] duration-200 ease-out data-checked:translate-x-4 motion-reduce:transition-none rtl:data-checked:-translate-x-4" />
    </SwitchPrimitive>
  )
}

export { Switch }
