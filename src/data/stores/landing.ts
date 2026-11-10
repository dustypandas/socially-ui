import type { EventBasic, LandingMapLocation, LandingInterest } from '@src/common-libs/types';
import { events } from './dummyData.ts';

// TODO demo only... long term landing data shouldn't require fetch

export const landingMapLocations: LandingMapLocation[] = [
  { name: 'Chamberí', lat: 40.4340, lng: -3.7031 },
  { name: 'Malasaña', lat: 40.4267, lng: -3.7037 },
  { name: 'Salamanca', lat: 40.4300, lng: -3.6790 },
  { name: 'Chueca', lat: 40.4227, lng: -3.6978 },
  { name: 'Palacio', lat: 40.4155, lng: -3.7141 },
  { name: 'Retiro', lat: 40.4153, lng: -3.6844 },
  { name: 'La Latina', lat: 40.4115, lng: -3.7126 },
  { name: 'Lavapiés', lat: 40.4085, lng: -3.7008 },
];

export const landingInterests: LandingInterest[] = [
  {
    label: 'poetry',
    locationCounts: { Malasaña: 9, Lavapiés: 12, Chamberí: 7, Retiro: 9 },
    imageUrl: '/assets/dummy-data/event-story.avif',
  },
  {
    label: 'jazz',
    locationCounts: { Malasaña: 6, Lavapiés: 8, 'La Latina': 10, Salamanca: 5 },
    imageUrl: '/assets/dummy-data/community-dance.avif',
  },
  {
    label: 'bachata',
    locationCounts: { Chamberí: 8, Malasaña: 7, Salamanca: 6, Palacio: 5 },
    imageUrl: '/assets/dummy-data/event-swing.avif',
  },
  {
    label: 'improv-theatre',
    locationCounts: { Lavapiés: 11, Malasaña: 8, Chueca: 6, 'La Latina': 5 },
    imageUrl: '/assets/dummy-data/event-circle.avif',
  },
  {
    label: 'wild-camping',
    locationCounts: { Retiro: 4, Salamanca: 3, Chamberí: 5, Palacio: 3 },
    imageUrl: '/assets/dummy-data/community-freshers.avif',
  },
  {
    label: 'wine-tasting',
    locationCounts: { 'La Latina': 9, Malasaña: 7, Salamanca: 8, Chueca: 6 },
    imageUrl: '/assets/dummy-data/event-wine.jpg',
  },
];

export const landingEvents: EventBasic[] = [
  'lightning-talks',
  'psychedelic-sharing-circle',
  'open-mic-storytelling',
  'urban-sketching',
  'open-air-lindy-hop-class',
  'wine-tasting-event',
].map(id => events.find(item => item.id === id)!);

export function getLandingInterestTotalCount(interest: LandingInterest): number {
  return Object.values(interest.locationCounts).reduce((sum, count) => sum + count, 0);
}
