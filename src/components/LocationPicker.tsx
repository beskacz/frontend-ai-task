import type { Location } from '../api/types';

type Props = {
  locations: Location[];
  value: string;
  onChange: (locationId: string) => void;
};

export function LocationPicker({ locations, value, onChange }: Props) {
  return (
    <div className="location-picker" role="tablist">
      {locations.map((location) => (
        <button
          key={location.id}
          role="tab"
          aria-selected={location.id === value}
          className={location.id === value ? 'active' : undefined}
          onClick={() => onChange(location.id)}
        >
          {location.name}
        </button>
      ))}
    </div>
  );
}
