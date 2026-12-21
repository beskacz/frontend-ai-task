import { useEffect, useState } from 'react';
import { fetchAppointments } from '../api/appointments';
import type { Appointment } from '../api/types';

type State =
  | { kind: 'loading' }
  | { kind: 'loaded'; appointments: Appointment[] }
  | { kind: 'error'; message: string };

export function useAppointments(locationId: string): State {
  const [state, setState] = useState<State>({ kind: 'loading' });

  useEffect(() => {
    setState({ kind: 'loading' });
    fetchAppointments(locationId)
      .then((appointments) => setState({ kind: 'loaded', appointments }))
      .catch((error: unknown) =>
        setState({ kind: 'error', message: error instanceof Error ? error.message : 'Something went wrong' }),
      );
  }, [locationId]);

  return state;
}
