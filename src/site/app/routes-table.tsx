import { useState } from "react"
import { Amount } from "@/refined/ui/amount"
import { Badge } from "@/refined/ui/badge"
import { Checkbox } from "@/refined/ui/checkbox"

const routes = [
  { id: "r-2041", date: "Nov 30", name: "Harbour loop", depot: "North quay", stops: 42, driver: "Ilse Brandt", amount: 2180.4, status: null },
  { id: "r-2040", date: "Nov 30", name: "Old town east", depot: "Central", stops: 37, driver: "Tomas Riedel", amount: 1964.0, status: "Delayed" },
  { id: "r-2039", date: "Nov 30", name: "Airport freight", depot: "Airport", stops: 12, driver: "Nadia Okafor", amount: 5810.16, status: null },
  { id: "r-2038", date: "Nov 29", name: "University quarter", depot: "Central", stops: 58, driver: "Jonas Lindqvist", amount: 2437.93, status: null },
  { id: "r-2037", date: "Nov 29", name: "Refund: missed pickup", depot: "North quay", stops: 1, driver: "Ilse Brandt", amount: -750, status: "Refunded" },
  { id: "r-2036", date: "Nov 29", name: "Riverside and docks", depot: "North quay", stops: 44, driver: "Amira Haddad", amount: 2214.06, status: null },
] as const

const cell = "h-(--row-height) px-3 first:ps-6 last:pe-6"
const head = "text-caption h-10 px-3 text-start font-normal text-muted-foreground first:ps-6 last:pe-6"

function RoutesTable() {
  const [selected, setSelected] = useState<string[]>([])
  const all = selected.length === routes.length
  const toggle = (id: string, on: boolean) =>
    setSelected((current) => (on ? [...current, id] : current.filter((item) => item !== id)))

  return (
    <table className="w-full table-fixed border-collapse">
      <thead>
        <tr className="border-y border-line">
          <th scope="col" className={`${head} w-[3.75rem]`}>
            <Checkbox
              aria-label="Select all routes"
              checked={all ? true : selected.length > 0 ? "indeterminate" : false}
              onCheckedChange={(next) => setSelected(next === true ? routes.map((route) => route.id) : [])}
            />
          </th>
          <th scope="col" className={`${head} w-[4.5rem] max-sm:hidden`}>
            Date
          </th>
          <th scope="col" className={head}>
            Route
          </th>
          <th scope="col" className={`${head} w-32 max-md:hidden`}>
            Depot
          </th>
          <th scope="col" className={`${head} w-16 text-end max-md:hidden`}>
            Stops
          </th>
          <th scope="col" className={`${head} w-40 max-lg:hidden`}>
            Driver
          </th>
          <th scope="col" className={`${head} w-[7.5rem] text-end`}>
            Amount
          </th>
        </tr>
      </thead>
      <tbody>
        {routes.map((route) => (
          <tr
            key={route.id}
            data-selected={selected.includes(route.id) ? "" : undefined}
            className="border-b border-line transition-colors duration-150 last:border-b-0 hover:bg-panel data-selected:bg-primary-soft"
          >
            <td className={cell}>
              <Checkbox
                aria-label={`Select ${route.name}`}
                checked={selected.includes(route.id)}
                onCheckedChange={(next) => toggle(route.id, next === true)}
              />
            </td>
            <td className={`${cell} text-small whitespace-nowrap text-muted-foreground max-sm:hidden`}>
              {route.date}
            </td>
            <td className={cell}>
              <span className="flex min-w-0 items-center gap-2.5">
                <span className="flex min-w-0 flex-col gap-0.5 leading-tight">
                  <span className="truncate text-foreground">{route.name}</span>
                  <span className="text-caption flex items-center gap-2 text-muted-foreground sm:hidden">
                    {route.date}
                    {route.status ? (
                      <Badge variant={route.status === "Delayed" ? "negative" : "neutral"}>
                        {route.status}
                      </Badge>
                    ) : null}
                  </span>
                </span>
                {route.status ? (
                  <Badge
                    variant={route.status === "Delayed" ? "negative" : "neutral"}
                    className="max-sm:hidden"
                  >
                    {route.status}
                  </Badge>
                ) : null}
              </span>
            </td>
            <td className={`${cell} text-small text-muted-foreground max-md:hidden`}>{route.depot}</td>
            <td className={`${cell} text-small text-end text-muted-foreground tabular-nums max-md:hidden`}>
              {route.stops}
            </td>
            <td className={`${cell} text-small text-muted-foreground max-lg:hidden`}>{route.driver}</td>
            <td className={`${cell} text-end`}>
              <Amount value={route.amount} currency="EUR" />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export { RoutesTable }
