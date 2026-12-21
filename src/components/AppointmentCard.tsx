import type { Appointment } from '../api/types';
import { formatClockTime } from '../utils/time';

type Props = {
  appointment: Appointment;
};

export function AppointmentCard({ appointment }: Props) {
  const isCancelled = appointment.status === 'cancelled';

  return (
    <li className={`appointment-card${isCancelled ? ' cancelled' : ''}`}>
      <time className="start-time" dateTime={appointment.startsAt}>
        {formatClockTime(appointment.startsAt)}
      </time>
      <div className="details">
        <strong>{appointment.clientName}</strong>
        <span>
          {appointment.serviceName} with {appointment.teamMemberName}
        </span>
      </div>
      {isCancelled && <span className="badge">Cancelled</span>}
    </li>
  );
}
