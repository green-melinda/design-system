import type { Meta, StoryObj } from "@storybook/react-vite";
import { CheckIcon } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";

// Fictional people. Phone numbers use the 555-01xx range, which is reserved
// for fiction, and emails use example.com.
const years = [2024, 2025, 2026] as const;

const members = [
  { id: "014", first: "Maya", last: "Okafor", street: "218 Linden Ave", city: "Columbus", state: "OH", zip: "43215", phone: "(614) 555-0142", email: "maya.okafor@example.com", active: [true, true, true] },
  { id: "027", first: "Sam", last: "Lee", street: "4 Harbor Ct", city: "Portland", state: "ME", zip: "04101", phone: "(207) 555-0119", email: "sam.lee@example.com", active: [true, true, false] },
  { id: "031", first: "Jo", last: "Alvarez", street: "1190 Mesa Dr", city: "Tucson", state: "AZ", zip: "85719", phone: "(520) 555-0176", email: "jo.alvarez@example.com", active: [false, true, true] },
  { id: "045", first: "Priya", last: "Raman", street: "77 Cedar St, Apt 3", city: "Durham", state: "NC", zip: "27701", phone: "(919) 555-0103", email: "priya.raman@example.com", active: [true, true, true] },
  { id: "052", first: "Dev", last: "Hollis", street: "530 Grand Blvd", city: "Kansas City", state: "MO", zip: "64106", phone: "(816) 555-0188", email: "dev.hollis@example.com", active: [true, false, false] },
  { id: "068", first: "Ana", last: "Kowalski", street: "12 Orchard Ln", city: "Madison", state: "WI", zip: "53703", phone: "(608) 555-0151", email: "ana.kowalski@example.com", active: [false, false, true] },
  { id: "073", first: "Theo", last: "Nakamura", street: "901 Pine St", city: "Seattle", state: "WA", zip: "98101", phone: "(206) 555-0137", email: "theo.nakamura@example.com", active: [true, true, true] },
  { id: "089", first: "Rosa", last: "Bianchi", street: "65 Water St", city: "Providence", state: "RI", zip: "02903", phone: "(401) 555-0164", email: "rosa.bianchi@example.com", active: [true, true, false] },
];

// Active years show a check. Inactive years stay blank on screen, and screen
// readers hear the words in both cases instead of "blank".
function YearCell({ active, year }: { active: boolean; year: number }) {
  return (
    <TableCell className="text-center">
      {active && <CheckIcon aria-hidden className="mx-auto size-4 text-foreground" />}
      <span className="sr-only">{active ? `Active in ${year}` : `Not active in ${year}`}</span>
    </TableCell>
  );
}

// Member number and name stay in view while the address and contact columns
// scroll. Offsets: 0, then 112px (w-28), then 240px (w-28 + w-32).
const pin = {
  id: "left-0 min-w-28 w-28",
  first: "left-28 min-w-32 w-32",
  last: "left-60 min-w-36 w-36",
};

function MemberTable(props: React.ComponentProps<typeof Table>) {
  return (
    <Table caption="Members, with active years 2024 to 2026" {...props}>
      <TableHeader>
        <TableRow>
          <TableHead pinned className={pin.id}>Member #</TableHead>
          <TableHead pinned className={pin.first}>First name</TableHead>
          <TableHead pinned pinnedEdge className={pin.last}>Last name</TableHead>
          <TableHead>Street</TableHead>
          <TableHead>City</TableHead>
          <TableHead>State</TableHead>
          <TableHead>Zip</TableHead>
          <TableHead>Phone</TableHead>
          <TableHead>Email</TableHead>
          {years.map((y) => (
            <TableHead key={y} className="text-center">{y}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {members.map((m) => (
          <TableRow key={m.id}>
            <TableCell pinned className={`${pin.id} tabular-nums`}>{m.id}</TableCell>
            <TableCell pinned className={pin.first}>{m.first}</TableCell>
            <TableCell pinned pinnedEdge className={pin.last}>{m.last}</TableCell>
            <TableCell>{m.street}</TableCell>
            <TableCell>{m.city}</TableCell>
            <TableCell>{m.state}</TableCell>
            <TableCell className="tabular-nums">{m.zip}</TableCell>
            <TableCell className="tabular-nums">{m.phone}</TableCell>
            <TableCell>{m.email}</TableCell>
            {years.map((y, i) => (
              <YearCell key={y} year={y} active={m.active[i]} />
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

const meta = {
  title: "Components/Table",
  component: Table,
  args: { variant: "lines", density: "default" },
  argTypes: {
    variant: { control: "inline-radio", options: ["lines", "striped", "grid"] },
    density: { control: "inline-radio", options: ["default", "compact"] },
  },
  parameters: { layout: "padded" },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Lines: Story = { render: (args) => <MemberTable {...args} /> };

export const Striped: Story = {
  args: { variant: "striped" },
  render: (args) => <MemberTable {...args} />,
};

export const Grid: Story = {
  args: { variant: "grid" },
  render: (args) => <MemberTable {...args} />,
};

export const Compact: Story = {
  args: { density: "compact" },
  render: (args) => <MemberTable {...args} />,
};

// A narrow container forces sideways scrolling, so the pinned columns show.
export const PinnedColumns: Story = {
  args: { variant: "striped" },
  render: (args) => (
    <div className="max-w-3xl">
      <MemberTable {...args} />
    </div>
  ),
};

export const StyleComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-12">
      {(["lines", "striped", "grid"] as const).map((variant) => (
        <section key={variant} className="flex flex-col gap-2">
          <h2 className="text-sm font-medium capitalize">{variant}</h2>
          <MemberTable variant={variant} />
        </section>
      ))}
    </div>
  ),
};
