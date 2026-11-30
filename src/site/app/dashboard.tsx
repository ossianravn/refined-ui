import {
  ArrowDownRightIcon,
  ArrowUpRightIcon,
  ChartLineIcon,
  DownloadIcon,
  PlusIcon,
  PrinterIcon,
  SlidersHorizontalIcon,
  Table2Icon,
  UploadIcon,
  UserPlusIcon,
} from "lucide-react"
import { Amount } from "@/refined/ui/amount"
import { Button } from "@/refined/ui/button"
import { Card, CardHeader, CardTitle } from "@/refined/ui/card"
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
import { AreaChart } from "./area-chart"
import { RoutesTable } from "./routes-table"
import { Shell } from "./shell"

const periods = [
  { value: "7", label: "Last 7 days" },
  { value: "30", label: "Last 30 days" },
  { value: "90", label: "Last 90 days" },
]

const depots = [
  { code: "NQ", name: "North quay", routes: 18, amount: 512_380.4 },
  { code: "CE", name: "Central", routes: 24, amount: 448_902.11 },
  { code: "AP", name: "Airport", routes: 6, amount: 201_117.75 },
  { code: "SH", name: "South harbour", routes: 9, amount: 122_506.16 },
  { code: "WY", name: "West yard", routes: 4, amount: 58_240.9 },
]

const revenue = [150, 142, 148, 131, 136, 118, 122, 104, 96, 101, 84, 92, 71, 76, 58, 66, 49, 37]

function Dashboard() {
  return (
    <Shell page="home">
      <div className="flex flex-col gap-6">
        <h1 className="text-title">Good morning, Maren</h1>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="primary">
            <PlusIcon aria-hidden />
            New route
          </Button>
          <Button>
            <UserPlusIcon aria-hidden />
            Assign
          </Button>
          <Button>
            <UploadIcon aria-hidden />
            Import
          </Button>
          <Button>
            <DownloadIcon aria-hidden />
            Export
          </Button>
          <Button className="max-sm:hidden">
            <PrinterIcon aria-hidden />
            Print labels
          </Button>
          <Button variant="outline" className="ms-auto max-md:hidden">
            <SlidersHorizontalIcon aria-hidden />
            Customize
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="flex flex-col pt-5">
            <div className="flex flex-col gap-1 px-6 pb-4">
              <CardHeader>
                <CardTitle>Revenue</CardTitle>
                <SegmentedControl aria-label="View" defaultValue="chart">
                  <SegmentedControlItem value="chart" aria-label="Chart" className="px-2">
                    <ChartLineIcon aria-hidden strokeWidth={1.5} />
                  </SegmentedControlItem>
                  <SegmentedControlItem value="table" aria-label="Table" className="px-2">
                    <Table2Icon aria-hidden strokeWidth={1.5} />
                  </SegmentedControlItem>
                </SegmentedControl>
              </CardHeader>
              <Amount value={1_284_906.42} currency="EUR" className="text-figure" />
              <div className="flex flex-wrap items-center justify-between gap-x-4">
                <Select items={periods} defaultValue="30">
                  <SelectTrigger variant="inline" aria-label="Period">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {periods.map((period) => (
                      <SelectItem key={period.value} value={period.value}>
                        {period.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="flex gap-4 tracking-[-0.03em] text-foreground-soft tabular-nums">
                  <span className="flex items-center gap-1">
                    <ArrowUpRightIcon aria-label="In" strokeWidth={1.5} className="size-4 text-positive" />
                    €412K
                  </span>
                  <span className="flex items-center gap-1">
                    <ArrowDownRightIcon aria-label="Out" strokeWidth={1.5} className="size-4 text-negative" />
                    −€96K
                  </span>
                </p>
              </div>
            </div>
            <div className="mt-auto pb-3">
              <AreaChart
                samples={revenue}
                marks={["Nov 5", "Nov 10", "Nov 15", "Nov 20", "Nov 25"]}
                label="Revenue over the last 30 days"
              />
            </div>
          </Card>

          <Card className="flex flex-col px-6 pt-5 pb-3">
            <CardHeader>
              <CardTitle>Depots</CardTitle>
              <Button variant="ghost" size="icon" aria-label="Add depot" className="-me-2">
                <PlusIcon aria-hidden strokeWidth={1.5} />
              </Button>
            </CardHeader>
            <ul className="flex flex-col pt-2">
              {depots.map((depot) => (
                <li
                  key={depot.code}
                  className="flex h-(--row-height) items-center gap-3 border-b border-line last:border-b-0"
                >
                  <span
                    aria-hidden
                    className="text-caption flex size-8 shrink-0 items-center justify-center rounded-full bg-fill text-muted-foreground"
                  >
                    {depot.code}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col leading-tight">
                    <span className="truncate">{depot.name}</span>
                  </span>
                  <span className="text-small text-muted-foreground max-sm:hidden">
                    {depot.routes} routes
                  </span>
                  <Amount value={depot.amount} currency="EUR" className="w-32 text-end" />
                </li>
              ))}
            </ul>
            <a
              href="#"
              className="mt-auto inline-flex h-10 items-center self-start rounded-control text-primary-text outline-ring hover:underline focus-visible:outline-2"
            >
              View all depots
            </a>
          </Card>
        </div>

        <Card className="flex flex-col pt-5">
          <CardHeader className="px-6 pb-4">
            <CardTitle>Recent routes</CardTitle>
            <Button>
              <DownloadIcon aria-hidden />
              Export all
            </Button>
          </CardHeader>
          <RoutesTable />
        </Card>
      </div>
    </Shell>
  )
}

export { Dashboard }
