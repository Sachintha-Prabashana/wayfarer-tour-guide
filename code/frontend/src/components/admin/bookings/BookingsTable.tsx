import React, { useMemo, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
  flexRender,
} from '@tanstack/react-table';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/Table';
import { Input } from '@/components/ui/Input';
import { AdminButton, AdminTableEmptyState } from '@/components/admin/common';
import { Badge } from '@/components/ui/Badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from '@/components/ui/DropdownMenu';
import { BookingStatusBadge } from './BookingStatusBadge';
import { useCurrency } from '@/hooks/useCurrency';
import type { BookingItem, BookingStatus } from '@/types/booking';
import {
  Search,
  ArrowUpDown,
  MoreVertical,
  Eye,
  Car,
  UserCheck,
  Trash2,
  Calendar,
  CalendarDays,
  Users,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Phone,
  CheckCircle2,
  Compass,
  Sparkles,
  Layers,
} from 'lucide-react';
import { toast } from 'sonner';

interface BookingsTableProps {
  data: BookingItem[];
  onSelectBooking: (booking: BookingItem) => void;
  onStatusChange: (id: string | number, status: BookingStatus) => void;
  onAssignOpen: (booking: BookingItem) => void;
  onDeleteBooking: (id: string | number) => void;
  onRefresh: () => void;
}

export const BookingsTable: React.FC<BookingsTableProps> = ({
  data,
  onSelectBooking,
  onStatusChange,
  onAssignOpen,
  onDeleteBooking,
  onRefresh,
}) => {
  const { formatPrice } = useCurrency();
  const [globalFilter, setGlobalFilter] = useState('');
  const [activeTypeTab, setActiveTypeTab] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  // Filter data by Tab and Status before feeding to TanStack Table
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const normType = (item.type || '').toUpperCase();
      const normStatus = (item.status || '').toUpperCase();
      const matchesType =
        activeTypeTab === 'all' ||
        normType === activeTypeTab ||
        (activeTypeTab === 'STANDARD_TOUR' && (normType === 'STANDARD_TOUR' || (item.type as string) === 'standard_tour')) ||
        (activeTypeTab === 'CUSTOM_TOUR' && (normType === 'CUSTOM_TOUR' || (item.type as string) === 'custom_tour')) ||
        (activeTypeTab === 'VEHICLE_ONLY' && (normType === 'VEHICLE_ONLY' || (item.type as string) === 'inquiry' || normType.includes('VEHICLE')));
      const matchesStatus =
        statusFilter === 'all' || normStatus === statusFilter.toUpperCase();
      return matchesType && matchesStatus;
    });
  }, [data, activeTypeTab, statusFilter]);

  // Define TanStack Table Columns
  const columns = useMemo<ColumnDef<BookingItem>[]>(
    () => [
      {
        accessorKey: 'referenceId',
        header: ({ column }) => (
          <button
            type="button"
            className="flex items-center gap-1 font-bold hover:text-[#8069BF] cursor-pointer"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            <span>Reference</span>
            <ArrowUpDown className="w-3 h-3 text-slate-400" />
          </button>
        ),
        cell: ({ row }) => {
          const item = row.original;
          const isVehicleOnly =
            (item.type || '').toUpperCase() === 'VEHICLE_ONLY' ||
            (item.type as string) === 'inquiry';

          return (
            <div className="space-y-1">
              <span
                className="font-mono text-xs font-bold text-[#8069BF] hover:underline cursor-pointer block"
                onClick={() => onSelectBooking(item)}
              >
                {item.referenceId}
              </span>
              <Badge
                variant="secondary"
                className={`text-[9px] px-1.5 py-0 uppercase font-semibold ${
                  isVehicleOnly
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : 'text-slate-500'
                }`}
              >
                {isVehicleOnly ? 'Fleet Charter' : item.type.replace('_', ' ')}
              </Badge>
            </div>
          );
        },
      },
      {
        accessorKey: 'customerName',
        header: ({ column }) => (
          <button
            type="button"
            className="flex items-center gap-1 font-bold hover:text-[#8069BF] cursor-pointer"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            <span>Customer & Contact</span>
            <ArrowUpDown className="w-3 h-3 text-slate-400" />
          </button>
        ),
        cell: ({ row }) => {
          const item = row.original;
          return (
            <div className="space-y-0.5 max-w-[180px]">
              <div
                className="font-bold text-xs text-[#1F1B26] hover:text-[#8069BF] cursor-pointer truncate"
                onClick={() => onSelectBooking(item)}
              >
                {item.customerName}
              </div>
              <div className="text-[11px] text-[#79767D] truncate">{item.customerEmail}</div>
              <div className="text-[10px] text-slate-500 flex items-center gap-1">
                <Phone className="w-2.5 h-2.5 text-[#8069BF]" />
                <span>{item.customerPhone}</span>
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: 'tourTitle',
        header: 'Service / Itinerary',
        cell: ({ row }) => {
          const item = row.original;
          const isVehicleOnly =
            (item.type || '').toUpperCase() === 'VEHICLE_ONLY' ||
            (item.type as string) === 'inquiry';

          return (
            <div className="space-y-1 max-w-[240px]">
              <div
                className="font-semibold text-xs text-[#1F1B26] line-clamp-1 hover:text-[#8069BF] cursor-pointer flex items-center gap-1.5"
                onClick={() => onSelectBooking(item)}
                title={isVehicleOnly ? item.requestedVehicleType || item.tourTitle : item.tourTitle}
              >
                {isVehicleOnly ? (
                  <span className="inline-flex items-center gap-1 text-[#7a591e] font-bold">
                    <Car className="w-3.5 h-3.5 text-[#ca9e48] shrink-0" />
                    <span>{item.requestedVehicleType ? `${item.requestedVehicleType} Charter` : item.tourTitle}</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[#1F1B26]">
                    <Compass className="w-3.5 h-3.5 text-[#8069BF] shrink-0" />
                    <span>{item.tourTitle}</span>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-[10px] text-slate-500">
                <span className="flex items-center gap-0.5">
                  <Calendar className="w-2.5 h-2.5 text-[#8069BF]" />
                  {item.startDate} ({item.durationDays}d)
                </span>
                <span>•</span>
                <span className="flex items-center gap-0.5">
                  <Users className="w-2.5 h-2.5 text-[#8069BF]" />
                  {item.adultsCount} Ad{item.childrenCount > 0 ? `, ${item.childrenCount} Ch` : ''}
                </span>
              </div>
              {isVehicleOnly && item.pickupLocation && (
                <div className="text-[10px] text-slate-400 truncate flex items-center gap-1">
                  <span>📍</span>
                  <span className="truncate">{item.pickupLocation}</span>
                </div>
              )}
            </div>
          );
        },
      },
      {
        id: 'assignments',
        header: 'Fleet & Driver',
        cell: ({ row }) => {
          const item = row.original;
          const hasVehicle = !!item.assignedVehicle;
          const hasDriver = !!item.assignedDriver;

          return (
            <div className="space-y-1 text-[11px]">
              <div className="flex items-center gap-1.5">
                <Car className="w-3 h-3 text-[#ca9e48]" />
                {hasVehicle ? (
                  <span className="font-semibold text-slate-800 truncate max-w-[135px]" title={`Assigned: ${item.assignedVehicle?.name} (${item.assignedVehicle?.regNumber})`}>
                    {item.assignedVehicle?.name}
                  </span>
                ) : item.requestedVehicleType ? (
                  <span className="text-amber-800 font-semibold truncate max-w-[135px] text-[10.5px]" title={`Customer Selected: ${item.requestedVehicleType}`}>
                    Req: {item.requestedVehicleType}
                  </span>
                ) : (
                  <span className="text-slate-400 italic">No vehicle</span>
                )}
              </div>
              <div className="flex items-center gap-1.5">
                <UserCheck className="w-3 h-3 text-[#8069BF]" />
                {hasDriver ? (
                  <span className="font-semibold text-slate-800 truncate max-w-[135px]">
                    {item.assignedDriver?.name}
                  </span>
                ) : (
                  <span className="text-slate-400 italic">No driver</span>
                )}
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: 'quotedPriceUSD',
        header: ({ column }) => (
          <button
            type="button"
            className="flex items-center gap-1 font-bold hover:text-[#8069BF] cursor-pointer"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            <span>Quote Total</span>
            <ArrowUpDown className="w-3 h-3 text-slate-400" />
          </button>
        ),
        cell: ({ row }) => {
          const item = row.original;
          return (
            <div className="space-y-0.5">
              <span className="font-extrabold text-xs text-[#1F1B26] block">
                {formatPrice(item.quotedPriceUSD)}
              </span>
              <span
                className={`text-[10px] font-bold block capitalize ${
                  item.paymentStatus === 'fully_paid'
                    ? 'text-emerald-600'
                    : item.paymentStatus === 'deposit_paid'
                      ? 'text-sky-600'
                      : 'text-amber-600'
                }`}
              >
                {(item.paymentStatus || 'pending').replace('_', ' ')}
              </span>
            </div>
          );
        },
      },
      {
        accessorKey: 'status',
        header: ({ column }) => (
          <button
            type="button"
            className="flex items-center gap-1 font-bold hover:text-[#8069BF] cursor-pointer"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            <span>Status</span>
            <ArrowUpDown className="w-3 h-3 text-slate-400" />
          </button>
        ),
        cell: ({ row }) => {
          return <BookingStatusBadge status={row.original.status} />;
        },
      },
      {
        id: 'actions',
        header: '',
        cell: ({ row }) => {
          const item = row.original;
          return (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="inline-flex items-center justify-center h-8 w-8 p-0 rounded-lg hover:bg-slate-100 text-slate-500 transition cursor-pointer"
                >
                  <MoreVertical className="h-4 w-4 text-slate-500" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => onSelectBooking(item)}>
                  <Eye className="w-3.5 h-3.5 mr-2 text-[#8069BF]" />
                  <span>View Details Drawer</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onAssignOpen(item)}>
                  <Car className="w-3.5 h-3.5 mr-2 text-indigo-600" />
                  <span>Assign Vehicle / Driver</span>
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                {/* Submenu for quick status change */}
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>
                    <CheckCircle2 className="w-3.5 h-3.5 mr-2 text-emerald-600" />
                    <span>Change Status</span>
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent className="w-44">
                    {(
                      [
                        'NEW',
                        'QUOTED',
                        'CONFIRMED',
                        'IN_PROGRESS',
                        'COMPLETED',
                        'CANCELLED',
                      ] as BookingStatus[]
                    ).map((st) => (
                      <DropdownMenuItem
                        key={st}
                        onClick={() => {
                          onStatusChange(item.id, st);
                        }}
                        className="capitalize text-xs font-semibold"
                      >
                        {st.replace('_', ' ').toLowerCase()}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuSubContent>
                </DropdownMenuSub>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={() => {
                    if (
                      window.confirm(
                        `Are you sure you want to delete booking #${item.referenceId}?`,
                      )
                    ) {
                      onDeleteBooking(item.id);
                      toast.success(`Booking ${item.referenceId} removed`);
                    }
                  }}
                  className="text-rose-600 focus:bg-rose-50"
                >
                  <Trash2 className="w-3.5 h-3.5 mr-2" />
                  <span>Delete Booking</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          );
        },
      },
    ],
    [formatPrice, onSelectBooking, onStatusChange, onAssignOpen, onDeleteBooking],
  );

  const table = useReactTable({
    data: filteredData,
    columns,
    state: {
      globalFilter,
      sorting,
      columnFilters,
    },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  });

  const typeCounts = useMemo(() => {
    return {
      all: data.length,
      STANDARD_TOUR: data.filter(
        (d) => d.type === 'STANDARD_TOUR' || (d.type as string) === 'standard_tour',
      ).length,
      CUSTOM_TOUR: data.filter(
        (d) => d.type === 'CUSTOM_TOUR' || (d.type as string) === 'custom_tour',
      ).length,
      VEHICLE_ONLY: data.filter(
        (d) => d.type === 'VEHICLE_ONLY' || (d.type as string) === 'inquiry',
      ).length,
    };
  }, [data]);

  const typeTabs = [
    { key: 'all', label: 'All Bookings', count: typeCounts.all, icon: Layers },
    { key: 'STANDARD_TOUR', label: 'Standard Tours', count: typeCounts.STANDARD_TOUR, icon: Compass },
    { key: 'CUSTOM_TOUR', label: 'Custom Itineraries', count: typeCounts.CUSTOM_TOUR, icon: Sparkles },
    { key: 'VEHICLE_ONLY', label: 'Vehicle Only', count: typeCounts.VEHICLE_ONLY, icon: Car },
  ];

  return (
    <div className="space-y-4">
      {/* Top Filter & Controls Row */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3.5 bg-white/90 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs">
        {/* Horizontal Scrollable Tabs */}
        <Tabs value={activeTypeTab} onValueChange={setActiveTypeTab} className="w-full xl:w-auto">
          <div className="overflow-x-auto no-scrollbar -mx-1 px-1 pb-1 sm:pb-0">
            <TabsList className="bg-slate-100/80 sm:bg-white p-1 rounded-xl sm:rounded-2xl border border-slate-200/80 shadow-xs flex flex-nowrap items-center gap-1 w-max">
              {typeTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTypeTab === tab.key;
                return (
                  <TabsTrigger
                    key={tab.key}
                    value={tab.key}
                    className="rounded-lg sm:rounded-xl px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-bold gap-1.5 sm:gap-2 data-[state=active]:bg-[#1F1B26] data-[state=active]:text-white text-slate-600 hover:text-slate-900 transition flex items-center shrink-0 whitespace-nowrap cursor-pointer"
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{tab.label}</span>
                    <span
                      className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] font-extrabold transition-colors shrink-0 ${
                        isActive ? 'bg-white/20 text-white' : 'bg-slate-200/70 text-slate-600'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>
        </Tabs>

        {/* Search & Status Filter Console */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-2.5 w-full xl:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input
              type="text"
              placeholder="Search reference, guest, email..."
              value={globalFilter ?? ''}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="pl-8 h-9 text-xs rounded-xl bg-slate-50 border-slate-200 focus:bg-white w-full"
            />
          </div>

          <div className="flex items-center gap-2">
            {/* Status Dropdown */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="flex-1 sm:flex-none h-9 px-3 py-1 text-xs font-semibold rounded-xl border border-slate-200 bg-slate-50 text-slate-700 focus:bg-white focus:outline-none focus:border-[#8069BF] cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="NEW">New Requests</option>
              <option value="QUOTED">Quoted</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>

            <AdminButton
              variant="outline"
              size="sm"
              onClick={onRefresh}
              icon={<RefreshCw className="w-3.5 h-3.5" />}
              className="h-9 px-3 rounded-xl border-slate-200 text-slate-600 hover:text-[#8069BF] hover:bg-slate-50 cursor-pointer shrink-0"
              title="Refresh Data"
            />
          </div>
        </div>
      </div>

      {/* Main TanStack Table Container */}
      <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-xs">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                  className="cursor-pointer hover:bg-slate-50/80 transition-colors"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <AdminTableEmptyState
                colSpan={columns.length}
                icon={CalendarDays}
                title={
                  globalFilter || statusFilter !== 'ALL'
                    ? 'No bookings found'
                    : 'No bookings recorded'
                }
                description={
                  globalFilter || statusFilter !== 'ALL'
                    ? 'No bookings match your active search term or status filter criteria.'
                    : 'Incoming quote requests and client reservations will appear here.'
                }
                onClearFilters={
                  globalFilter || statusFilter !== 'ALL'
                    ? () => {
                        setGlobalFilter('');
                        setStatusFilter('ALL');
                      }
                    : undefined
                }
                clearFiltersLabel="Clear Booking Filters"
              />
            )}
          </TableBody>
        </Table>

        {/* Pagination & Row Count Footer */}
        {filteredData.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 border-t border-slate-100 bg-slate-50/50 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <span>
                Showing{' '}
                <strong>
                  {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1}
                </strong>{' '}
                to{' '}
                <strong>
                  {Math.min(
                    (table.getState().pagination.pageIndex + 1) *
                      table.getState().pagination.pageSize,
                    filteredData.length,
                  )}
                </strong>{' '}
                of <strong>{filteredData.length}</strong> bookings
              </span>

              <select
                value={table.getState().pagination.pageSize}
                onChange={(e) => {
                  table.setPageSize(Number(e.target.value));
                }}
                className="h-7 px-2 text-xs rounded-lg border border-slate-200 bg-white"
              >
                {[10, 20, 30, 50].map((pageSize) => (
                  <option key={pageSize} value={pageSize}>
                    Show {pageSize}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <AdminButton
                variant="outline"
                size="sm"
                icon={<ChevronLeft className="w-3.5 h-3.5" />}
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className="h-8 px-2.5 rounded-lg text-xs"
              >
                Previous
              </AdminButton>
              <span className="text-xs font-semibold px-2">
                Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount() || 1}
              </span>
              <AdminButton
                variant="outline"
                size="sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="h-8 px-2.5 rounded-lg text-xs"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5 ml-1" />
              </AdminButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
