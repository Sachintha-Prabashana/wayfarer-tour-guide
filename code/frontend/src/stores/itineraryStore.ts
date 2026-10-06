import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { differenceInDays, parseISO, format, isValid } from 'date-fns';

export interface DestinationStop {
  id: string;
  name: string;
  region: string;
  days: number;
  category: 'Heritage' | 'Nature' | 'Coast';
  imageUrl?: string;
}

export type VehicleType = 'suv' | 'van' | 'sedan' | 'safari' | 'bus';

export interface VehicleOption {
  id: VehicleType;
  title: string;
  subtitle: string;
  paxCapacity: string;
  recommendedFor: string;
  features: string[];
}

export const VEHICLE_OPTIONS: VehicleOption[] = [
  {
    id: 'suv',
    title: 'Luxury 4x4 SUV',
    subtitle: 'Dedicated Chauffeur & Fuel included',
    paxCapacity: '1 - 4 Pax',
    recommendedFor: 'Couples & Small Families seeking high comfort',
    features: ['Leather Seating', 'Climate Control', 'All-Terrain 4x4', 'Refreshment Cooler'],
  },
  {
    id: 'van',
    title: 'Toyota KDH Luxury High-Roof Van',
    subtitle: 'Dedicated Chauffeur & Fuel included',
    paxCapacity: '4 - 10 Pax',
    recommendedFor: 'Families & Medium Groups with luggage',
    features: ['High-Roof Reclining Seats', 'Dual AC', 'Extra Luggage Bay', 'USB Chargers'],
  },
  {
    id: 'sedan',
    title: 'Executive Sedan (Premio / Axio)',
    subtitle: 'Dedicated Driver & Fuel included',
    paxCapacity: '1 - 3 Pax',
    recommendedFor: 'Budget-conscious couples & solo travelers',
    features: ['Smooth Ride', 'Air Conditioning', 'Compact Luggage Bay'],
  },
  {
    id: 'safari',
    title: 'Open 4x4 Safari Cruiser',
    subtitle: 'Expert Naturalist Chauffeur included',
    paxCapacity: '1 - 6 Pax',
    recommendedFor: 'Wildlife & Park Game Drives (Yala / Wilpattu)',
    features: ['Elevated Seating', '360° Open View Canopy', 'Binocular Holder'],
  },
];

export const ALL_AVAILABLE_DESTINATIONS: DestinationStop[] = [
  {
    id: 'dest-sigiriya',
    name: 'Sigiriya Rock Fortress',
    region: 'Cultural Triangle',
    days: 2,
    category: 'Heritage',
    imageUrl:
      'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'dest-kandy',
    name: 'Kandy Temple',
    region: 'Central Hills',
    days: 2,
    category: 'Heritage',
    imageUrl:
      'https://images.unsplash.com/photo-1546708973-b339540b5162?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'dest-ella',
    name: 'Ella Highlands',
    region: 'Tea Country',
    days: 2,
    category: 'Nature',
    imageUrl:
      'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'dest-galle',
    name: 'Galle Fort',
    region: 'Southern Coast',
    days: 2,
    category: 'Coast',
    imageUrl:
      'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'dest-yala',
    name: 'Yala Wildlife Safari',
    region: 'Southern Wilds',
    days: 2,
    category: 'Nature',
    imageUrl:
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'dest-mirissa',
    name: 'Mirissa Blue Beach',
    region: 'Southern Coast',
    days: 2,
    category: 'Coast',
    imageUrl:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop',
  },
];

export const DEFAULT_SELECTED_STOPS: DestinationStop[] = [];

export interface CustomerContactInfo {
  fullName: string;
  email: string;
  phone: string;
  specialNotes: string;
}

export interface CustomTourState {
  currentStep: number;
  startDate: string;
  endDate: string;
  adultsCount: number;
  childrenCount: number;
  pickupPoint: string;
  dropoffPoint: string;
  selectedVehicle: VehicleType | string;
  selectedVehicleName?: string;
  selectedVehicleCapacity?: number;
  selectedVehicleLuggage?: number;
  selectedVehicleTypeId?: number;
  stops: DestinationStop[];
  contactInfo: CustomerContactInfo;

  // Actions
  setCurrentStep: (step: number) => void;
  setStartDate: (date: string) => void;
  setEndDate: (date: string) => void;
  setAdultsCount: (count: number) => void;
  setChildrenCount: (count: number) => void;
  setPickupPoint: (pickup: string) => void;
  setDropoffPoint: (dropoff: string) => void;
  setSelectedVehicle: (vehicle: VehicleType | string) => void;
  setSelectedVehicleTypeId: (id: number) => void;
  setSelectedVehicleDetails: (details: {
    id: number;
    name: string;
    capacity?: number;
    luggageCap?: number;
  }) => void;
  addStop: (stop: DestinationStop) => void;
  removeStop: (id: string) => void;
  reorderStops: (stops: DestinationStop[]) => void;
  updateContactInfo: (info: Partial<CustomerContactInfo>) => void;
  resetCustomTour: () => void;

  // Derived Helpers
  getCalculatedDays: () => number;
  getFormattedDateRange: () => string;
  getRouteCategoryDistribution: () => { heritage: number; nature: number; coast: number };
}

export const useItineraryStore = create<CustomTourState>()(
  persist(
    (set, get) => ({
      currentStep: 1,
      startDate: '2026-10-12',
      endDate: '2026-10-21',
      adultsCount: 2,
      childrenCount: 0,
      pickupPoint: 'Bandaranaike International Airport (CMB)',
      dropoffPoint: 'Bandaranaike International Airport (CMB)',
      selectedVehicle: 'suv',
      selectedVehicleName: 'Luxury 4x4 SUV',
      selectedVehicleCapacity: 4,
      selectedVehicleLuggage: 3,
      selectedVehicleTypeId: 1,
      stops: [],
      contactInfo: {
        fullName: '',
        email: '',
        phone: '',
        specialNotes: '',
      },

      setCurrentStep: (step) => set({ currentStep: Math.min(Math.max(1, step), 3) }),
      setStartDate: (startDate) => set({ startDate }),
      setEndDate: (endDate) => set({ endDate }),
      setAdultsCount: (adultsCount) => set({ adultsCount: Math.max(1, adultsCount) }),
      setChildrenCount: (childrenCount) => set({ childrenCount: Math.max(0, childrenCount) }),
      setPickupPoint: (pickupPoint) => set({ pickupPoint }),
      setDropoffPoint: (dropoffPoint) => set({ dropoffPoint }),
      setSelectedVehicle: (selectedVehicle) => set({ selectedVehicle }),
      setSelectedVehicleTypeId: (selectedVehicleTypeId) => set({ selectedVehicleTypeId }),
      setSelectedVehicleDetails: (details) =>
        set({
          selectedVehicleTypeId: details.id,
          selectedVehicle: details.name,
          selectedVehicleName: details.name,
          selectedVehicleCapacity: details.capacity,
          selectedVehicleLuggage: details.luggageCap,
        }),

      addStop: (stop) =>
        set((state) => {
          if (state.stops.some((s) => s.id === stop.id)) return state;
          return { stops: [...state.stops, stop] };
        }),

      removeStop: (id) =>
        set((state) => ({
          stops: state.stops.filter((s) => s.id !== id),
        })),

      reorderStops: (stops) => set({ stops }),

      updateContactInfo: (info) =>
        set((state) => ({
          contactInfo: { ...state.contactInfo, ...info },
        })),

      resetCustomTour: () =>
        set({
          currentStep: 1,
          startDate: '2026-10-12',
          endDate: '2026-10-21',
          adultsCount: 2,
          childrenCount: 0,
          pickupPoint: 'Bandaranaike International Airport (CMB)',
          dropoffPoint: 'Bandaranaike International Airport (CMB)',
          selectedVehicle: 'suv',
          selectedVehicleName: 'Luxury 4x4 SUV',
          selectedVehicleCapacity: 4,
          selectedVehicleLuggage: 3,
          selectedVehicleTypeId: 1,
          stops: [],
          contactInfo: {
            fullName: '',
            email: '',
            phone: '',
            specialNotes: '',
          },
        }),

      getCalculatedDays: () => {
        const { startDate, endDate } = get();
        try {
          const start = parseISO(startDate);
          const end = parseISO(endDate);
          if (isValid(start) && isValid(end)) {
            const diff = differenceInDays(end, start);
            return diff > 0 ? diff + 1 : 1;
          }
        } catch {
          // Fallback
        }
        return 10;
      },

      getFormattedDateRange: () => {
        const { startDate, endDate } = get();
        try {
          const start = parseISO(startDate);
          const end = parseISO(endDate);
          if (isValid(start) && isValid(end)) {
            return `${format(start, 'MMM d')} – ${format(end, 'MMM d, yyyy')}`;
          }
        } catch {
          // Fallback
        }
        return 'Oct 12 – Oct 21, 2026';
      },

      getRouteCategoryDistribution: () => {
        const { stops } = get();
        if (!stops.length) return { heritage: 0, nature: 0, coast: 0 };
        let heritage = 0;
        let nature = 0;
        let coast = 0;
        stops.forEach((s) => {
          if (s.category === 'Heritage') heritage += 1;
          else if (s.category === 'Nature') nature += 1;
          else if (s.category === 'Coast') coast += 1;
        });
        const total = stops.length;
        return {
          heritage: Math.round((heritage / total) * 100),
          nature: Math.round((nature / total) * 100),
          coast: Math.round((coast / total) * 100),
        };
      },
    }),
    {
      name: 'wayfarer_custom_tour_builder_state',
      version: 2,
    },
  ),
);
