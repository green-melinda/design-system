import * as React from "react"
import { cn } from "@/lib/utils"

// Style and density live on <table> as data attributes. Rows and cells read
// them through the named group "table", so one prop changes the whole table.
//
// Pass caption to describe the table. It shows above the scroll area, so it
// stays put when a wide table scrolls sideways, and a real <caption> carries
// the same words for screen readers.
type TableProps = React.ComponentProps<"table"> & {
  variant?: "lines" | "striped" | "grid"
  density?: "default" | "compact"
  caption?: React.ReactNode
}

function Table({
  className,
  variant = "lines",
  density = "default",
  caption,
  children,
  ...props
}: TableProps) {
  return (
    <div data-slot="table-wrapper" className="flex w-full flex-col gap-2">
      {caption && (
        <p aria-hidden className="text-sm text-muted-foreground">
          {caption}
        </p>
      )}
      <div
        data-slot="table-container"
        className="relative w-full overflow-x-auto"
      >
        <table
          data-slot="table"
          data-variant={variant}
          data-density={density}
          className={cn(
            "group/table w-full caption-top border-collapse text-sm leading-5 text-foreground",
            className
          )}
          {...props}
        >
          {caption && <caption className="sr-only">{caption}</caption>}
          {children}
        </table>
      </div>
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn(
        "[&_tr]:border-b-(length:--border-width) [&_tr]:border-border",
        className
      )}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn(
        "[&_tr:last-child]:border-b-0 group-data-[variant=striped]/table:[&>tr]:border-b-0 group-data-[variant=striped]/table:[&>tr:nth-child(even)]:bg-muted group-data-[variant=striped]/table:[&>tr:nth-child(even)>[data-pinned]]:bg-muted",
        className
      )}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t-(length:--border-width) border-border font-medium [&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b-(length:--border-width) border-border data-[state=selected]:bg-muted",
        className
      )}
      {...props}
    />
  )
}

// Numbers you compare (counts, amounts) are right-aligned with fixed-width
// digits. IDs, phone numbers and zip codes are text: leave them left-aligned.
//
// Pinned cells stay put while the rest of the row scrolls sideways. Give each
// pinned column a width and a left offset that adds up the pinned columns
// before it (left-0 w-28, then left-28 w-32...). Mark the last one pinnedEdge
// to draw the rule that separates it from the scrolling columns.
type CellProps = { numeric?: boolean; pinned?: boolean; pinnedEdge?: boolean }

const pinnedEdgeClasses =
  "after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:w-(--border-width) after:bg-border"

function pinClasses(pinned?: boolean, pinnedEdge?: boolean) {
  if (!pinned) return undefined
  return cn("sticky z-10 bg-background", pinnedEdge && pinnedEdgeClasses)
}

const cellBase =
  "px-4 align-middle whitespace-nowrap group-data-[density=compact]/table:px-3 group-data-[variant=grid]/table:border-(length:--border-width) group-data-[variant=grid]/table:border-border"

function TableHead({
  className,
  numeric,
  pinned,
  pinnedEdge,
  ...props
}: React.ComponentProps<"th"> & CellProps) {
  return (
    <th
      data-slot="table-head"
      data-pinned={pinned || undefined}
      scope="col"
      className={cn(
        cellBase,
        "h-10 text-left text-xs leading-4 font-medium text-muted-foreground [text-transform:var(--label-case)] tracking-label group-data-[density=compact]/table:h-8",
        numeric && "text-right",
        pinClasses(pinned, pinnedEdge),
        className
      )}
      {...props}
    />
  )
}

function TableCell({
  className,
  numeric,
  pinned,
  pinnedEdge,
  ...props
}: React.ComponentProps<"td"> & CellProps) {
  return (
    <td
      data-slot="table-cell"
      data-pinned={pinned || undefined}
      className={cn(
        cellBase,
        "h-10 group-data-[density=compact]/table:h-8",
        numeric && "text-right tabular-nums",
        pinClasses(pinned, pinnedEdge),
        className
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mb-2 text-left text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
