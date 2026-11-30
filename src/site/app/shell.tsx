import {
  BellIcon,
  BookmarkIcon,
  CircleCheckIcon,
  HouseIcon,
  PackageIcon,
  ReceiptTextIcon,
  RouteIcon,
  SearchIcon,
  SettingsIcon,
  UsersIcon,
  WarehouseIcon,
  type LucideIcon,
} from "lucide-react"
import { useEffect, useState, type ReactNode } from "react"
import { cn } from "@/refined/lib/utils"
import { Badge } from "@/refined/ui/badge"
import { Button } from "@/refined/ui/button"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/refined/ui/segmented-control"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/refined/ui/select"

const tints = [
  { value: "indigo", label: "Indigo" },
  { value: "forest", label: "Forest" },
  { value: "clay", label: "Clay" },
  { value: "ink", label: "Ink" },
]

const typefaces = [
  { value: "hanken", label: "Hanken Grotesk" },
  { value: "clear-coast", label: "Clear Coast" },
  { value: "inter-tight", label: "Inter Tight" },
]

type Look = { tint: string; type: string; appearance: string }
const defaultLook: Look = { tint: "indigo", type: "hanken", appearance: "light" }

/** The specimen's look survives a move between its pages, and resets with the browser tab. */
function useLook() {
  const [look, setLook] = useState(defaultLook)
  useEffect(() => {
    const saved = sessionStorage.getItem("refined-look")
    if (saved) setLook({ ...defaultLook, ...(JSON.parse(saved) as Partial<Look>) })
  }, [])
  const update = (patch: Partial<Look>) => {
    const next = { ...look, ...patch }
    setLook(next)
    sessionStorage.setItem("refined-look", JSON.stringify(next))
  }
  return [look, update] as const
}

function LookSelect({
  label,
  id,
  items,
  value,
  onChange,
}: {
  label: string
  id: string
  items: { value: string; label: string }[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="flex items-center gap-3">
      <span id={id} className="text-muted-foreground max-sm:sr-only">
        {label}
      </span>
      <Select
        items={items}
        value={value}
        onValueChange={(next) => {
          if (typeof next === "string") onChange(next)
        }}
      >
        <SelectTrigger variant="inline" aria-labelledby={id}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent align="end">
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function Mark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-6 shrink-0 items-center justify-center rounded-badge bg-foreground text-background",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" fill="none" className="size-4">
        <path d="M4 18a8 8 0 0 1 16 0" stroke="currentColor" strokeWidth={2} />
        <circle cx="17.6" cy="12.4" r="2.4" fill="currentColor" />
      </svg>
    </span>
  )
}

function NavItem({
  icon: Icon,
  href = "#",
  current,
  trailing,
  children,
}: {
  icon: LucideIcon
  href?: string
  current?: boolean
  trailing?: ReactNode
  children: ReactNode
}) {
  return (
    <a
      href={href}
      aria-current={current ? "page" : undefined}
      className="flex h-[max(1.875rem,var(--control-height))] items-center gap-2.5 rounded-control px-3 text-foreground-soft outline-ring transition-colors duration-150 hover:bg-fill focus-visible:outline-2 aria-[current=page]:bg-fill aria-[current=page]:text-foreground"
    >
      <Icon aria-hidden strokeWidth={1.5} className="size-4 shrink-0 text-muted-foreground" />
      <span className="flex-1 truncate">{children}</span>
      {trailing}
    </a>
  )
}

function Sidebar({ page }: { page: "home" | "settings" }) {
  return (
    <nav
      aria-label="Main"
      className="hidden w-[13.75rem] shrink-0 flex-col gap-5 border-e border-line bg-panel px-3 py-3 lg:flex"
    >
      <div className="flex h-8 items-center gap-2.5 px-3">
        <Mark />
        <span className="flex-1 text-foreground">Dispatch</span>
        <Badge variant="solid">Pro</Badge>
      </div>
      <div className="flex flex-col gap-0.5">
        <NavItem icon={HouseIcon} href="/" current={page === "home"}>
          Home
        </NavItem>
        <NavItem icon={CircleCheckIcon} trailing={<span className="text-caption text-muted-foreground">11</span>}>
          Tasks
        </NavItem>
      </div>
      <div className="flex flex-col gap-0.5 border-t border-line pt-4">
        <NavItem icon={RouteIcon}>Routes</NavItem>
        <NavItem icon={PackageIcon}>Parcels</NavItem>
        <NavItem icon={UsersIcon}>Drivers</NavItem>
        <NavItem icon={WarehouseIcon}>Depots</NavItem>
        <NavItem icon={ReceiptTextIcon}>Invoices</NavItem>
      </div>
      <div className="flex flex-col gap-0.5 border-t border-line pt-4">
        <span className="text-label px-3 pb-1">Pinned</span>
        <NavItem icon={BookmarkIcon}>Harbour loop</NavItem>
        <NavItem icon={BookmarkIcon}>Late deliveries</NavItem>
      </div>
      <div className="mt-auto flex flex-col gap-0.5">
        <NavItem icon={SettingsIcon} href="/settings" current={page === "settings"}>
          Settings
        </NavItem>
      </div>
    </nav>
  )
}

function Shell({ page, children }: { page: "home" | "settings"; children: ReactNode }) {
  const [look, setLook] = useLook()

  return (
    <div
      data-tint={look.tint}
      data-type={look.type}
      className={cn(look.appearance, "flex min-h-dvh flex-col bg-background font-sans text-foreground")}
    >
      <div
        data-surface="inverse"
        className="flex min-h-14 flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 sm:px-6"
      >
        <span>Refined UI</span>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <LookSelect label="Tint" id="look-tint" items={tints} value={look.tint} onChange={(tint) => setLook({ tint })} />
          <LookSelect label="Type" id="look-type" items={typefaces} value={look.type} onChange={(type) => setLook({ type })} />
          <SegmentedControl
            aria-label="Appearance"
            value={look.appearance}
            onValueChange={(next) => {
              if (typeof next === "string") setLook({ appearance: next })
            }}
          >
            <SegmentedControlItem value="light">Light</SegmentedControlItem>
            <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
          </SegmentedControl>
        </div>
      </div>
      <div className="flex flex-1">
        <Sidebar page={page} />
        {/* One column holds the bar and the page, so their left and right edges are the same lines. */}
        <div className="flex min-w-0 flex-1 flex-col px-4 sm:px-6">
          <header className="mx-auto flex h-14 w-full max-w-[60.5rem] items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-muted-foreground">
              <Mark className="lg:hidden" />
              <SearchIcon aria-hidden strokeWidth={1.5} className="size-4 max-lg:hidden" />
              <span className="max-lg:text-foreground">
                <span className="lg:hidden">Dispatch</span>
                <span className="max-lg:hidden">Search for anything</span>
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" aria-label="Search" className="lg:hidden">
                <SearchIcon aria-hidden strokeWidth={1.5} />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Notifications">
                <BellIcon aria-hidden strokeWidth={1.5} />
              </Button>
              <a
                href="/settings"
                aria-label="Settings"
                className="inline-flex size-(--control-height) items-center justify-center rounded-full text-foreground-soft outline-ring hover:bg-fill focus-visible:outline-2 lg:hidden"
              >
                <SettingsIcon aria-hidden strokeWidth={1.5} className="size-4" />
              </a>
              <span
                aria-label="Maren Koch"
                role="img"
                className="text-caption ms-2 flex size-8 items-center justify-center rounded-full bg-primary-soft text-primary-text"
              >
                MK
              </span>
            </div>
          </header>
          <main className="mx-auto w-full max-w-[60.5rem] flex-1 pt-6 pb-16">{children}</main>
        </div>
      </div>
    </div>
  )
}

export { Shell }
