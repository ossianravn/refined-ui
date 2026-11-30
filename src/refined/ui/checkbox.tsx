import { Checkbox as CheckboxPrimitive, CheckboxIndicator } from "@ui-sdk/react/checkbox"
import { CheckIcon, MinusIcon } from "lucide-react"
import type { ComponentProps } from "react"
import { cn } from "@/refined/lib/utils"

type CheckboxProps = Omit<ComponentProps<typeof CheckboxPrimitive>, "className" | "children"> & {
  className?: string
}

function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <CheckboxPrimitive
      className={cn(
        "group/checkbox inline-flex size-[1.125rem] shrink-0 items-center justify-center rounded-[0.25rem] bg-card text-primary-foreground inset-ring inset-ring-input outline-ring transition-[background-color,box-shadow] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 data-checked:bg-primary data-checked:inset-ring-primary data-disabled:opacity-45 data-indeterminate:bg-primary data-indeterminate:inset-ring-primary",
        className,
      )}
      {...props}
    >
      <CheckboxIndicator aria-hidden className="flex items-center justify-center">
        <CheckIcon strokeWidth={2.5} className="size-3 group-data-indeterminate/checkbox:hidden" />
        <MinusIcon strokeWidth={2.5} className="hidden size-3 group-data-indeterminate/checkbox:block" />
      </CheckboxIndicator>
    </CheckboxPrimitive>
  )
}

export { Checkbox }
