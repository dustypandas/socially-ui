import { useState } from 'react';
import type { Venue } from '@src/common-libs/types';
import { MapContainer, Overlay } from '@src/components';
import './editor-location-overlay.css';

const VENUES: Venue[] = [
  {
    id: 'polylogue',
    name: 'Espacio Polylogue',
    nearestMetro: '',
    address: 'Calle de la Escalinata 8',
    label: 'Palacio',
    lat: 40.4254,
    lng: -3.7038,
  },
  {
    id: 'palacio',
    name: 'Madrid Palacio',
    nearestMetro: '',
    address: '',
    label: 'Palacio',
    lat: 40.4155,
    lng: -3.7141,
  },
  {
    id: 'tropicana',
    name: 'Tropicana',
    nearestMetro: '',
    address: '',
    label: 'Chueca',
    lat: 40.4227,
    lng: -3.6978,
  },
  {
    id: 'centro',
    name: 'Centro',
    nearestMetro: '',
    address: '',
    label: 'Centro',
    lat: 40.4168,
    lng: -3.7038,
  },
  {
    id: 'centrocentro',
    name: 'CentroCentro',
    nearestMetro: '',
    address: '',
    label: 'Centro',
    lat: 40.4189,
    lng: -3.6919,
  },
  {
    id: 'retiro',
    name: 'Parque del Retiro',
    nearestMetro: '',
    address: '',
    label: 'Retiro',
    lat: 40.4153,
    lng: -3.6844,
  },
  {
    id: 'wine-bar',
    name: 'Wine Bar',
    nearestMetro: '',
    address: '',
    label: 'Malasaña',
    lat: 40.424,
    lng: -3.702,
  },
  {
    id: 'cafe-comercial',
    name: 'Café Comercial',
    nearestMetro: '',
    address: '',
    label: 'Bilbao',
    lat: 40.4201,
    lng: -3.7035,
  },
  {
    id: 'prado',
    name: 'Museo del Prado',
    nearestMetro: '',
    address: '',
    label: 'Retiro',
    lat: 40.4138,
    lng: -3.6921,
  },
  {
    id: 'malasana',
    name: 'Malasaña',
    nearestMetro: '',
    address: '',
    label: 'Malasaña',
    lat: 40.4267,
    lng: -3.7037,
  },
  {
    id: 'chueca',
    name: 'Chueca',
    nearestMetro: '',
    address: '',
    label: 'Chueca',
    lat: 40.4227,
    lng: -3.6978,
  },
];

type EditorLocationOverlayProps = {
  isOpen: boolean;
  value: string;
  onClose: () => void;
  onSet: (value: string) => void;
};

export function EditorLocationOverlay({
  isOpen,
  value,
  onClose,
  onSet,
}: EditorLocationOverlayProps) {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [wasOpen, setWasOpen] = useState(isOpen);

  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) {
      const match = VENUES.find(venue => venueLabel(venue) === value);
      setSelectedId(match?.id ?? null);
      setQuery(match ? venueLabel(match) : '');
    }
  }

  const selected = VENUES.find(venue => venue.id === selectedId) ?? null;
  const normalizedQuery = query.trim().toLowerCase();
  const matches = normalizedQuery
    ? VENUES.filter(venue => venueSearchText(venue).includes(normalizedQuery))
    : [];
  const showMatches = matches.length > 0 && (!selected || query !== venueLabel(selected));

  return (
    <Overlay isOpen={isOpen} onClose={onClose} title="Venue & Address">
      <div className="editor-location-overlay">
        <div className="editor-location-overlay__search">
          <input
            type="text"
            className="editor-location-overlay__search-input"
            placeholder="Search Madrid..."
            value={query}
            onChange={event => {
              setQuery(event.target.value);
              setSelectedId(null);
            }}
          />
          {showMatches ? (
            <ul className="editor-location-overlay__results">
              {matches.map(venue => (
                <li key={venue.id} className="editor-location-overlay__result">
                  <button
                    type="button"
                    className="editor-location-overlay__result-button"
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
        <div className="editor-location-overlay__map">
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
          className="editor-location-overlay__set"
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

function venueLabel(venue: Venue): string {
  const parts = [venue.name];
  if (venue.address) {
    parts.push(venue.address);
  }
  if (venue.label && venue.label !== venue.name) {
    parts.push(venue.label);
  }
  return parts.join(', ');
}

function venueSearchText(venue: Venue): string {
  return [venue.name, venue.address, venue.label, venueLabel(venue)].join(' ').toLowerCase();
}
