import { communities, members, toMemberAvatar } from '../dummyData.ts';
import type { CommunityBasic, HomeEventIdsMap, HomeProfileMember, HomeSectionId } from '@src/common-libs/types';

export const tempResolvedHomeSections: HomeSectionId[] = [];

export const homeMyInterestsEventIdsMap: HomeEventIdsMap = {
  'lightning-talks': true,
  'open-mic-storytelling': true,
  'urban-sketching': true,
  'open-air-lindy-hop-class': true,
  'wine-tasting-event': true,
};

export const homeAttendingEventIdsMap: HomeEventIdsMap = {
  'lightning-talks': true,
  'open-mic-storytelling': true,
};

export const homeDiscoverEventIdsMap: HomeEventIdsMap = {
  'psychedelic-sharing-circle': true,
  'urban-sketching': true,
  'open-air-lindy-hop-class': true,
  'wine-tasting-event': true,
};

export const homeFreshCommunities: CommunityBasic[] = [
  'community-new-1',
  'community-new-2',
].map(
  id => communities.find(community => community.id === id)!,
);

export const homeNewMembers: HomeProfileMember[] = [
  {
    ...toMemberAvatar(members[1]),
    communityName: communities[1].name,
    basicDetails: [
      { id: 'in-madrid-since', question: 'In Madrid since', answer: '1 Year' },
      { id: 'previously-lived-in', question: 'Previously lived in', answer: 'UK' },
    ],
    otherDetails: [
      { id: '5-minute-topic', question: "what's your 5 minute topic?", answer: 'Rock climbing' },
    ],
  },
  {
    ...toMemberAvatar(members[5]),
    communityName: communities[0].name,
    basicDetails: [
      { id: 'in-madrid-since', question: 'In Madrid since', answer: '1 Year' },
      { id: 'previously-lived-in', question: 'Previously lived in', answer: 'China' },
    ],
    otherDetails: [
      { id: 'fun-topic', question: "What would be a fun topic for future stories?", answer: 'Cherished memories' },
    ],
  },
  {
    ...toMemberAvatar(members[14]),
    communityName: communities[3].name,
    basicDetails: [
      { id: 'in-madrid-since', question: 'In Madrid since', answer: '6 Months' },
      { id: 'previously-lived-in', question: 'Previously lived in', answer: 'Germany' },
    ],
    otherDetails: [
      { id: 'how-long-dancing', question: "For how long have you been dancing?", answer: '4 years' },
    ],
  },
];
