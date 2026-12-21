import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Appointment } from '../api/types';
import { AppointmentCard } from './AppointmentCard';

const appointment: Appointment = {
  id: 'a1',
  clientName: 'Amara Okafor',
  serviceName: 'Haircut',
  teamMemberName: 'Sam',
  startsAt: '2026-01-15T09:30:00Z',
  durationSeconds: 2700,
  status: 'booked',
};

describe('AppointmentCard', () => {
  it('shows the client and service', () => {
    render(<AppointmentCard appointment={appointment} />);
    expect(screen.getByText('Amara Okafor')).toBeTruthy();
    expect(screen.getByText('Haircut with Sam')).toBeTruthy();
  });

  it('marks cancelled appointments', () => {
    render(<AppointmentCard appointment={{ ...appointment, status: 'cancelled' }} />);
    expect(screen.getByText('Cancelled')).toBeTruthy();
  });
});
