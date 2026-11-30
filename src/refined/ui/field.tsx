import {
  Field as FieldPrimitive,
  FieldDescription as FieldDescriptionPrimitive,
  FieldLabel as FieldLabelPrimitive,
} from "@ui-sdk/react/field"
import { Input as InputPrimitive } from "@ui-sdk/react/input"
import type { ComponentProps } from "react"
import { cn } from "@/refined/lib/utils"

type WithClassName<T> = Omit<T, "className"> & { className?: string }

function Field({ className, ...props }: WithClassName<ComponentProps<typeof FieldPrimitive>>) {
  return <FieldPrimitive className={cn("flex flex-col gap-1.5", className)} {...props} />
}

function FieldLabel({
  className,
  ...props
}: WithClassName<ComponentProps<typeof FieldLabelPrimitive>>) {
  return <FieldLabelPrimitive className={cn("text-foreground", className)} {...props} />
}

function FieldDescription({
  className,
  ...props
}: WithClassName<ComponentProps<typeof FieldDescriptionPrimitive>>) {
  return (
    <FieldDescriptionPrimitive
      className={cn("text-small text-muted-foreground", className)}
      {...props}
    />
  )
}

function Input({ className, ...props }: WithClassName<ComponentProps<typeof InputPrimitive>>) {
  return (
    <InputPrimitive
      className={cn(
        "h-(--field-height) w-full rounded-control bg-panel px-3 text-foreground inset-ring inset-ring-input outline-ring transition-shadow duration-150 placeholder:text-subtle-foreground hover:inset-ring-subtle-foreground focus-visible:outline-2 focus-visible:outline-offset-0 data-disabled:opacity-45",
        className,
      )}
      {...props}
    />
  )
}

export { Field, FieldDescription, FieldLabel, Input }
