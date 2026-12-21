import type { Appointment } from '../api/types';
import { AppointmentCard } from './AppointmentCard';

type Props = {
  appointments: Appointment[];
};

export function AppointmentList({ appointments }: Props) {
  if (appointments.length === 0) {
    return <p className="empty">No appointments today.</p>;
  }

  return (
    <ul className="appointment-list">
      {appointments.map((appointment) => (
        <AppointmentCard key={appointment.id} appointment={appointment} />
      ))}
    </ul>
  );
}
