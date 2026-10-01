import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { BookingsMetricsCards } from '@/components/admin/bookings/BookingsMetricsCards';
import { BookingsTable } from '@/components/admin/bookings/BookingsTable';
import { BookingDetailsDrawer } from '@/components/admin/bookings/BookingDetailsDrawer';
import { AssignVehicleDriverModal } from '@/components/admin/bookings/AssignVehicleDriverModal';
import { Button } from '@/components/ui/Button';
import { bookingService } from '@/services/bookingService';
import type { BookingItem, BookingStatus, AssignedVehicle, ChauffeurDriver } from '@/types/booking';
import { Download, RotateCcw, CalendarCheck } from 'lucide-react';
import { toast } from 'sonner';

export const AdminBookingsPage: React.FC = () => {
  const [bookings, setBookings] = useState<BookingItem[]>(() => bookingService.getAllBookings());
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [bookingToAssign, setBookingToAssign] = useState<BookingItem | null>(null);

  // Derive the actively selected booking from latest bookings list
  const selectedBooking = useMemo(
    () => (selectedBookingId ? (bookings.find((b) => b.id === selectedBookingId) ?? null) : null),
    [bookings, selectedBookingId],
  );

  // Reload bookings from reactive service when triggered by events
  const refreshData = useCallback(() => {
    setBookings(bookingService.getAllBookings());
  }, []);

  useEffect(() => {
    const unsubscribe = bookingService.subscribe(refreshData);
    return () => unsubscribe();
  }, [refreshData]);

  // Handle drawer open
  const handleOpenDrawer = (item: BookingItem) => {
    setSelectedBookingId(item.id);
    setIsDrawerOpen(true);
  };

  // Handle status update
  const handleStatusChange = (id: string, status: BookingStatus) => {
    bookingService.updateBookingStatus(id, status);
  };

  // Handle assignment
  const handleAssignVehicleDriver = (
    id: string,
    vehicle: AssignedVehicle | null,
    driver: ChauffeurDriver | null,
  ) => {
    bookingService.assignVehicleAndDriver(id, vehicle, driver);
  };

  // Handle delete
  const handleDelete = (id: string) => {
    bookingService.deleteBooking(id);
    if (selectedBookingId === id) {
      setIsDrawerOpen(false);
      setSelectedBookingId(null);
    }
  };

  // Handle internal note
  const handleAddNote = (id: string, note: string) => {
    bookingService.addActivityNote(id, note);
  };

  // Export CSV summary
  const handleExportCSV = () => {
    const headers = [
      'Reference ID',
      'Type',
      'Customer Name',
      'Email',
      'Phone',
      'Tour Title',
      'Start Date',
      'Duration (Days)',
      'Status',
      'Quoted Price USD',
    ];

    const rows = bookings.map((b) => [
      b.referenceId,
      b.type,
      `"${b.customerName}"`,
      b.customerEmail,
      b.customerPhone,
      `"${b.tourTitle}"`,
      b.startDate,
      b.durationDays,
      b.status,
      b.quotedPriceUSD,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute(
      'download',
      `wayfarer_bookings_${new Date().toISOString().split('T')[0]}.csv`,
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Bookings exported to CSV successfully');
  };

  // Reset to seed demo data
  const handleResetDemoData = () => {
    if (window.confirm('Reset all bookings back to the original demo dataset?')) {
      bookingService.resetToDefault();
      toast.info('Bookings reset to default demo dataset');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/70 backdrop-blur-md p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#8069BF]/15 text-[#8069BF]">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-extrabold text-[#1F1B26] font-outfit">
              Bookings & Inquiries Management
            </h2>
          </div>
          <p className="text-xs text-[#79767D]">
            Manage incoming Standard Tour Bookings, Custom Itinerary Requests, and Chauffeur
            Assignments
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleResetDemoData}
            className="text-xs text-slate-600 rounded-xl"
            title="Reset to default seed data"
          >
            <RotateCcw className="w-3.5 h-3.5 mr-1 text-slate-400" />
            <span>Reset Demo</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCSV}
            className="text-xs text-slate-700 rounded-xl"
          >
            <Download className="w-3.5 h-3.5 mr-1 text-[#8069BF]" />
            <span>Export CSV</span>
          </Button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <BookingsMetricsCards bookings={bookings} />

      {/* Main TanStack Data Table */}
      <BookingsTable
        data={bookings}
        onSelectBooking={handleOpenDrawer}
        onStatusChange={handleStatusChange}
        onAssignOpen={(item) => {
          setBookingToAssign(item);
          setIsAssignModalOpen(true);
        }}
        onDeleteBooking={handleDelete}
        onRefresh={refreshData}
      />

      {/* Shadcn Sheet Drawer for Booking Dossier */}
      <BookingDetailsDrawer
        booking={selectedBooking}
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setSelectedBookingId(null);
        }}
        onStatusChange={handleStatusChange}
        onAssign={handleAssignVehicleDriver}
        onAddNote={handleAddNote}
      />

      {/* Vehicle & Chauffeur Assignment Dialog */}
      <AssignVehicleDriverModal
        isOpen={isAssignModalOpen}
        onClose={() => {
          setIsAssignModalOpen(false);
          setBookingToAssign(null);
        }}
        booking={bookingToAssign}
        onConfirmAssignment={(id, veh, drv) => {
          handleAssignVehicleDriver(id, veh, drv);
          toast.success('Assigned vehicle and driver successfully');
        }}
      />
    </div>
  );
};
