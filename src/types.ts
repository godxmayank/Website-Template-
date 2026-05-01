export type AppointmentStatus = 'upcoming' | 'past' | 'cancelled';

export interface Appointment {
  id: string;
  name: string;
  phone: string;
  treatment: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  createdAt: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  isVerified: boolean;
  memberSince: string;
  avatarUrl?: string;
}
