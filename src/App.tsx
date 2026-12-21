import { useState } from 'react';
import { LOCATIONS } from './api/appointments';
import { AppointmentList } from './components/AppointmentList';
import { LocationPicker } from './components/LocationPicker';
import { useAppointments } from './hooks/useAppointments';

export function App() {
  const [locationId, setLocationId] = useState(LOCATIONS[0].id);
  const appointments = useAppointments(locationId);
  const location = LOCATIONS.find(({ id }) => id === locationId)!;

  return (
    <main>
      <header>
        <h1>Today</h1>
        <LocationPicker locations={LOCATIONS} value={locationId} onChange={setLocationId} />
      </header>
      <h2>{location.name}</h2>
      {appointments.kind === 'loading' && <p className="empty">Loading…</p>}
      {appointments.kind === 'error' && <p className="error">{appointments.message}</p>}
      {appointments.kind === 'loaded' && <AppointmentList appointments={appointments.appointments} />}
    </main>
  );
}
