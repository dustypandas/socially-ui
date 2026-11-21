import type { MapLocation, Venue } from '@src/common-libs/types';
import { MapContainer, SectionTitle } from '@src/components';
import './event-location-details.css';

type EventLocationDetailsProps = {
  location: MapLocation;
  venue: Venue | null;
};

export function EventLocationDetails({
  location,
  venue,
}: EventLocationDetailsProps) {
  const hiddenLocationLabel = location.label || 'Madrid';

  return (
    <section id="event-location-details" className="event-location-details">
      <div className="event-location-details__body">
        <div className="event-location-details__column">
          <SectionTitle title="How to Find Us" />
          <div className="event-location-details__info">
            {venue ? (
              <>
                <div className="event-location-details__venue-name">{venue.name}</div>
                <div className="event-location-details__address">
                  {venue.address}
                </div>
                <a
                  className="event-location-details__directions"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${venue.name}, ${venue.address}`)}`}
                  target="_blank"
                >
                  View directions
                </a>
              </>
            ) : (
              <>
                <div className="event-location-details__label">Barrio:</div>
                <div className="event-location-details__area">{hiddenLocationLabel}</div>
                <div className="event-location-details__disclaimer">
                  Exact location visible for attendees
                </div>
              </>
            )}
          </div>
        </div>
        <div className="event-location-details__map">
          <MapContainer
            locations={[{
              id: 'event-location',
              lat: location.lat,
              lng: location.lng,
              label: location.label ?? hiddenLocationLabel,
            }]}
            zoom={13}
            isWide
          />
        </div>
      </div>
    </section>
  );
}
