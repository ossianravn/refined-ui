import type { ComponentProps } from "react"
import { cn } from "@/refined/lib/utils"

type AmountProps = Omit<ComponentProps<"span">, "children"> & {
  value: number
  /** A currency code such as "EUR", or leave out for a plain number. */
  currency?: string
  locale?: string
  /** Colours the amount by its sign: positive in the positive colour, negative left in the ink. */
  signed?: boolean
}

/**
 * A number set as a figure: tabular digits, and the decimals raised and smaller so the whole part reads first.
 * Screen readers get the plain formatted value.
 */
function Amount({ value, currency, locale = "en-US", signed, className, ...props }: AmountProps) {
  const format = new Intl.NumberFormat(locale, {
    style: currency ? "currency" : "decimal",
    currency,
    minimumFractionDigits: currency ? 2 : 0,
    maximumFractionDigits: 2,
  })
  const parts = format.formatToParts(Math.abs(value))
  const whole = parts
    .filter((part) => part.type !== "decimal" && part.type !== "fraction")
    .map((part) => part.value)
    .join("")
  const fraction = parts.find((part) => part.type === "fraction")?.value
  const sign = value < 0 ? "−" : ""

  return (
    <span
      data-slot="amount"
      className={cn(
        "whitespace-nowrap tabular-nums",
        signed && value > 0 && "text-positive",
        className,
      )}
      {...props}
    >
      <span className="sr-only">{format.format(value)}</span>
      <span aria-hidden>
        {sign}
        {whole}
        {fraction ? (
          <span className="relative -top-[0.22em] ms-[0.04em] text-[0.72em]">.{fraction}</span>
        ) : null}
      </span>
    </span>
  )
}

export { Amount }
