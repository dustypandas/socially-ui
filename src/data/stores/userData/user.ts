import { members } from '../dummyData.ts';
import type { MemberProfile, MemberQuestionAnswer } from '@src/common-libs/types';

export type SessionUser = MemberProfile & {
  email: string;
  password: string;
};

export const sessionState = {
  isLoggedIn: false,
};

const member = members[7];
export const sessionUser: SessionUser = {
  id: member.id,
  label: member.name.split(' ')[0]!,
  slug: member.id,
  imageUrl: './assets/dummy-data/member-sam.jpg',
  lat: member.lat,
  lng: member.lng,
  firstName: 'James',
  lastName: 'Wright',
  city: 'Madrid, Spain',
  inCurrCitySince: new Date('2020-01'),
  prevCountries: ['United Kingdom'],
  homeArea: 'Tribunal',
  email: 'test@test.com',
  password: 'test',
};

export const sessionUserQuestionResponses: MemberQuestionAnswer[] = [
  {
    questionId: 'in-madrid-since',
    memberId: member.id,
    question: 'For how long have you been in Madrid?',
    answer: '2 Years',
  },
];
