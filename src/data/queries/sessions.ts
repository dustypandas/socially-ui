import type { MemberProfile, MemberQuestionAnswer } from '@src/common-libs/types';
import {
  sessionState,
  SessionUser,
  sessionUser,
  sessionUserQuestionResponses,
} from '../stores/userData/index.ts';

export async function getSessionUser(): Promise<MemberProfile | null> {
  if (!sessionState.isLoggedIn) return null;

  return toMemberProfile(sessionUser);
}

export async function getSessionUserQuestionAnswers(): Promise<MemberQuestionAnswer[]> {
  if (!sessionState.isLoggedIn) {
    return [];
  }

  return sessionUserQuestionResponses;
}

function toMemberProfile(user: SessionUser): MemberProfile {
  const {
    id,
    label,
    slug,
    imageUrl,
    lat,
    lng,
    firstName,
    lastName,
    city,
    inCurrCitySince,
    prevCountries,
    homeArea,
  } = user;

  return {
    id,
    slug,
    label,
    imageUrl,
    lat,
    lng,
    firstName,
    lastName,
    city,
    inCurrCitySince,
    prevCountries,
    homeArea,
  };
}