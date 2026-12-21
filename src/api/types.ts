export type AppointmentStatus = 'booked' | 'checked_in' | 'cancelled';

export type Appointment = {
  id: string;
  clientName: string;
  serviceName: string;
  teamMemberName: string;
  startsAt: string;
  durationSeconds: number;
  status: AppointmentStatus;
};

export type Location = {
  id: string;
  name: string;
  timeZone: string;
};
