'use client'

import {
  columnPinningFeature,
  columnResizingFeature,
  columnSizingFeature,
  columnVisibilityFeature,
  createPaginatedRowModel,
  createSortedRowModel,
  flexRender,
  rowPaginationFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_alphanumericCaseSensitive,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  sortFn_textCaseSensitive,
  tableFeatures,
  useTable,
} from '@tanstack/react-table'
import { useVirtualizer } from '@tanstack/react-virtual'
import { ChevronDown, ChevronRight, ChevronsUpDown, ChevronUp } from 'lucide-react'
import { useCallback, useState } from 'react'
import { cx } from 'styled-system/css'
import { dataTable as dataTableRecipe } from 'styled-system/recipes'

import { Button } from './button'
import { DropdownMenu } from './dropdown-menu'
import { Table } from './table'

import type {
  CellData,
  Column,
  ColumnDef,
  ColumnPinningState,
  ColumnVisibilityState,
  ReactTable,
  Row,
  RowData,
  SortingState,
} from '@tanstack/react-table'
import type { ReactNode } from 'react'

const styles = /* @__PURE__ */ dataTableRecipe()

/** TanStack Table features registered by `useDataTable` / `DataTableAdvanced`. */
export const dataTableAdvancedFeatures = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
  columnVisibilityFeature,
  columnPinningFeature,
  columnSizingFeature,
  columnResizingFeature,
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  // Every built-in, so string `sortFn` names in column defs keep resolving.
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    alphanumericCaseSensitive: sortFn_alphanumericCaseSensitive,
    basic: sortFn_basic,
    datetime: sortFn_datetime,
    text: sortFn_text,
    textCaseSensitive: sortFn_textCaseSensitive,
  },
})

export type DataTableAdvancedFeatures = typeof dataTableAdvancedFeatures

export type DataTableAdvancedColumnDef<
  TData extends RowData,
  TValue extends CellData = CellData,
> = ColumnDef<DataTableAdvancedFeatures, TData, TValue>

type AdvancedColumn<TData extends RowData> = Column<DataTableAdvancedFeatures, TData>

/** `data-pinned` props for a column — empty when the column isn't frozen. */
const pinnedProps = <TData extends RowData>(
  column: AdvancedColumn<TData>,
): { 'data-pinned'?: 'start' | 'end' } => {
  const pinned = column.getIsPinned()
  return pinned === false ? {} : { 'data-pinned': pinned }
}

export interface UseDataTableOptions<TData extends RowData> {
  columns: DataTableAdvancedColumnDef<TData>[]
  data: TData[]
  /** Rows per page; ignored when `enablePagination` is false. */
  pageSize?: number
  /** Render the Previous/Next pagination footer (default `true`). */
  enablePagination?: boolean
  /** Allow column sorting (default `true`). */
  enableSorting?: boolean
  /** Initial frozen columns, e.g. `{ start: ['name'], end: ['actions'] }`. */
  columnPinning?: Partial<ColumnPinningState>
  /** Allow pointer column resizing (default `false`). */
  enableColumnResizing?: boolean
  /** Stable row id; defaults to TanStack's index-based id. */
  getRowId?: (row: TData, index: number) => string
}

export interface UseDataTableResult<TData extends RowData> {
  table: ReactTable<DataTableAdvancedFeatures, TData>
  /** Spread onto `Table.Head` / `Table.Cell` to freeze a pinned column (WS-1 recipe). */
  getPinnedProps: (column: AdvancedColumn<TData>) => { 'data-pinned'?: 'start' | 'end' }
  /** Detail-panel expansion (independent of TanStack sub-rows). */
  expansion: {
    isExpanded: (rowId: string) => boolean
    toggle: (rowId: string) => void
  }
}

/**
 * Headless data-table state: TanStack core + sorting + pagination (the common
 * path, statically imported and tree-shakeable), plus column-pinning props and
 * detail-panel expansion. Compose it with `Table.*` for full layout control, or
 * use the batteries-included `DataTableAdvanced` below.
 */
export function useDataTable<TData extends RowData>({
  columns,
  data,
  pageSize = 10,
  enablePagination = true,
  enableSorting = true,
  columnPinning,
  enableColumnResizing = false,
  getRowId,
}: UseDataTableOptions<TData>): UseDataTableResult<TData> {
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>({})
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})

  const table = useTable({
    features: dataTableAdvancedFeatures,
    columns,
    data,
    state: { columnVisibility, sorting },
    enableSorting,
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    initialState: {
      pagination: { pageIndex: 0, pageSize },
      ...(columnPinning
        ? { columnPinning: { start: columnPinning.start ?? [], end: columnPinning.end ?? [] } }
        : {}),
    },
    manualPagination: !enablePagination,
    ...(enableColumnResizing ? { columnResizeMode: 'onChange' as const } : {}),
    enableColumnResizing,
    ...(getRowId ? { getRowId } : {}),
  })

  return {
    table,
    getPinnedProps: pinnedProps,
    expansion: {
      isExpanded: (rowId) => expanded[rowId] ?? false,
      toggle: (rowId) => {
        setExpanded((current) => ({ ...current, [rowId]: !(current[rowId] ?? false) }))
      },
    },
  }
}

/** Column label for menus/exports: the string header when there is one, else the id. */
const columnLabel = <TData extends RowData>(column: AdvancedColumn<TData>): string =>
  typeof column.columnDef.header === 'string' ? column.columnDef.header : column.id

/**
 * Serialize the table's current view (visible accessor columns x sorted rows
 * across every page) to CSV. Exported for reuse and tests.
 */
export const tableToCsv = <TData extends RowData>(
  table: ReactTable<DataTableAdvancedFeatures, TData>,
): string => {
  const columns = table.getVisibleLeafColumns().filter((column) => column.accessorFn !== undefined)
  const escape = (value: unknown) => {
    const text =
      value === undefined || value === null
        ? ''
        : typeof value === 'string'
          ? value
          : typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint'
            ? String(value)
            : value instanceof Date
              ? value.toISOString()
              : JSON.stringify(value)
    return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text
  }

  const lines = [columns.map((column) => escape(columnLabel(column))).join(',')]
  for (const row of table.getPrePaginatedRowModel().rows) {
    lines.push(columns.map((column) => escape(row.getValue(column.id))).join(','))
  }
  return lines.join('\n')
}

const downloadCsv = (csv: string, fileName: string) => {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = fileName
  anchor.click()
  URL.revokeObjectURL(url)
}

export interface DataTableAdvancedProps<TData extends RowData> extends UseDataTableOptions<TData> {
  /** Message shown when there are no rows. */
  emptyMessage?: string
  /** Keep the header pinned while the body scrolls (pairs with `maxHeight`). */
  stickyHeader?: boolean
  /** Max height of the scroll region, enabling vertical scroll for `stickyHeader`. */
  maxHeight?: number | string
  /** Render an expandable detail panel for a row; adds a leading expand toggle. */
  renderSubRow?: (row: TData) => ReactNode
  /** Accessible label for the expand toggle (i18n). Default `'Toggle row details'`. */
  expandLabel?: string
  /** Show a column-visibility menu in the toolbar. */
  enableColumnVisibility?: boolean
  /** Trigger label for the column-visibility menu (i18n). */
  columnsLabel?: string
  /** Show a CSV export button downloading the current view under this name. */
  exportFileName?: string
  /** Label for the CSV export button (i18n). */
  exportLabel?: string
  /**
   * Only mount the rows intersecting the scroll viewport, for large backlogs.
   * Requires a scroll region (`maxHeight` defaults to `400` when enabled) and is
   * mutually exclusive with `renderSubRow`. Pagination is forced off — the whole
   * dataset is windowed instead.
   */
  enableVirtualization?: boolean
  /** Estimated row height in px when virtualizing; refined by measurement (default `48`). */
  estimateRowHeight?: number
  /** Extra rows rendered beyond the viewport while virtualizing (default `8`). */
  overscan?: number
  className?: string
}

export function DataTableAdvanced<TData extends RowData>({
  emptyMessage = 'No results.',
  stickyHeader = false,
  maxHeight,
  renderSubRow,
  expandLabel = 'Toggle row details',
  enableColumnVisibility = false,
  columnsLabel = 'Columns',
  exportFileName,
  exportLabel = 'Export CSV',
  enableVirtualization = false,
  estimateRowHeight = 48,
  overscan = 8,
  className,
  ...options
}: DataTableAdvancedProps<TData>) {
  if (enableVirtualization && renderSubRow) {
    throw new Error(
      'DataTableAdvanced: `enableVirtualization` and `renderSubRow` cannot be combined. Expandable detail rows are not windowed.',
    )
  }

  // Windowing replaces paging: virtualize the full dataset, not a single page.
  const tableOptions = enableVirtualization ? { ...options, enablePagination: false } : options
  const { table, getPinnedProps, expansion } = useDataTable(tableOptions)
  // The virtualizer scrolls the div `Table.Root` wraps around the `<table>`. A
  // callback ref + state (rather than a plain ref) re-renders once it mounts, so
  // the virtualizer actually picks the scroll element up.
  const [scrollElement, setScrollElement] = useState<HTMLElement | null>(null)
  const captureScrollElement = useCallback((node: HTMLTableElement | null) => {
    setScrollElement(node?.parentElement ?? null)
  }, [])
  const rows = table.getRowModel().rows
  const leafCount = table.getVisibleLeafColumns().length
  const colSpan = leafCount + (renderSubRow ? 1 : 0)
  const showToolbar = enableColumnVisibility || exportFileName !== undefined
  const resizable = options.enableColumnResizing === true
  // A scroll region is mandatory for windowing; fall back to a sensible height.
  const effectiveMaxHeight = enableVirtualization && maxHeight === undefined ? 400 : maxHeight

  const renderExpandToggle = (row: Row<DataTableAdvancedFeatures, TData>) => (
    <Table.Cell>
      <Button
        size="sm"
        variant="ghost"
        aria-expanded={expansion.isExpanded(row.id)}
        aria-label={expandLabel}
        onClick={() => {
          expansion.toggle(row.id)
        }}
      >
        {expansion.isExpanded(row.id) ? (
          <ChevronDown size={16} aria-hidden />
        ) : (
          <ChevronRight size={16} aria-hidden />
        )}
      </Button>
    </Table.Cell>
  )

  return (
    <div className={cx(styles.root, className)}>
      {showToolbar ? (
        <div className={styles.toolbar}>
          {exportFileName !== undefined ? (
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                downloadCsv(tableToCsv(table), exportFileName)
              }}
            >
              {exportLabel}
            </Button>
          ) : null}
          {enableColumnVisibility ? (
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <Button size="sm" variant="outline">
                  {columnsLabel}
                  <ChevronDown size={14} aria-hidden />
                </Button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Content align="end">
                {table
                  .getAllLeafColumns()
                  .filter((column) => column.getCanHide())
                  .map((column) => (
                    <DropdownMenu.CheckboxItem
                      key={column.id}
                      checked={column.getIsVisible()}
                      onCheckedChange={(checked) => {
                        column.toggleVisibility(checked)
                      }}
                      onSelect={(event) => {
                        event.preventDefault()
                      }}
                    >
                      {columnLabel(column)}
                    </DropdownMenu.CheckboxItem>
                  ))}
              </DropdownMenu.Content>
            </DropdownMenu.Root>
          ) : null}
        </div>
      ) : null}
      <Table.Root
        ref={enableVirtualization ? captureScrollElement : undefined}
        stickyHeader={stickyHeader}
        {...(effectiveMaxHeight === undefined
          ? {}
          : { containerProps: { style: { maxHeight: effectiveMaxHeight } } })}
      >
        <Table.Header>
          {table.getHeaderGroups().map((headerGroup) => (
            <Table.Row key={headerGroup.id}>
              {renderSubRow ? <Table.Head aria-hidden /> : null}
              {headerGroup.headers.map((header) => {
                const sorted = header.column.getIsSorted()
                const ariaSort =
                  sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : undefined
                const SortIcon =
                  sorted === 'asc' ? ChevronUp : sorted === 'desc' ? ChevronDown : ChevronsUpDown

                return (
                  <Table.Head
                    key={header.id}
                    aria-sort={ariaSort}
                    {...getPinnedProps(header.column)}
                    // Geometry only: resizable columns need a fixed width and a
                    // positioning context for the handle.
                    {...(resizable
                      ? { style: { position: 'relative', width: header.getSize() } }
                      : {})}
                  >
                    {header.isPlaceholder ? null : header.column.getCanSort() ? (
                      <button
                        type="button"
                        className={styles.sortButton}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        <SortIcon size={14} aria-hidden />
                      </button>
                    ) : (
                      flexRender(header.column.columnDef.header, header.getContext())
                    )}
                    {resizable && header.column.getCanResize() ? (
                      <span
                        aria-hidden
                        className={styles.resizeHandle}
                        data-resizing={header.column.getIsResizing() ? '' : undefined}
                        onMouseDown={header.getResizeHandler()}
                        onTouchStart={header.getResizeHandler()}
                      />
                    ) : null}
                  </Table.Head>
                )
              })}
            </Table.Row>
          ))}
        </Table.Header>
        <Table.Body>
          {rows.length === 0 ? (
            <Table.Row>
              <Table.Cell colSpan={colSpan} style={{ textAlign: 'center' }}>
                {emptyMessage}
              </Table.Cell>
            </Table.Row>
          ) : enableVirtualization ? (
            <VirtualizedRows
              table={table}
              scrollElement={scrollElement}
              colSpan={colSpan}
              estimateRowHeight={estimateRowHeight}
              overscan={overscan}
              getPinnedProps={getPinnedProps}
            />
          ) : (
            rows.map((row) => (
              <ExpandableRows
                key={row.id}
                row={row}
                colSpan={colSpan}
                getPinnedProps={getPinnedProps}
                renderSubRow={renderSubRow}
                expandToggle={renderSubRow ? renderExpandToggle(row) : null}
                isExpanded={expansion.isExpanded(row.id)}
              />
            ))
          )}
        </Table.Body>
      </Table.Root>
      {!enableVirtualization && options.enablePagination !== false && table.getPageCount() > 1 ? (
        <div className={styles.pagination}>
          <span className={styles.pageInfo}>
            Page {table.state.pagination.pageIndex + 1} of {table.getPageCount()}
          </span>
          <Button
            size="sm"
            variant="outline"
            disabled={!table.getCanPreviousPage()}
            onClick={() => {
              table.previousPage()
            }}
          >
            Previous
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={!table.getCanNextPage()}
            onClick={() => {
              table.nextPage()
            }}
          >
            Next
          </Button>
        </div>
      ) : null}
    </div>
  )
}

interface VirtualizedRowsProps<TData extends RowData> {
  table: ReactTable<DataTableAdvancedFeatures, TData>
  scrollElement: HTMLElement | null
  colSpan: number
  estimateRowHeight: number
  overscan: number
  getPinnedProps: (column: AdvancedColumn<TData>) => { 'data-pinned'?: 'start' | 'end' }
}

/**
 * Windowed `<tbody>` contents: only the rows intersecting the viewport are
 * mounted, with spacer rows reserving the height of the rest so the native
 * scrollbar and sticky header/pinned columns stay correct. The `useVirtualizer`
 * call lives here (not in the parent) so it only runs when virtualization is on.
 */
function VirtualizedRows<TData extends RowData>({
  table,
  scrollElement,
  colSpan,
  estimateRowHeight,
  overscan,
  getPinnedProps,
}: VirtualizedRowsProps<TData>) {
  const rows = table.getRowModel().rows
  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => scrollElement,
    estimateSize: () => estimateRowHeight,
    overscan,
  })

  const virtualRows = virtualizer.getVirtualItems()
  const totalSize = virtualizer.getTotalSize()
  const first = virtualRows[0]
  const last = virtualRows[virtualRows.length - 1]
  const paddingTop = first ? first.start : 0
  const paddingBottom = last ? totalSize - last.end : 0

  return (
    <>
      {paddingTop > 0 ? (
        <tr aria-hidden="true">
          <td colSpan={colSpan} style={{ height: paddingTop, padding: 0, border: 0 }} />
        </tr>
      ) : null}
      {virtualRows.map((virtualRow) => {
        const row = rows[virtualRow.index]
        if (row === undefined) return null
        return (
          <Table.Row key={row.id} ref={virtualizer.measureElement} data-index={virtualRow.index}>
            {row.getVisibleCells().map((cell) => (
              <Table.Cell key={cell.id} {...getPinnedProps(cell.column)}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </Table.Cell>
            ))}
          </Table.Row>
        )
      })}
      {paddingBottom > 0 ? (
        <tr aria-hidden="true">
          <td colSpan={colSpan} style={{ height: paddingBottom, padding: 0, border: 0 }} />
        </tr>
      ) : null}
    </>
  )
}

interface ExpandableRowsProps<TData extends RowData> {
  row: Row<DataTableAdvancedFeatures, TData>
  colSpan: number
  getPinnedProps: (column: AdvancedColumn<TData>) => { 'data-pinned'?: 'start' | 'end' }
  renderSubRow: ((row: TData) => ReactNode) | undefined
  expandToggle: ReactNode
  isExpanded: boolean
}

function ExpandableRows<TData extends RowData>({
  row,
  colSpan,
  getPinnedProps,
  renderSubRow,
  expandToggle,
  isExpanded,
}: ExpandableRowsProps<TData>) {
  return (
    <>
      <Table.Row>
        {expandToggle}
        {row.getVisibleCells().map((cell) => (
          <Table.Cell key={cell.id} {...getPinnedProps(cell.column)}>
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </Table.Cell>
        ))}
      </Table.Row>
      {renderSubRow && isExpanded ? (
        <Table.Row>
          <Table.Cell colSpan={colSpan}>{renderSubRow(row.original)}</Table.Cell>
        </Table.Row>
      ) : null}
    </>
  )
}

DataTableAdvanced.displayName = 'DataTableAdvanced'
