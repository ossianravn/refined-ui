import { useState, type ReactNode } from "react"
import { Button } from "@/refined/ui/button"
import { Field, FieldDescription, FieldLabel, Input } from "@/refined/ui/field"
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
import { Slider } from "@/refined/ui/slider"
import { Switch } from "@/refined/ui/switch"
import { Shell } from "./shell"

const languages = [
  { value: "en", label: "English" },
  { value: "da", label: "Dansk" },
  { value: "de", label: "Deutsch" },
]

const depots = [
  { value: "north", label: "North quay" },
  { value: "central", label: "Central" },
  { value: "airport", label: "Airport" },
  { value: "south", label: "South harbour" },
]

const rowClass =
  "grid gap-x-8 gap-y-3 border-b border-line py-5 sm:grid-cols-[17rem_1fr] sm:items-center"

function Row({
  id,
  label,
  description,
  children,
}: {
  id: string
  label: string
  description?: string
  children: ReactNode
}) {
  return (
    <div className={rowClass}>
      <div className="flex flex-col">
        <span id={id}>{label}</span>
        {description ? <span className="text-small text-muted-foreground">{description}</span> : null}
      </div>
      <div>{children}</div>
    </div>
  )
}

function Options({
  items,
  labelledBy,
  defaultValue,
  name,
  className,
}: {
  items: { value: string; label: string }[]
  labelledBy: string
  defaultValue: string
  name: string
  className: string
}) {
  return (
    <Select items={items} defaultValue={defaultValue} name={name}>
      <SelectTrigger aria-labelledby={labelledBy} className={className}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function Settings() {
  const [stops, setStops] = useState(24)

  return (
    <Shell page="settings">
      <form
        className="flex max-w-[44rem] flex-col"
        onSubmit={(event) => event.preventDefault()}
      >
        <h1 className="text-title border-b border-line pb-5">Workspace</h1>

        <Field name="workspace" className={`${rowClass} gap-y-3`}>
          <div className="flex flex-col">
            <FieldLabel>Workspace name</FieldLabel>
            <FieldDescription>Shown on labels and in notifications.</FieldDescription>
          </div>
          <Input defaultValue="Dispatch Nordhavn" autoComplete="off" className="w-60" />
        </Field>
        <Row id="set-depot" label="Default depot" description="New routes start here.">
          <Options items={depots} labelledBy="set-depot" defaultValue="central" name="depot" className="w-40" />
        </Row>
        <Row id="set-language" label="Language">
          <Options items={languages} labelledBy="set-language" defaultValue="en" name="language" className="w-32" />
        </Row>
        <Row id="set-theme" label="Appearance">
          <SegmentedControl aria-labelledby="set-theme" defaultValue="system" name="theme">
            <SegmentedControlItem value="system">System</SegmentedControlItem>
            <SegmentedControlItem value="light">Light</SegmentedControlItem>
            <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
          </SegmentedControl>
        </Row>
        <Row id="set-distance" label="Distance">
          <SegmentedControl aria-labelledby="set-distance" defaultValue="km" name="distance">
            <SegmentedControlItem value="km">Kilometres</SegmentedControlItem>
            <SegmentedControlItem value="mi">Miles</SegmentedControlItem>
          </SegmentedControl>
        </Row>
        <Row id="set-delays" label="Delays" description="Tell me when a route runs late.">
          <Switch aria-labelledby="set-delays" name="delays" defaultChecked />
        </Row>
        <Row id="set-summary" label="Weekly summary" description="An email every Monday morning.">
          <Switch aria-labelledby="set-summary" name="summary" />
        </Row>
        <Row id="set-stops" label="Stops per route" description="The most a planned route may hold.">
          <div className="flex items-center gap-4">
            <Slider
              aria-labelledby="set-stops"
              thumbLabel="Stops per route"
              min={8}
              max={60}
              value={stops}
              onValueChange={(value) => setStops(Number(value))}
              className="w-56"
            />
            <output className="w-6 text-end text-foreground-soft tabular-nums">{stops}</output>
          </div>
        </Row>

        <div className="flex gap-2 pt-6">
          <Button variant="primary" size="lg" type="submit">
            Save changes
          </Button>
          <Button size="lg" type="reset">
            Discard
          </Button>
        </div>
      </form>
    </Shell>
  )
}

export { Settings }
