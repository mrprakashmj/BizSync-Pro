export type Appointment = {
  id: string;
  clientName: string;
  service: string;
  time: string;
  status: 'confirmed' | 'pending' | 'cancelled';
};

export type Client = {
  id: string;
  name: string;
  email: string;
  phone: string;
  lastAppointment: string;
  totalSpent: number;
  avatarUrl: string;
  notes: string;
};

export const mockClients: Client[] = [
  { id: '1', name: 'Alex Johnson', email: 'alex.j@example.com', phone: '555-0101', lastAppointment: '2024-07-20', totalSpent: 450, avatarUrl: 'https://picsum.photos/seed/avatar1/40/40', notes: 'Prefers morning appointments.' },
  { id: '2', name: 'Maria Garcia', email: 'maria.g@example.com', phone: '555-0102', lastAppointment: '2024-07-22', totalSpent: 620, avatarUrl: 'https://picsum.photos/seed/avatar2/40/40', notes: 'Allergic to lavender.' },
  { id: '3', name: 'David Smith', email: 'david.s@example.com', phone: '555-0103', lastAppointment: '2024-07-18', totalSpent: 300, avatarUrl: 'https://picsum.photos/seed/avatar3/40/40', notes: '' },
  { id: '4', name: 'Sarah Wilson', email: 'sarah.w@example.com', phone: '555-0104', lastAppointment: '2024-07-25', totalSpent: 890, avatarUrl: 'https://picsum.photos/seed/avatar4/40/40', notes: 'VIP client. Always offer a drink.' },
  { id: '5', name: 'New Client', email: 'new@example.com', phone: '555-0105', lastAppointment: '2024-07-28', totalSpent: 75, avatarUrl: 'https://picsum.photos/seed/avatar5/40/40', notes: '' },
];

export const mockAppointments: Appointment[] = [
    { id: '1', clientName: 'Alex Johnson', service: 'Deep Tissue Massage', time: '10:00 AM', status: 'confirmed' },
    { id: '2', clientName: 'Maria Garcia', service: 'Acupuncture Session', time: '11:30 AM', status: 'confirmed' },
    { id: '3', clientName: 'New Client', service: 'Initial Consultation', time: '02:00 PM', status: 'pending' },
    { id: '4', clientName: 'Sarah Wilson', service: 'Full Body Wellness Package', time: '03:00 PM', status: 'confirmed' },
];

export const mockRevenueData = [
  { month: "Jan", revenue: 4000 },
  { month: "Feb", revenue: 3000 },
  { month: "Mar", revenue: 5000 },
  { month: "Apr", revenue: 4500 },
  { month: "May", revenue: 6000 },
  { month: "Jun", revenue: 5500 },
  { month: "Jul", revenue: 7000 },
];
