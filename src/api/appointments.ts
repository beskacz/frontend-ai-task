import type { Appointment, AppointmentStatus, Location } from './types';

export const LOCATIONS: Location[] = [
  { id: 'soho', name: 'London — Soho', timeZone: 'Europe/London' },
  { id: 'oxford-street', name: 'London — Oxford Street', timeZone: 'Europe/London' },
  { id: 'bondi', name: 'Sydney — Bondi', timeZone: 'Australia/Sydney' },
];

const RESPONSE_DELAY_MS: Record<string, number> = {
  soho: 1500,
  'oxford-street': 700,
  bondi: 300,
};

const CLIENTS = ['Amara Okafor', 'Ben Carter', 'Chloe Martin', 'Dev Patel', 'Elena Rossi', 'Finn Walsh', 'Grace Kim', 'Hugo Silva'];
const SERVICES: Array<[name: string, durationSeconds: number]> = [
  ['Haircut', 2700],
  ['Colour & cut', 7200],
  ['Beard trim', 1200],
  ['Deep tissue massage', 3600],
  ['Gel manicure', 2700],
];
const TEAM = ['Sam', 'Priya', 'Lucas', 'Mia'];

type Seed = { startOffsetMinutes: number; status: AppointmentStatus };

const DEMO_DAY: Seed[] = [
  { startOffsetMinutes: -180, status: 'checked_in' },
  { startOffsetMinutes: -25, status: 'checked_in' },
  { startOffsetMinutes: -4, status: 'booked' },
  { startOffsetMinutes: 3, status: 'booked' },
  { startOffsetMinutes: 9, status: 'booked' },
  { startOffsetMinutes: 50, status: 'booked' },
  { startOffsetMinutes: 95, status: 'cancelled' },
  { startOffsetMinutes: 240, status: 'booked' },
];

const BUSY_DAY: Seed[] = Array.from({ length: 200 }, (_, i) => ({
  startOffsetMinutes: -240 + i * 3,
  status: i % 17 === 0 ? 'cancelled' : i < 80 ? 'checked_in' : 'booked',
}));

const SEEDS: Record<string, Seed[]> = {
  soho: DEMO_DAY,
  'oxford-street': BUSY_DAY,
  bondi: DEMO_DAY.slice(1, 6),
};

const startOfCurrentMinute = () => Math.floor(Date.now() / 60_000) * 60_000;

function buildAppointments(locationId: string): Appointment[] {
  const base = startOfCurrentMinute();
  return (SEEDS[locationId] ?? []).map((seed, i) => {
    const [serviceName, durationSeconds] = SERVICES[i % SERVICES.length];
    return {
      id: `${locationId}-${i}`,
      clientName: CLIENTS[i % CLIENTS.length],
      serviceName,
      teamMemberName: TEAM[i % TEAM.length],
      startsAt: new Date(base + seed.startOffsetMinutes * 60_000).toISOString(),
      durationSeconds,
      status: seed.status,
    };
  });
}

export function fetchAppointments(locationId: string): Promise<Appointment[]> {
  const delay = RESPONSE_DELAY_MS[locationId] ?? 500;
  return new Promise((resolve) => {
    setTimeout(() => resolve(buildAppointments(locationId)), delay);
  });
}
