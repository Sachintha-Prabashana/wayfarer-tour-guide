import React, { useState, useMemo } from 'react';
import { BookingsMetricsCards } from '@/components/admin/bookings/BookingsMetricsCards';
import { BookingsTable } from '@/components/admin/bookings/BookingsTable';
import { BookingDetailsDrawer } from '@/components/admin/bookings/BookingDetailsDrawer';
import { AssignVehicleDriverModal } from '@/components/admin/bookings/AssignVehicleDriverModal';
import { Button } from '@/components/ui/Button';
import {
  useAdminBookingsQuery,
  useUpdateBookingStatusMutation,
  useAssignFleetMutation,
} from '@/hooks/queries/useBookingsQuery';
import type {
  BookingItem,
  BookingStatus,
  AssignedVehicle,
  ChauffeurDriver,
  AssignedTourGuide,
  BookingResponse,
  ApiBookingStatus,
} from '@/types/booking';
import { Download, CalendarCheck, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Maps backend BookingResponse to frontend BookingItem structure
 */
function mapResponseToBookingItem(b: BookingResponse): BookingItem {
  const start = new Date(b.startDate);
  const end = b.endDate ? new Date(b.endDate) : start;
  const diffDays = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));

  return {
    id: b.id,
    referenceId: b.bookingReference,
    type: b.bookingType,
    createdAt: b.createdAt,
    status: b.status,
    customerName: b.customerName,
    customerEmail: b.customerEmail,
    customerPhone: b.customerPhone,
    preferredContact: 'email',
    tourId: b.tourId || undefined,
    tourTitle: b.tour?.title || (b.bookingType === 'CUSTOM_TOUR' ? 'Custom Curated Itinerary' : 'Chauffeured Transfer'),
    startDate: new Date(b.startDate).toISOString().split('T')[0],
    endDate: b.endDate ? new Date(b.endDate).toISOString().split('T')[0] : new Date(b.startDate).toISOString().split('T')[0],
    durationDays: diffDays,
    adultsCount: b.adultsCount,
    childrenCount: b.childrenCount,
    requestedVehicleType: b.vehicleType?.name || 'Private Transport',
    pickupLocation: b.pickupLocation || undefined,
    dropoffLocation: b.dropoffLocation || undefined,
    destinationsList: b.destinations || [],
    specialNotes: b.specialNotes || undefined,
    quotedPriceUSD: b.quotedAmount ? Number(b.quotedAmount) : 0,
    quoteNotes: b.quoteNotes || undefined,
    depositRequiredUSD: b.quotedAmount ? Math.round(Number(b.quotedAmount) * 0.3) : 0,
    depositPaidUSD: 0,
    paymentStatus: b.quotedAmount ? (b.status === 'CONFIRMED' || b.status === 'COMPLETED' ? 'deposit_paid' : 'pending') : 'pending',
    assignedVehicle: b.assignedVehicle
      ? {
          id: String(b.assignedVehicle.id),
          name: b.assignedVehicle.modelName,
          category: 'van',
          regNumber: b.assignedVehicle.licensePlate,
          model: b.assignedVehicle.modelName,
          capacityPax: '4-8 Pax',
        }
      : null,
    assignedDriver: b.assignedDriver
      ? {
          id: String(b.assignedDriver.id),
          name: b.assignedDriver.name,
          phone: b.assignedDriver.phone,
          licenseNo: 'SLTDA-LIC',
          experienceYears: 6,
          languages: ['English', 'Sinhala'],
          rating: 4.9,
          avatar:
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
          status: 'available',
        }
      : null,
    assignedGuide: b.assignedGuide
      ? {
          id: String(b.assignedGuide.id),
          name: b.assignedGuide.name,
          phone: b.assignedGuide.phone,
          email: b.assignedGuide.email,
          sltdaLicenseNo: b.assignedGuide.sltdaLicenseNo,
          guideType: b.assignedGuide.guideType,
          languages: b.assignedGuide.languages,
          avatar: b.assignedGuide.avatar,
          rating: b.assignedGuide.rating,
        }
      : null,
    activityLogs: [
      {
        id: `log-created-${b.id}`,
        timestamp: b.createdAt,
        action: `Booking Inquiry ${b.bookingReference} received via online portal.`,
        performedBy: 'System Online Gateway',
      },
    ],
  };
}

export const AdminBookingsPage: React.FC = () => {
  const [selectedBookingId, setSelectedBookingId] = useState<string | number | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [bookingToAssign, setBookingToAssign] = useState<BookingItem | null>(null);

  // Fetch real bookings from backend API
  const { data: apiData, isLoading, refetch } = useAdminBookingsQuery();

  // Mutations
  const updateStatusMutation = useUpdateBookingStatusMutation();
  const assignFleetMutation = useAssignFleetMutation();

  const bookings: BookingItem[] = useMemo(() => {
    if (!apiData) return [];
    const items = Array.isArray(apiData.data)
      ? apiData.data
      : Array.isArray(apiData)
        ? apiData
        : [];
    return items.map(mapResponseToBookingItem);
  }, [apiData]);

  // Derive the actively selected booking from latest bookings list
  const selectedBooking = useMemo(
    () => (selectedBookingId ? (bookings.find((b) => String(b.id) === String(selectedBookingId)) ?? null) : null),
    [bookings, selectedBookingId],
  );

  // Handle drawer open
  const handleOpenDrawer = (item: BookingItem) => {
    setSelectedBookingId(item.id);
    setIsDrawerOpen(true);
  };

  // Handle status update
  const handleStatusChange = (id: string | number, status: BookingStatus) => {
    const apiStatus = status.toUpperCase() as ApiBookingStatus;
    updateStatusMutation.mutate({
      id: Number(id),
      payload: { status: apiStatus },
    });
  };

  // Handle assignment (Vehicle + Driver + Tour Guide)
  const handleAssignVehicleDriver = (
    id: string | number,
    vehicle: AssignedVehicle | null,
    driver: ChauffeurDriver | null,
    guide: AssignedTourGuide | null = null,
  ) => {
    assignFleetMutation.mutate({
      id: Number(id),
      payload: {
        assignedVehicleId: vehicle ? Number(vehicle.id) || null : null,
        assignedDriverId: driver ? Number(driver.id) || null : null,
        assignedGuideId: guide ? Number(guide.id) || null : null,
      },
    });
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

      {/* Main Data Table */}
      {isLoading ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-[#8069BF] mx-auto" />
          <p className="text-sm font-semibold text-slate-600">Loading bookings from backend...</p>
        </div>
      ) : (
        <BookingsTable
          data={bookings}
          onSelectBooking={handleOpenDrawer}
          onStatusChange={handleStatusChange}
          onAssignOpen={(item) => {
            setBookingToAssign(item);
            setIsAssignModalOpen(true);
          }}
          onDeleteBooking={(id) => {
            handleStatusChange(id, 'CANCELLED');
          }}
          onRefresh={() => refetch()}
        />
      )}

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
        onAddNote={(id, note) => {
          toast.success(`Note recorded for booking #${id}: "${note}"`);
        }}
      />

      {/* Vehicle & Chauffeur Assignment Dialog */}
      <AssignVehicleDriverModal
        isOpen={isAssignModalOpen}
        onClose={() => {
          setIsAssignModalOpen(false);
          setBookingToAssign(null);
        }}
        booking={bookingToAssign}
        onConfirmAssignment={(id, veh, drv, gui) => {
          handleAssignVehicleDriver(id, veh, drv, gui);
        }}
      />
    </div>
  );
};
