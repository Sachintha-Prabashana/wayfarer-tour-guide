/**
 * Centralized WhatsApp Deep-Link & Inquiry Message Formatter
 * Provides professional, cross-platform inquiry URLs routing directly to Admin / Operations Desk.
 */

export interface TourInquiryParams {
  type: 'tour';
  tourId?: number | string;
  tourTitle: string;
  durationDays?: number;
  basePrice?: number | string;
}

export interface VehicleInquiryParams {
  type: 'vehicle';
  vehicleId?: number | string;
  modelName: string;
  capacity?: number;
  category?: string;
  licensePlate?: string;
}

export interface CustomTourInquiryParams {
  type: 'custom_tour';
  destinationsCount: number;
  routeSummary?: string;
  selectedVehicleTier?: string;
}

export interface GeneralInquiryParams {
  type: 'general';
  subject?: string;
}

export type WhatsAppInquiryParams =
  | TourInquiryParams
  | VehicleInquiryParams
  | CustomTourInquiryParams
  | GeneralInquiryParams;

/**
 * Builds a clean, professional, universal WhatsApp deep-link.
 */
export function buildWhatsAppInquiryUrl(
  adminPhone: string,
  params: WhatsAppInquiryParams,
): string {
  const cleanPhone = (adminPhone || '+94 77 123 4567').replace(/[^0-9]/g, '');
  let message: string;

  const pageRef = typeof window !== 'undefined' ? window.location.href : '';

  switch (params.type) {
    case 'tour':
      message =
        `Hello Wayfarer Concierge,\n\n` +
        `I would like to inquire about the following tour package:\n\n` +
        `- Tour Package: ${params.tourTitle}${params.tourId ? ` (ID #${params.tourId})` : ''}\n` +
        (params.durationDays ? `- Duration: ${params.durationDays} Days\n` : '') +
        (params.basePrice ? `- Starting Rate: $${params.basePrice} USD\n` : '') +
        (pageRef ? `- Page Reference: ${pageRef}\n` : '') +
        `\nPlease provide availability, customizable options, and booking details.\n\n` +
        `Thank you.`;
      break;

    case 'vehicle':
      message =
        `Hello Wayfarer Concierge,\n\n` +
        `I would like to inquire about reserving the following fleet vehicle:\n\n` +
        `- Vehicle Model: ${params.modelName}${params.vehicleId ? ` (ID #${params.vehicleId})` : ''}\n` +
        (params.capacity ? `- Passenger Capacity: ${params.capacity} Pax\n` : '') +
        (params.category ? `- Category: ${params.category}\n` : '') +
        (params.licensePlate ? `- License Reference: ${params.licensePlate}\n` : '') +
        (pageRef ? `- Page Reference: ${pageRef}\n` : '') +
        `\nPlease share chauffeur availability, daily rates, and inclusions.\n\n` +
        `Thank you.`;
      break;

    case 'custom_tour':
      message =
        `Hello Wayfarer Concierge,\n\n` +
        `I have customized a bespoke tour itinerary on your website:\n\n` +
        (params.routeSummary ? `- Route Plan: ${params.routeSummary}\n` : '') +
        `- Destinations Selected: ${params.destinationsCount}\n` +
        (params.selectedVehicleTier ? `- Preferred Vehicle: ${params.selectedVehicleTier}\n` : '') +
        `\nCould an operations specialist review this itinerary and provide an itemized quote?\n\n` +
        `Thank you.`;
      break;

    case 'general':
    default:
      message =
        `Hello Wayfarer Concierge,\n\n` +
        `I would like to speak with a travel operations specialist regarding a tour inquiry.\n` +
        (params.subject ? `Subject: ${params.subject}\n` : '') +
        (pageRef ? `Reference: ${pageRef}\n` : '') +
        `\nThank you.`;
      break;
  }

  return `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(message)}`;
}
