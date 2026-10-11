import type { ReactNode } from 'react';
import type { EventBasic, MapLocation } from '@src/common-libs/types';

export function nameAndOthersLabel(members: { label: string }[]): ReactNode {
  const primary = members[0]?.label;

  return (
    <>
      <strong>{primary}</strong>
      {members.length > 1 && (
        <>
          {' '}
          and {members.length - 1} {members.length > 2 ? 'others' : 'other'}
        </>
      )}
    </>
  );
}

export function getMapLocationsFromEvents(
  events: EventBasic[],
): MapLocation[] {
  return events.map(event => ({
    label: event.mapLocation.label,
    lat: event.mapLocation.lat,
    lng: event.mapLocation.lng,
  }));
}
