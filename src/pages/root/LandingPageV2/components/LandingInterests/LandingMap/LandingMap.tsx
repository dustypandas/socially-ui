import { useEffect, useRef } from 'react';
import Leaflet from 'leaflet';
import {
  MapContainer as LeafletMapContainer,
  TileLayer,
  useMap,
} from 'react-leaflet';
import type { LandingMapLocation } from '@src/common-libs/types';
import type { LandingMarkerView } from '../../../hooks/useLandingInterestMotion';
import 'leaflet/dist/leaflet.css';
import './landing-map.css';

const MADRID_CENTER: Leaflet.LatLngExpression = [40.4168, -3.7038];
const LANDING_BADGE_SIZE = 32;

type LandingMapProps = {
  locations: LandingMapLocation[];
  markers: LandingMarkerView[];
};

function createBadge() {
  const badge = document.createElement('div');
  badge.className = 'landing-map-badge';
  const graphic = document.createElement('span');
  graphic.className = 'landing-map-badge__graphic';
  const count = document.createElement('span');
  count.className = 'landing-map-badge__count';
  graphic.append(count);
  badge.append(graphic);
  return badge;
}

function updateBadge(badge: HTMLElement, marker: LandingMarkerView) {
  const graphic = badge.querySelector('.landing-map-badge__graphic');
  const count = badge.querySelector('.landing-map-badge__count');
  if (count) {
    count.textContent = String(marker.count);
  }
  graphic?.classList.toggle('landing-map-badge__graphic--present', marker.isPresent);
  graphic?.setAttribute('style', `--stagger: ${marker.staggerMs}ms`);
}

// Keep the same badge nodes across interest changes so count fades and stagger can run.
// Recreating the Leaflet icons would remount the badges and restart the animation.
function LandingMapLayer({ locations, markers }: LandingMapProps) {
  const map = useMap();
  const badgesRef = useRef(new Map<string, HTMLElement>());

  useEffect(() => {
    const points = locations.map(location => [location.lat, location.lng] as Leaflet.LatLngTuple);
    const leafletMarkers: Leaflet.Marker[] = [];
    const badges = badgesRef.current;
    badges.clear();

    function fitMap() {
      map.invalidateSize();
      if (points.length === 0) return;
      map.fitBounds(points, { padding: [28, 28], animate: false });
    }

    for (const location of locations) {
      const badge = createBadge();
      badges.set(location.name, badge);

      const icon = Leaflet.divIcon({
        className: 'landing-map-badge-icon',
        html: badge,
        iconSize: [LANDING_BADGE_SIZE, LANDING_BADGE_SIZE],
        iconAnchor: [LANDING_BADGE_SIZE / 2, LANDING_BADGE_SIZE / 2],
      });

      const leafletMarker = Leaflet.marker([location.lat, location.lng], {
        icon,
        interactive: false,
        keyboard: false,
      });
      leafletMarker.addTo(map);
      leafletMarkers.push(leafletMarker);
    }

    fitMap();
    window.addEventListener('resize', fitMap);

    return () => {
      window.removeEventListener('resize', fitMap);
      for (const leafletMarker of leafletMarkers) {
        leafletMarker.remove();
      }
      badges.clear();
    };
  }, [map, locations]);

  useEffect(() => {
    for (const marker of markers) {
      const badge = badgesRef.current.get(marker.name);
      if (!badge) continue;
      updateBadge(badge, marker);
    }
  }, [locations, markers]);

  return null;
}

export function LandingMap({ locations, markers }: LandingMapProps) {
  return (
    <div className="landing-map">
      <LeafletMapContainer
        center={MADRID_CENTER}
        zoom={13}
        scrollWheelZoom={false}
        className="landing-map__canvas"
        attributionControl={false}
        dragging={false}
        zoomControl={false}
        doubleClickZoom={false}
        touchZoom={false}
        boxZoom={false}
        keyboard={false}
      >
        <LandingMapLayer locations={locations} markers={markers} />
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      </LeafletMapContainer>
    </div>
  );
}
