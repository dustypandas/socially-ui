import { communities, members, toMemberAvatar } from '../dummyData.ts';
import type { CommunityBasic, HomeFeedMember } from '@src/common-libs/types';

export const homeEventIdsForMe: string[] = [
  'lightning-talks',
  'open-mic-storytelling',
  'urban-sketching',
  'open-air-lindy-hop-class',
  'wine-tasting-event',
];

export const homeAttendingEventStatuses: Record<string, 'attending' | 'late'> = {
  'lightning-talks': 'attending',
  'open-mic-storytelling': 'late',
};

export const homeEventIdsAttending: string[] = Object.keys(homeAttendingEventStatuses);

export const homeEventIdsDiscover: string[] = [
  'psychedelic-sharing-circle',
  'urban-sketching',
  'open-air-lindy-hop-class',
  'wine-tasting-event',
];

export const homeFreshCommunities: CommunityBasic[] = [
  'community-new-1',
  'community-new-2',
].map(
  id => communities.find(community => community.id === id)!,
);

export const homeNewMembers: HomeFeedMember[] = [
  {
    ...toMemberAvatar(members[1]),
    communityName: communities[1].name,
    questionAnswers: [
      { question: 'In Madrid since', answer: '1 Year' },
      { question: 'Previously lived in', answer: 'UK' },
      { question: "what's your 5 minute topic?", answer: 'Rock climbing' },
    ],
  },
  {
    ...toMemberAvatar(members[5]),
    communityName: communities[0].name,
    questionAnswers: [
      { question: 'In Madrid since', answer: '1 Year' },
      { question: 'Previously lived in', answer: 'China' },
      { question: 'What would be a fun topic for future stories?', answer: 'Cherished memories' },
    ],
  },
  {
    ...toMemberAvatar(members[14]),
    communityName: communities[3].name,
    questionAnswers: [
      { question: 'In Madrid since', answer: '6 Months' },
      { question: 'Previously lived in', answer: 'Germany' },
      { question: 'For how long have you been dancing?', answer: '4 years' },
    ],
  },
];
