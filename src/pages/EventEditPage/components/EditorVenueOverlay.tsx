import { useEffect, useState } from 'react';
import { MapContainer, Overlay } from '@src/components';
import './editor-venue-overlay.css';

type MadridVenue = {
  id: string;
  name: string;
  street: string;
  area: string;
  lat: number;
  lng: number;
};

const MADRID_VENUES: MadridVenue[] = [
  {
    id: 'polylogue',
    name: 'Espacio Polylogue',
    street: 'Calle de la Escalinata 8',
    area: 'Palacio',
    lat: 40.4254,
    lng: -3.7038,
  },
  {
    id: 'palacio',
    name: 'Madrid Palacio',
    street: '',
    area: 'Palacio',
    lat: 40.4155,
    lng: -3.7141,
  },
  {
    id: 'tropicana',
    name: 'Tropicana',
    street: '',
    area: 'Chueca',
    lat: 40.4227,
    lng: -3.6978,
  },
  {
    id: 'centro',
    name: 'Centro',
    street: '',
    area: 'Centro',
    lat: 40.4168,
    lng: -3.7038,
  },
  {
    id: 'centrocentro',
    name: 'CentroCentro',
    street: '',
    area: 'Centro',
    lat: 40.4189,
    lng: -3.6919,
  },
  {
    id: 'retiro',
    name: 'Parque del Retiro',
    street: '',
    area: 'Retiro',
    lat: 40.4153,
    lng: -3.6844,
  },
  {
    id: 'wine-bar',
    name: 'Wine Bar',
    street: '',
    area: 'Malasaña',
    lat: 40.424,
    lng: -3.702,
  },
  {
    id: 'cafe-comercial',
    name: 'Café Comercial',
    street: '',
    area: 'Bilbao',
    lat: 40.4201,
    lng: -3.7035,
  },
  {
    id: 'prado',
    name: 'Museo del Prado',
    street: '',
    area: 'Retiro',
    lat: 40.4138,
    lng: -3.6921,
  },
  {
    id: 'malasana',
    name: 'Malasaña',
    street: '',
    area: 'Malasaña',
    lat: 40.4267,
    lng: -3.7037,
  },
  {
    id: 'chueca',
    name: 'Chueca',
    street: '',
    area: 'Chueca',
    lat: 40.4227,
    lng: -3.6978,
  },
];

type EventVenueOverlayProps = {
  isOpen: boolean;
  value: string;
  onClose: () => void;
  onSet: (value: string) => void;
};

export function EventVenueOverlay({
  isOpen,
  value,
  onClose,
  onSet,
}: EventVenueOverlayProps) {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const match = MADRID_VENUES.find(venue => venueLabel(venue) === value);
    setSelectedId(match?.id ?? null);
    setQuery(match ? venueLabel(match) : '');
  }, [isOpen, value]);

  const selected = MADRID_VENUES.find(venue => venue.id === selectedId) ?? null;
  const normalizedQuery = query.trim().toLowerCase();
  const matches = normalizedQuery
    ? MADRID_VENUES.filter(venue => venueSearchText(venue).includes(normalizedQuery))
    : [];
  const showMatches = matches.length > 0 && (!selected || query !== venueLabel(selected));

  return (
    <Overlay isOpen={isOpen} onClose={onClose} title="Venue & Address">
      <div className="editor-venue-overlay">
        <div className="editor-venue-overlay__search">
          <input
            type="text"
            className="editor-venue-overlay__search-input"
            placeholder="Search Madrid..."
            value={query}
            onChange={event => {
              setQuery(event.target.value);
              setSelectedId(null);
            }}
          />
          {showMatches ? (
            <ul className="editor-venue-overlay__results">
              {matches.map(venue => (
                <li key={venue.id} className="editor-venue-overlay__result">
                  <button
                    type="button"
                    className="editor-venue-overlay__result-button"
                    onClick={() => {
                      setSelectedId(venue.id);
                      setQuery(venueLabel(venue));
                    }}
                  >
                    {venueLabel(venue)}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="editor-venue-overlay__map">
          <MapContainer
            key={selected ? `${selected.lat},${selected.lng}` : 'madrid'}
            locations={selected ? [{
              id: selected.id,
              lat: selected.lat,
              lng: selected.lng,
              label: venueLabel(selected),
            }] : []}
            zoom={selected ? 15 : 13}
          />
        </div>
        <button
          type="button"
          className="editor-venue-overlay__set"
          onClick={() => {
            if (!selected) {
              return;
            }
            onSet(venueLabel(selected));
          }}
          disabled={!selected}
        >
          Set
        </button>
      </div>
    </Overlay>
  );
}

function venueLabel(venue: MadridVenue): string {
  const parts = [venue.name];
  if (venue.street) {
    parts.push(venue.street);
  }
  if (venue.area && venue.area !== venue.name) {
    parts.push(venue.area);
  }
  return parts.join(', ');
}

function venueSearchText(venue: MadridVenue): string {
  return [venue.name, venue.street, venue.area, venueLabel(venue)].join(' ').toLowerCase();
}
