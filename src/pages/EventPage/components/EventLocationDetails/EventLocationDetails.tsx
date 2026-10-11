import type { AddressLocation } from '@src/common-libs/types';
import { MapContainer } from '@src/components';
import './event-location-details.css';

type EventLocationDetailsProps = {
  addressLocation: AddressLocation;
  canViewExactAddress: boolean;
};

export function EventLocationDetails({
  addressLocation,
  canViewExactAddress,
}: EventLocationDetailsProps) {
  const area = addressLocation.label ?? 'Madrid';

  return (
    <section id="event-location-details" className="event-location-details">
      <h3 className="event-location-details__title">How to Find Us</h3>
      <div className="event-location-details__info">
        <div className="event-location-details__label">Area:</div>
        <div className="event-location-details__area">{area}</div>
        {canViewExactAddress ? (
          <div className="event-location-details__address">
            <div>{addressLocation.name}</div>
            {addressLocation.address.map(line => (
              <div key={line}>{line}</div>
            ))}
            {addressLocation.nearestMetros.map(metro => (
              <div key={metro}>{metro}</div>
            ))}
            {addressLocation.extraComments ? <div>{addressLocation.extraComments}</div> : null}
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
            lat: addressLocation.lat,
            lng: addressLocation.lng,
            label: area,
          }]}
          zoom={13}
          isWide
        />
      </div>
    </section>
  );
}
