
export type Appointment = {
  id: string;
  tenantId: string;
  clientId: string;
  staffId: string;
  serviceId: string;
  startTime: string;
  endTime: string;
  status: 'confirmed' | 'pending' | 'cancelled';
};

export type Client = {
  id: string;
  tenantId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  notes: string;
  logoUrl: string;
};

export const mockClients: Client[] = [
  {
    id: 'client-1',
    tenantId: 'tenant-1',
    firstName: 'Ananth',
    lastName: 'Kumar',
    email: 'ananth.k@example.com',
    phone: '9840012345',
    notes: 'Prefers morning appointments.',
    logoUrl: 'https://picsum.photos/seed/avatar1/40/40',
  },
  {
    id: 'client-2',
    tenantId: 'tenant-1',
    firstName: 'Priya',
    lastName: 'Murugan',
    email: 'priya.m@example.com',
    phone: '9840012346',
    notes: 'Allergic to lavender.',
    logoUrl: 'https://picsum.photos/seed/avatar2/40/40',
  },
  {
    id: 'client-3',
    tenantId: 'tenant-1',
    firstName: 'Karthik',
    lastName: 'Raja',
    email: 'karthik.r@example.com',
    phone: '9840012347',
    notes: '',
    logoUrl: 'https://picsum.photos/seed/avatar3/40/40',
  },
  {
    id: 'client-4',
    tenantId: 'tenant-1',
    firstName: 'Deepa',
    lastName: 'Venkat',
    email: 'deepa.v@example.com',
    phone: '9840012348',
    notes: 'VIP client. Always offer a drink.',
    logoUrl: 'https://picsum.photos/seed/avatar4/40/40',
  },
];

export const mockAppointments: Appointment[] = [
  {
    id: 'apt-1',
    tenantId: 'tenant-1',
    clientId: 'client-1',
    staffId: 'user-1',
    serviceId: 'Deep Tissue Massage',
    startTime: '2024-08-15T10:00:00Z',
    endTime: '2024-08-15T11:00:00Z',
    status: 'confirmed',
  },
  {
    id: 'apt-2',
    tenantId: 'tenant-1',
    clientId: 'client-2',
    staffId: 'user-1',
    serviceId: 'Acupuncture Session',
    startTime: '2024-08-15T11:30:00Z',
    endTime: '2024-08-15T12:30:00Z',
    status: 'confirmed',
  },
  {
    id: 'apt-3',
    tenantId: 'tenant-1',
    clientId: 'client-3',
    staffId: 'user-2',
    serviceId: 'Initial Consultation',
    startTime: '2024-08-15T14:00:00Z',
    endTime: '2024-08-15T14:30:00Z',
    status: 'pending',
  },
  {
    id: 'apt-4',
    tenantId: 'tenant-1',
    clientId: 'client-4',
    staffId: 'user-2',
    serviceId: 'Full Body Wellness Package',
    startTime: '2024-08-15T15:00:00Z',
    endTime: '2024-08-15T17:00:00Z',
    status: 'confirmed',
  },
];


export const mockRevenueData = [
  { month: "Jan", revenue: 40000 },
  { month: "Feb", revenue: 30000 },
  { month: "Mar", revenue: 50000 },
  { month: "Apr", revenue: 45000 },
  { month: "May", revenue: 60000 },
  { month: "Jun", revenue: 55000 },
  { month: "Jul", revenue: 70000 },
];

import { setDoc, doc, getFirestore } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';

async function seedDatabase() {
  const { firestore } = initializeFirebase();

  // Seed Clients
  for (const client of mockClients) {
    const clientRef = doc(firestore, 'tenants', 'tenant-1', 'clients', client.id);
    await setDoc(clientRef, client);
  }

  // Seed Appointments
  for (const appointment of mockAppointments) {
    const appointmentRef = doc(firestore, 'tenants', 'tenant-1', 'appointments', appointment.id);
    await setDoc(appointmentRef, appointment);
  }
}

// Check if data is already seeded
let isSeeded = false;
if (typeof window !== 'undefined') {
    const seededFlag = window.sessionStorage.getItem('dbSeededTN');
    if (seededFlag) {
        isSeeded = true;
    }
}


if (!isSeeded && typeof window !== 'undefined') {
  seedDatabase().then(() => {
    console.log('Database seeded with Tamil Nadu data!');
    window.sessionStorage.setItem('dbSeededTN', 'true');
  }).catch(console.error);
}
