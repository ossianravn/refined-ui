import { useId } from "react"

const WIDTH = 600
const HEIGHT = 200

function smoothPath(samples: number[]) {
  const step = WIDTH / (samples.length - 1)
  const at = (index: number) => {
    const clamped = Math.min(Math.max(index, 0), samples.length - 1)
    return [clamped * step, samples[clamped] ?? 0] as const
  }
  let d = `M${at(0)[0]} ${at(0)[1]}`
  for (let i = 0; i < samples.length - 1; i++) {
    const [x0, y0] = at(i - 1)
    const [x1, y1] = at(i)
    const [x2, y2] = at(i + 1)
    const [x3, y3] = at(i + 2)
    d += ` C${(x1 + (x2 - x0) / 6).toFixed(1)} ${(y1 + (y2 - y0) / 6).toFixed(1)} ${(x2 - (x3 - x1) / 6).toFixed(1)} ${(y2 - (y3 - y1) / 6).toFixed(1)} ${x2.toFixed(1)} ${y2}`
  }
  return d
}

type AreaChartProps = {
  /** Samples in a 0–200 space where a smaller number sits higher. */
  samples: number[]
  marks: string[]
  label: string
}

/** One series as a thin line over a fill that fades out. A drawing for the specimen, not a chart engine. */
function AreaChart({ samples, marks, label }: AreaChartProps) {
  const id = useId()
  const line = smoothPath(samples)
  return (
    <figure aria-label={label} className="flex flex-col">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        fill="none"
        aria-hidden
        className="h-52 w-full text-primary"
      >
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.22" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={`${line} L${WIDTH} ${HEIGHT} L0 ${HEIGHT} Z`} fill={`url(#${id})`} />
        <path d={line} stroke="currentColor" strokeWidth={1.25} vectorEffect="non-scaling-stroke" />
      </svg>
      <figcaption className="text-caption flex justify-between border-t border-line px-6 pt-2.5 text-muted-foreground">
        {marks.map((mark) => (
          <span key={mark}>{mark}</span>
        ))}
      </figcaption>
    </figure>
  )
}

export { AreaChart }
