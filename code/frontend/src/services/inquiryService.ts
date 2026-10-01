export type InquiryCategory =
  | 'general'
  | 'custom_tour_help'
  | 'chauffeur_fleet'
  | 'visa_airport_info'
  | 'booking_support'
  | 'partnership';

export type PreferredContactMethod = 'email' | 'whatsapp' | 'phone';

export interface InquirySubmission {
  id: string;
  referenceId: string;
  name: string;
  email: string;
  phone?: string;
  category: InquiryCategory;
  preferredContact: PreferredContactMethod;
  subject?: string;
  message: string;
  tourId?: string;
  tourTitle?: string;
  createdAt: string;
  status: 'new' | 'in_review' | 'resolved';
}

const INQUIRIES_STORAGE_KEY = 'wayfarer_inquiries';

export const inquiryService = {
  /**
   * Submit a new general or contextual tour inquiry
   */
  async submitInquiry(
    data: Omit<InquirySubmission, 'id' | 'referenceId' | 'createdAt' | 'status'>,
  ): Promise<InquirySubmission> {
    // Simulate network delay for realistic UX feedback
    await new Promise((resolve) => setTimeout(resolve, 800));

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const year = new Date().getFullYear();
    const referenceId = `INQ-${year}-${randomNum}`;

    const newInquiry: InquirySubmission = {
      ...data,
      id: `inq-${Date.now()}`,
      referenceId,
      createdAt: new Date().toISOString(),
      status: 'new',
    };

    // Persist to localStorage for demo inspection
    try {
      const existing = inquiryService.getAllInquiries();
      localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify([newInquiry, ...existing]));
    } catch {
      // Storage quota exceeded or disabled
    }

    return newInquiry;
  },

  /**
   * Retrieve all saved inquiries from local storage
   */
  getAllInquiries(): InquirySubmission[] {
    try {
      const data = localStorage.getItem(INQUIRIES_STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },
};
