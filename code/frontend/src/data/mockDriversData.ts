import type { ChauffeurDriver } from '@/types/booking';

export const MOCK_CHAUFFEURS: ChauffeurDriver[] = [
  {
    id: 'drv-001',
    name: 'Asela Bandara',
    phone: '+94 77 123 4567',
    email: 'asela.bandara@wayfarerconcierge.com',
    licenseNo: 'SLTDA/NTG-8492',
    experienceYears: 12,
    languages: ['English', 'German', 'Sinhala'],
    rating: 4.95,
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    status: 'available',
  },
  {
    id: 'drv-002',
    name: 'Nimal Jayawardena',
    phone: '+94 71 889 2211',
    email: 'nimal.j@wayfarerconcierge.com',
    licenseNo: 'SLTDA/CG-3419',
    experienceYears: 16,
    languages: ['English', 'French', 'Sinhala'],
    rating: 4.98,
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    status: 'available',
  },
  {
    id: 'drv-003',
    name: 'Dinesh Wickramasinghe',
    phone: '+94 76 554 9900',
    email: 'dinesh.w@wayfarerconcierge.com',
    licenseNo: 'SLTDA/NTG-6120',
    experienceYears: 8,
    languages: ['English', 'Italian', 'Sinhala'],
    rating: 4.88,
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    status: 'available',
  },
  {
    id: 'drv-004',
    name: 'Rohan Senanayake',
    phone: '+94 72 334 1122',
    email: 'rohan.s@wayfarerconcierge.com',
    licenseNo: 'SLTDA/CG-7721',
    experienceYears: 14,
    languages: ['English', 'Japanese', 'Sinhala'],
    rating: 4.92,
    avatar:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
    status: 'available',
  },
  {
    id: 'drv-005',
    name: 'Pradeep Kumara',
    phone: '+94 77 998 3344',
    email: 'pradeep.k@wayfarerconcierge.com',
    licenseNo: 'SLTDA/NTG-5510',
    experienceYears: 9,
    languages: ['English', 'Russian', 'Sinhala'],
    rating: 4.85,
    avatar:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
    status: 'available',
  },
];
