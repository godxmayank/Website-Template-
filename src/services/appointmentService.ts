import { Appointment } from '../types';

const STORAGE_KEY = 'caresync_appointments';

export const appointmentService = {
  getAppointments: (): Appointment[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  addAppointment: (appointment: Omit<Appointment, 'id' | 'status' | 'createdAt'>): Appointment => {
    const appointments = appointmentService.getAppointments();
    const newAppointment: Appointment = {
      ...appointment,
      id: Math.random().toString(36).substring(2, 9),
      status: 'upcoming',
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify([newAppointment, ...appointments]));
    return newAppointment;
  },

  updateAppointment: (id: string, updates: Partial<Appointment>): Appointment | null => {
    const appointments = appointmentService.getAppointments();
    const index = appointments.findIndex(a => a.id === id);
    if (index === -1) return null;

    const updated = { ...appointments[index], ...updates };
    appointments[index] = updated;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    return updated;
  },

  cancelAppointment: (id: string): Appointment | null => {
    return appointmentService.updateAppointment(id, { status: 'cancelled' });
  },

  rescheduleAppointment: (id: string, newDate: string, newTime: string): Appointment | null => {
    return appointmentService.updateAppointment(id, { date: newDate, time: newTime });
  }
};
