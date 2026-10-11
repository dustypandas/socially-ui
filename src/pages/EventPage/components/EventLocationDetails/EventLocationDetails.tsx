import type { MapLocation } from '@src/common-libs/types';
import { MapContainer } from '@src/components';
import './event-location-details.css';

type EventLocationDetailsProps = {
  location: MapLocation;
  label?: string;
  address?: string;
};

export function EventLocationDetails({
  location,
  label,
  address,
}: EventLocationDetailsProps) {
  const area = label ?? location.label ?? 'Madrid';

  return (
    <section id="event-location-details" className="event-location-details">
      <h3 className="event-location-details__title">How to Find Us</h3>
      <div className="event-location-details__info">
        <div className="event-location-details__label">Area:</div>
        <div className="event-location-details__area">{area}</div>
        {address ? (
          <div className="event-location-details__address">
            {address}
          </div>
        ) : (
          <div className="event-location-details__disclaimer">
            Exact location visible for attendees
          </div>
        )}
      </div>
      <div className="event-location-details__map">
        <MapContainer
          locations={[{
            id: 'event-location',
            lat: location.lat,
            lng: location.lng,
            label: label ?? location.label ?? '',
          }]}
          zoom={13}
          isWide
        />
      </div>
    </section>
  );
}
