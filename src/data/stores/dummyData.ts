import type { CommunityAvatar, CommunityBasic, CommunityJoinConditions, CommunityMemberRequest, CommunityMemberWithCommunityAvatar, CommunityMemberWithMemberAvatar, EventAttendeesSummary, EventAttendeeAvatar, EventBasic, EventLink, EventReview, InterestComplete, InterestFollowerRole, Link, MapLocation, MemberAvatar, MemberProfile, MemberQuestionAnswer } from '@src/common-libs/types';
// DiscussionPost

export const MEMBER_AVATAR_URLS = [
  './assets/dummy-data/member-peter.webp',
  './assets/dummy-data/member-maria.jpg',
  './assets/dummy-data/member-achi.avif',
  './assets/dummy-data/member-olivia.jpg',
  './assets/dummy-data/member-caro.jpg',
  './assets/dummy-data/member-dom.jpg',
  './assets/dummy-data/member-chloe.jpg',
  './assets/dummy-data/member-lucy.jpg',
  './assets/dummy-data/member-sam.jpg',
];

export const members = [
  { id: 'organiser-peter', name: 'Peter C', lat: 40.4168, lng: -3.7038 },
  { id: 'organiser-maria', name: 'Maria M', lat: 40.4236, lng: -3.6947 },
  { id: 'organiser-achi', name: 'Achi J', lat: 40.4095, lng: -3.6924 },
  { id: 'member-4', name: 'Marco Silva', lat: 40.4289, lng: -3.7177 },
  { id: 'member-5', name: 'Elena Torres', lat: 40.4050, lng: -3.7126 },
  { id: 'member-6', name: 'David Kim', lat: 40.4378, lng: -3.6795 },
  { id: 'member-7', name: 'Sofia Mendez', lat: 40.3925, lng: -3.6974 },
  { id: 'member-8', name: 'James Wright', lat: 40.4193, lng: -3.6889 },
  { id: 'member-9', name: 'Isabel Moreno', lat: 40.4312, lng: -3.7031 },
  { id: 'member-10', name: 'Tomás Navarro', lat: 40.4147, lng: -3.7264 },
  { id: 'member-11', name: 'Priya Patel', lat: 40.4012, lng: -3.6758 },
  { id: 'member-12', name: 'Hugo Blanco', lat: 40.4255, lng: -3.6882 },
  { id: 'member-13', name: 'Marta Ortega', lat: 40.4340, lng: -3.7105 },
  { id: 'member-14', name: 'Luis Herrera', lat: 40.4088, lng: -3.7150 },
  { id: 'member-15', name: 'Clara Vidal', lat: 40.4210, lng: -3.7012 },
  { id: 'member-16', name: 'Pablo Serrano', lat: 40.3980, lng: -3.7080 },
  { id: 'member-17', name: 'Nuria Castillo', lat: 40.4305, lng: -3.6820 },
  { id: 'member-18', name: 'Javier Romero', lat: 40.4120, lng: -3.6785 },
  { id: 'member-19', name: 'Beatriz León', lat: 40.4260, lng: -3.7240 },
  { id: 'member-20', name: 'Raúl Iglesias', lat: 40.4035, lng: -3.6900 },
  { id: 'member-21', name: 'Carmen Díaz', lat: 40.4185, lng: -3.7310 },
  { id: 'member-22', name: 'Diego Molina', lat: 40.3057, lng: -3.7327 },
  { id: 'member-23', name: 'Laura Santos', lat: 40.3272, lng: -3.7635 },
  { id: 'member-24', name: 'Álvaro Peña', lat: 40.3223, lng: -3.8650 },
  { id: 'member-25', name: 'Paula Ríos', lat: 40.2842, lng: -3.7941 },
  { id: 'member-26', name: 'Sergio Campos', lat: 40.4818, lng: -3.3639 },
  { id: 'member-27', name: 'Irene Guerrero', lat: 40.4560, lng: -3.6880 },
  { id: 'member-28', name: 'Miguel Arias', lat: 40.4470, lng: -3.6950 },
  { id: 'member-29', name: 'Rocío Luna', lat: 40.4400, lng: -3.7200 },
  { id: 'member-30', name: 'Fernando Cruz', lat: 40.4350, lng: -3.7350 },
  { id: 'member-31', name: 'Silvia Paredes', lat: 40.3900, lng: -3.7200 },
  { id: 'member-32', name: 'Andrés Vega', lat: 40.3850, lng: -3.7400 },
  { id: 'member-33', name: 'Eva Delgado', lat: 40.3780, lng: -3.7100 },
  { id: 'member-34', name: 'Rubén Fuentes', lat: 40.3700, lng: -3.6800 },
  { id: 'member-35', name: 'Teresa Gil', lat: 40.3650, lng: -3.6500 },
  { id: 'member-36', name: 'Iván Marín', lat: 40.4500, lng: -3.6700 },
  { id: 'member-37', name: 'Alba Nieto', lat: 40.4600, lng: -3.6500 },
  { id: 'member-38', name: 'Óscar Reyes', lat: 40.4700, lng: -3.6300 },
  { id: 'member-39', name: 'Cristina Soler', lat: 40.4100, lng: -3.6500 },
  { id: 'member-40', name: 'Víctor Aguilera', lat: 40.4000, lng: -3.6300 },
].map((member, index) => ({
  ...member,
  avatar: MEMBER_AVATAR_URLS[index % MEMBER_AVATAR_URLS.length],
}));

const interestSeeds = [
  {
    label: 'cycling',
    category: 'Sport',
    followerIds: [
      'member-1', 'member-2', 'member-3', 'member-4', 'member-5',
      'member-6', 'member-7', 'member-8', 'member-9', 'member-10',
      'member-11', 'member-12', 'member-13', 'member-14', 'member-15',
    ],
    // externalLinks: [
    //   {
    //     label: 'Madrid Cycling Club',
    //     href: 'https://www.meetup.com/example-madrid-cycling-club',
    //   },
    //   {
    //     label: 'Strava Madrid Riders',
    //     href: 'https://www.strava.com/clubs/example-madrid-riders',
    //   },
    // ],
  },
  {
    label: 'hiking',
    category: 'Sport',
    followerIds: [
      'member-2', 'member-5', 'member-8', 'member-11', 'member-14',
      'member-16', 'member-17', 'member-18', 'member-19', 'member-20',
    ],
    // externalLinks: [
    //   {
    //     label: 'Madrid Hikers Meetup',
    //     href: 'https://www.meetup.com/example-madrid-hikers',
    //   },
    // ],
  },
  {
    label: 'tennis',
    category: 'Sport',
    followerIds: [
      'member-1', 'member-2', 'member-3', 'member-4', 'member-5',
      'member-6', 'member-7', 'member-8', 'member-9', 'member-10',
      'member-11', 'member-12', 'member-13', 'member-14', 'member-15',
      'member-16', 'member-17', 'member-18', 'member-19', 'member-20',
      'member-21', 'member-22', 'member-23', 'member-24', 'member-25',
      'member-26', 'member-27', 'member-28', 'member-29', 'member-30',
      'member-31',
    ],
    // externalLinks: [
    //   {
    //     label: 'Local Tennis Ladder group',
    //     href: 'https://chat.whatsapp.com/example-tennis-ladder',
    //   },
    // ],
  },
  {
    label: 'unicycling',
    category: 'Sport',
    followerIds: [
      'member-10', 'member-11', 'member-12', 'member-13', 'member-14',
      'member-15', 'member-16', 'member-17', 'member-18', 'member-19',
      'member-20', 'member-21', 'member-22', 'member-23', 'member-24',
    ],
    // externalLinks: [
    //   {
    //     label: 'Unicycle Madrid community',
    //     href: 'https://www.meetup.com/example-unicycle-madrid',
    //   },
    // ],
  },
  {
    label: 'painting',
    category: 'Creative',
    followerIds: [
      'member-3', 'member-6', 'member-9', 'member-12', 'member-15',
      'member-18', 'member-21', 'member-24', 'member-25', 'member-27',
      'member-30', 'member-33',
    ],
    // externalLinks: [
    //   {
    //     label: 'Madrid Art Studio group',
    //     href: 'https://www.meetup.com/example-madrid-art-studio',
    //   },
    // ],
  },
  {
    label: 'tango',
    category: 'Creative',
    followerIds: [
      'member-4', 'member-8', 'member-12', 'member-16', 'member-20',
      'member-24', 'member-28', 'member-32',
    ],
    // externalLinks: [
    //   {
    //     label: 'Tango Milonga Madrid',
    //     href: 'https://www.meetup.com/example-tango-milonga-madrid',
    //   },
    // ],
  },
  {
    label: 'self-development',
    category: 'Self Care',
    followerIds: ['member-5', 'member-10', 'member-15'],
    // externalLinks: [
    //   {
    //     label: 'Personal Growth Book Club',
    //     href: 'https://chat.whatsapp.com/example-personal-growth-book-club',
    //   },
    // ],
  },
  {
    label: 'yoga',
    category: 'Self Care',
    followerIds: [
      'member-1', 'member-2', 'member-3', 'member-4', 'member-5',
      'member-6', 'member-7', 'member-8', 'member-9', 'member-10',
      'member-11', 'member-12', 'member-13', 'member-14', 'member-15',
      'member-16', 'member-17', 'member-18', 'member-19', 'member-20',
      'member-21',
    ],
    // externalLinks: [
    //   {
    //     label: 'Madrid Yoga Circle',
    //     href: 'https://www.meetup.com/example-madrid-yoga-circle',
    //   },
    // ],
  },
  {
    label: 'dinosaurs',
    category: 'General',
    followerIds: ['member-22', 'member-23', 'member-24', 'member-25', 'member-26'],
    // externalLinks: [
    //   {
    //     label: 'Paleontology Enthusiasts forum',
    //     href: 'https://www.example.com/paleontology-enthusiasts',
    //   },
    // ],
  },
  {
    label: 'chess',
    category: 'General',
    followerIds: [
      'member-6', 'member-7', 'member-8', 'member-9', 'member-10',
      'member-11', 'member-12', 'member-13', 'member-14', 'member-15',
      'member-16', 'member-17', 'member-18', 'member-19', 'member-20',
    ],
    // externalLinks: [
    //   {
    //     label: 'Madrid Chess Club',
    //     href: 'https://www.meetup.com/example-madrid-chess-club',
    //   },
    // ],
  },
  {
    label: 'boardgames',
    category: 'General',
    followerIds: [
      'member-1', 'member-2', 'member-3', 'member-4', 'member-5',
      'member-6', 'member-7', 'member-8', 'member-9', 'member-10',
      'member-11', 'member-12', 'member-13', 'member-14', 'member-15',
      'member-16', 'member-17', 'member-18', 'member-19', 'member-20',
      'member-21', 'member-22', 'member-23', 'member-24', 'member-25',
      'member-26', 'member-27', 'member-28', 'member-29', 'member-30',
    ],
    // externalLinks: [
    //   {
    //     label: 'Board Game Night Madrid',
    //     href: 'https://www.meetup.com/example-board-game-night-madrid',
    //   },
    // ],
  },
  {
    label: 'ai',
    category: 'General',
    followerIds: [
      'member-11', 'member-12', 'member-13', 'member-14', 'member-15',
      'member-16', 'member-17', 'member-18', 'member-19', 'member-20',
      'member-21', 'member-22', 'member-23', 'member-24', 'member-25',
      'member-26', 'member-27', 'member-28', 'member-29', 'member-30',
      'member-31', 'member-32', 'member-33', 'member-34', 'member-35',
    ],
    // externalLinks: [
    //   {
    //     label: 'AI Builders Madrid',
    //     href: 'https://www.meetup.com/example-ai-builders-madrid',
    //   },
    // ],
  },
  {
    label: 'cooking',
    category: 'General',
    followerIds: ['member-36', 'member-37', 'member-38'],
    // externalLinks: [
    //   {
    //     label: 'Home Cooks Madrid',
    //     href: 'https://chat.whatsapp.com/example-home-cooks-madrid',
    //   },
    // ],
  },
  {
    label: 'psychedelics',
    category: 'General',
    followerIds: [
      'member-33', 'member-34', 'member-35', 'member-36',
      'member-37', 'member-38', 'member-39', 'member-40',
    ],
    // externalLinks: [
    //   {
    //     label: 'Integration Circle',
    //     href: 'https://www.example.com/integration-circle',
    //   },
    // ],
  },
  {
    label: 'spanish',
    category: 'Languages',
    followerIds: [
      'member-1', 'member-2', 'member-3', 'member-4', 'member-5',
      'member-6', 'member-7', 'member-8', 'member-9', 'member-10',
      'member-11', 'member-12', 'member-13', 'member-14', 'member-15',
      'member-16', 'member-17', 'member-18',
    ],
  },
  {
    label: 'german',
    category: 'Languages',
    followerIds: [
      'member-19', 'member-20', 'member-21', 'member-22', 'member-23',
      'member-24', 'member-25', 'member-26', 'member-27', 'member-28',
      'member-29', 'member-30',
    ],
    // externalLinks: [
    //   {
    //     label: 'German Conversation Café',
    //     href: 'https://www.meetup.com/example-german-conversation-cafe',
    //   },
    // ],
  },
  {
    label: 'mandarin',
    category: 'Languages',
    followerIds: [
      'member-5', 'member-10', 'member-15', 'member-20', 'member-25',
      'member-30', 'member-31', 'member-32', 'member-33', 'member-34',
      'member-35', 'member-36', 'member-37', 'member-38',
    ],
    // externalLinks: [
    //   {
    //     label: 'Mandarin Exchange Madrid',
    //     href: 'https://www.meetup.com/example-mandarin-exchange-madrid',
    //   },
    // ],
  },
  {
    label: 'french',
    category: 'Languages',
    followerIds: [
      'member-2', 'member-3', 'member-6', 'member-7', 'member-11',
      'member-12', 'member-16', 'member-17', 'member-21', 'member-22',
      'member-26', 'member-27', 'member-32', 'member-33', 'member-37',
      'member-40',
    ],
    // externalLinks: [
    //   {
    //     label: 'French Table Talk group',
    //     href: 'https://chat.whatsapp.com/example-french-table-talk',
    //   },
    // ],
  },
];

export const interests: InterestComplete[] = interestSeeds.map(interest => ({
  ...interest,
  followersCount: interest.followerIds.length,
}));

export const ORGANISERS: Record<'achi' | 'peter' | 'maria', MemberAvatar> = {
  'achi': toMemberHostAvatar(members[2]),
  'peter': toMemberHostAvatar(members[0]),
  'maria': toMemberHostAvatar(members[1]),
};

function getDynamicAttendees(attendeesCount: number) {
  const attendeeAvatarsCount = Math.min(7, Math.ceil(attendeesCount / 10));

  return {
    attendeesCount,
    visibleAttendees: members.slice(0, attendeeAvatarsCount)
      .map(member => toMemberAvatar(member)),
  };
}

export const memberForOneProfile: MemberProfile = {
  ...ORGANISERS.maria,
  firstName: 'Maria',
  lastName: 'Miku',
  city: 'Madrid, Spain',
  inCurrCitySince: new Date('2025-01'),
  prevCountries: ['United Kingdom', 'Spain', 'France'],
  homeArea: 'Tribunal',
  lat: 40.42624,
  lng: -3.70109,
};

export const communities: CommunityBasic[] = [
  {
    id: 'freshers-of-madrid',
    name: 'Freshers of Madrid',
    imageUrl: './assets/dummy-data/community-freshers.avif',
    slug: 'freshers-of-madrid',
    membersCount: 360,
    ratingValue: 4.8,
    ratingsCount: 106,
    descriptionText: 'A community for recent arrivers and international residents exploring and building new lives in Madrid. Connect with students, expats and nomads on a similar journey.',
    description: 'A community for recent arrivers and international residents exploring and building new lives in Madrid. Connect with students, expats and nomads on a similar journey.',
    interests: ['expats', 'international', 'networking', 'social'],
  },
  {
    id: 'polylogue-madrid',
    name: 'Polylogue Madrid: share • learn • inspire',
    imageUrl: './assets/dummy-data/community-polylogue.avif',
    slug: 'polylogue-madrid',
    membersCount: 841,
    ratingValue: 4.7,
    ratingsCount: 188,
    descriptionText: 'Meet people who share diverse interests, eclectic curiosities, and uncommon perspectives. Fortnightly Lightning Talks with short presentations and open questions.',
    description: 'Meet people who share diverse interests, eclectic curiosities, and uncommon perspectives. Fortnightly Lightning Talks with short presentations and open questions.',
    interests: ['talks', 'learning', 'ideas', 'curiosity'],
  },
  {
    id: 'conscious-collective',
    name: 'The Conscious Collective',
    imageUrl: './assets/dummy-data/community-conscious.avif',
    slug: 'conscious-collective',
    membersCount: 258,
    ratingValue: 4.9,
    ratingsCount: 34,
    descriptionText: 'An international community for explorers of counter-culture, growth, philosophies, altered states of consciousness and spirituality in Madrid.',
    description: 'An international community for explorers of counter-culture, growth, philosophies, altered states of consciousness and spirituality in Madrid.',
    interests: ['spirituality', 'wellness', 'philosophy', 'counter-culture'],
  },
  {
    id: 'happy-feet',
    name: 'Happy Feet',
    imageUrl: './assets/dummy-data/community-dance.avif',
    slug: 'happy-feet',
    membersCount: 7,
    ratingValue: 0,
    ratingsCount: 0,
    descriptionText: 'An international community for lovers of partner dancing in Madrid — Salsa, Bachata, Tango and Swing.',
    description: 'An international community for lovers of partner dancing in Madrid — Salsa, Bachata, Tango and Swing.',
    interests: ['dance', 'salsa', 'bachata', 'tango', 'swing'],
  },
  {
    id: 'literature-philosophy',
    name: 'Literature and Philosophy Reading Group',
    imageUrl: './assets/dummy-data/community-philosophy.webp',
    slug: 'literature-philosophy',
    membersCount: 334,
    ratingValue: 4.8,
    ratingsCount: 17,
    descriptionText: 'For people interested in reading and discussing themes in philosophy and literature through close readings of classics in both subjects.',
    description: 'For people interested in reading and discussing themes in philosophy and literature through close readings of classics in both subjects.',
    interests: ['literature', 'philosophy', 'reading', 'discussion'],
  },
  {
    id: 'madrid-sketch-squad',
    name: 'The Madrid Sketch Squad',
    imageUrl: './assets/dummy-data/community-sketch.avif',
    slug: 'madrid-sketch-squad',
    membersCount: 1456,
    ratingValue: 4.8,
    ratingsCount: 367,
    descriptionText: 'A bilingual drawing group based in Madrid. Discover the city and explore pencils, watercolor, architecture and landscapes — no experience required.',
    description: 'A bilingual drawing group based in Madrid. Discover the city and explore pencils, watercolor, architecture and landscapes — no experience required.',
    interests: ['art', 'drawing', 'sketching', 'creative'],
  },
  {
    id: 'community-new-1',
    name: 'Madrid Run Club',
    imageUrl: './assets/dummy-data/community-dance.avif',
    slug: 'community-new-1',
    membersCount: 42,
    ratingValue: 4.8,
    ratingsCount: 12,
    descriptionText: 'Weekly runs around the city',
    description: 'Weekly runs around the city',
    interests: ['running', 'fitness'],
  },
  {
    id: 'community-new-2',
    name: 'Board Game Nights',
    imageUrl: './assets/dummy-data/community-sketch.avif',
    slug: 'community-new-2',
    membersCount: 28,
    ratingValue: 4.6,
    ratingsCount: 8,
    descriptionText: 'Casual board game meetups',
    description: 'Casual board game meetups',
    interests: ['games', 'social'],
  },
];

function toCommunityAvatar(community: CommunityBasic): CommunityAvatar {
  return {
    id: community.id,
    slug: community.slug,
    name: community.name,
    imageUrl: community.imageUrl,
    descriptionText: community.descriptionText,
  };
}

const lightningTalksDescription = '5 speakers, 5 minute presentations, 5 diverse topics — followed by drinks and social.';

// for one specific community (polylogue madrid) only
export const communityMembersForOneCommunity: CommunityMemberWithMemberAvatar[] =
  Array.from({ length: 100 }, (_, index) => {
    const source = members[index % members.length];
    return {
      ...toMemberAvatar(source),
      id: `${source.id}-${index}`,
      attendedCount: [21, 14, 11, 8, 5, 3, 2, 1, 0][index] ?? 0,
      hostedCount: index < 3 ? [7, 3, 2][index] ?? 0 : 0,
      createdAt: getTimestampFromNow(-(index + 1), 19, 0),
      updatedAt: getTimestampFromNow(-((index * 7) % 40), 12, index % 60),
      isOrganiser: index < 3,
      status: 'member' as const,
      topInterests: [{ label: interests[index % interests.length].label }],
    };
  });

export const communityMemberRequestsForOneCommunity: CommunityMemberRequest[] = [
  {
    ...toMemberAvatar(members[9]),
    questionAnswers: [
      { question: 'In Madrid since', answer: '1 Year' },
      { question: 'Previously lived in', answer: 'Italy' },
      { question: "What's your 5 minute topic?", answer: 'Urban sketching' },
      { question: 'Why do you want to join this community?', answer: 'I love lightning talks and want to meet more curious people.' },
    ],
    status: 'pending',
    createdAt: getTimestampFromNow(-2, 19, 0),
  },
  {
    ...toMemberAvatar(members[10]),
    questionAnswers: [
      { question: 'In Madrid since', answer: '6 Months' },
      { question: 'Previously lived in', answer: 'France' },
      { question: "What's your 5 minute topic?", answer: 'Fermentation' },
      { question: 'Why do you want to join this community?', answer: 'Looking for a regular place to share odd little obsessions.' },
    ],
    status: 'pending',
    createdAt: getTimestampFromNow(-2, 19, 0),
  },
  {
    ...toMemberAvatar(members[11]),
    questionAnswers: [
      { question: 'In Madrid since', answer: '2 Years' },
      { question: 'Previously lived in', answer: 'Brazil' },
      { question: "What's your 5 minute topic?", answer: 'Night trains' },
    ],
    status: 'pending',
    createdAt: getTimestampFromNow(-2, 19, 0),
  },
];

const COMMUNITY_EVENT_LOCATIONS: MapLocation[] = [
  { label: 'Palacio', lat: 40.4155, lng: -3.7141 },
  { label: 'Malasaña', lat: 40.4267, lng: -3.7037 },
  { label: 'Chueca', lat: 40.4227, lng: -3.6978 },
  { label: 'Retiro', lat: 40.4153, lng: -3.6844 },
];

function createCommunityLightningEvent(
  idSuffix: string,
  daysFromNow: number,
  attendeeSeed: number,
  locationIndex: number,
): EventBasic {
  return {
    id: `polylogue-lightning-${idSuffix}`,
    title: 'Lightning Talks @ Maria Pandora',
    imageUrl: './assets/dummy-data/event-lightning.avif',
    slug: `polylogue-lightning-${idSuffix}`,
    startTime: getTimestampFromNow(daysFromNow, 19, 10),
    mapLocation: COMMUNITY_EVENT_LOCATIONS[locationIndex % COMMUNITY_EVENT_LOCATIONS.length],
    attendeesSummary: getDynamicAttendees(40 + (attendeeSeed % 15)),
    ratingValue: 4.7,
    ratingsCount: 95,
    descriptionText: lightningTalksDescription,
    visibility: 'public',
  };
}

export const futureEventsForOneCommunity: EventBasic[] = Array.from(
  { length: 15 },
  (_, index) => createCommunityLightningEvent(
    `future-${index + 1}`,
    3 + index * 4,
    index,
    index,
  ),
);

export const pastEventsForOneCommunity: EventBasic[] = Array.from(
  { length: 25 },
  (_, index) => createCommunityLightningEvent(
    `past-${index + 1}`,
    -(3 + index * 7),
    index,
    (index + 2) % COMMUNITY_EVENT_LOCATIONS.length,
  ),
);

export const entryConditionsForOneCommunity: CommunityJoinConditions = {
  questions: [
    {
      questionId: 'in-madrid-since',
      position: 1,
      question: 'For how long have you been in Madrid?',
      isRequired: true,
    },
    {
      questionId: '5-minute-topic',
      position: 2,
      question: 'What\'s your 5 minute topic?',
      isRequired: true,
    },
    {
      questionId: 'why-join',
      position: 3,
      question: 'Why do you want to join this community?',
    },
  ],
};

export const recentLocationsForOneCommunity: MapLocation[] = [
  { label: 'Palacio', lat: 40.4155, lng: -3.7141 },
  { label: 'Malasaña', lat: 40.4267, lng: -3.7037 },
  { label: 'Chueca', lat: 40.4227, lng: -3.6978 },
  { label: 'Retiro', lat: 40.4153, lng: -3.6844 },
];

//

export const events: EventBasic[] = [
  {
    id: 'lightning-talks',
    title: 'Lightning Talks @ Maria Pandora',
    imageUrl: './assets/dummy-data/event-lightning.avif',
    slug: 'lightning-talks',
    startTime: getTimestampFromNow(2, 13, 30),
    mapLocation: { label: 'Madrid Palacio, Opera', lat: 40.4155, lng: -3.7141 },
    attendeesSummary: getDynamicAttendees(47),
    ratingValue: 4.7,
    ratingsCount: 95,
    descriptionText: lightningTalksDescription,
    visibility: 'public',
    // eventInterests: ['AI'],
  },
  {
    id: 'open-mic-storytelling',
    title: 'Open Mic Storytelling @ Tropicana - "TRAVEL 🏞"',
    imageUrl: './assets/dummy-data/event-story.avif',
    slug: 'open-mic-storytelling',
    startTime: getTimestampFromNow(5, 19, 0),
    mapLocation: { label: 'Tropicana', lat: 40.4227, lng: -3.6978 },
    attendeesSummary: getDynamicAttendees(17),
    ratingValue: 4.8,
    ratingsCount: 106,
    descriptionText: 'Open mic night for true stories on the theme of travel — share yours or listen in.',
    visibility: 'member',
  },
  {
    id: 'psychedelic-sharing-circle',
    title: 'Psychedelic sharing circle',
    imageUrl: './assets/dummy-data/event-circle.avif',
    slug: 'psychedelic-sharing-circle',
    startTime: getTimestampFromNow(5, 17, 0),
    mapLocation: { label: 'Centro', lat: 40.4168, lng: -3.7038 },
    attendeesSummary: getDynamicAttendees(9),
    ratingValue: 4.9,
    ratingsCount: 34,
    descriptionText: 'A facilitated sharing circle for open conversation on psychedelic experiences and integration.',
    visibility: 'private',
    // eventInterests: ['Psychedelics'],
  },
  {
    id: 'urban-sketching',
    title: 'Urban sketching: CentroCentro',
    imageUrl: './assets/dummy-data/event-sketch.avif',
    slug: 'urban-sketching',
    startTime: getTimestampFromNow(5, 19, 30),
    mapLocation: { label: 'CentroCentro', lat: 40.4189, lng: -3.6919 },
    attendeesSummary: getDynamicAttendees(14),
    ratingValue: 4.8,
    ratingsCount: 367,
    descriptionText: 'Sketch Madrid architecture together at CentroCentro — all levels welcome, materials provided.',
    visibility: 'public',
    // eventInterests: ['Painting'],
  },
  {
    id: 'open-air-lindy-hop-class',
    title: 'Open Air Lindy Hop Class',
    imageUrl: './assets/dummy-data/event-swing.avif',
    slug: 'open-air-lindy-hop-class',
    startTime: getTimestampFromNow(9, 13, 0),
    mapLocation: { label: 'Parque del Retiro', lat: 40.4153, lng: -3.6844 },
    attendeesSummary: getDynamicAttendees(39),
    ratingValue: 4.9,
    ratingsCount: 106,
    descriptionText: 'Beginner-friendly Lindy Hop class outdoors in Retiro — no partner needed.',
    visibility: 'member',
    // eventInterests: ['Tango'],
  },
  {
    id: 'wine-tasting-event',
    title: 'Wine Tasting @ Monkeys Bar',
    imageUrl: './assets/dummy-data/event-wine.jpg',
    slug: 'wine-tasting-event',
    startTime: getTimestampFromNow(11, 18, 0),
    mapLocation: { label: 'Wine Bar', lat: 40.4240, lng: -3.7020 },
    attendeesSummary: getDynamicAttendees(15),
    ratingValue: 4.7,
    ratingsCount: 56,
    descriptionText: 'Guided tasting of Spanish wines with light bites — meet fellow newcomers over a glass.',
    visibility: 'private',
    // eventInterests: ['Cooking'],
  }
];

function toEventLink(event: EventBasic): EventLink {
  return {
    id: event.id,
    slug: event.slug,
    title: event.title,
  };
}

// for one specific event (lightning talks) only
export const communityForOneEvent: CommunityAvatar = toCommunityAvatar(communities[1]);

export const attendeesForOneEvent: EventAttendeesSummary = getDynamicAttendees(47);

export const attendeesListForOneEvent: EventAttendeeAvatar[] =
  Array.from({ length: attendeesForOneEvent.attendeesCount }, (_, index) => {
    const source = members[index % members.length];
    return {
      ...toEventAttendee(source, index),
      id: `${source.id}-attendee-${index}`,
    };
  });

export const reviewsForOneEvent: EventReview[] = [
  {
    event: toEventLink(events[0]),
    member: toMemberAvatar(members[0]),
    communityId: 'polylogue-madrid',
    ratingValue: 5,
    content: 'Great event!',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    event: toEventLink(events[0]),
    member: toMemberAvatar(members[1]),
    communityId: 'polylogue-madrid',
    ratingValue: 4,
    content: 'Good event!',
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
  },
  {
    event: toEventLink(events[0]),
    member: toMemberAvatar(members[2]),
    communityId: 'polylogue-madrid',
    ratingValue: 3,
    content: 'Ok event!',
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
  },
  {
    event: toEventLink(events[0]),
    member: toMemberAvatar(members[3]),
    communityId: 'polylogue-madrid',
    ratingValue: 5,
    content: 'Loved the discussion!',
    createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
  },
  {
    event: toEventLink(events[0]),
    member: toMemberAvatar(members[4]),
    communityId: 'polylogue-madrid',
    ratingValue: 4,
    content: 'Would attend again.',
    createdAt: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000),
  },
];

const COMMUNITY_REVIEW_CONTENTS = [
  'Great event!',
  'Good event!',
  'Ok event!',
  'A bit disappointing.',
  'Not for me.',
] as const;

export const reviewsForOneCommunity: EventReview[] =
  Array.from({ length: 40 }, (_, index) => {
    const sourceMember = members[index % members.length];
    const sourceEvent = pastEventsForOneCommunity[index % pastEventsForOneCommunity.length];
    const rating = [5, 4, 3, 2, 1][index % 5] ?? 5;

    return {
      event: toEventLink(sourceEvent),
      member: {
        ...toMemberAvatar(sourceMember),
        id: `${sourceMember.id}-${index}`,
      },
      communityId: 'polylogue-madrid',
      ratingValue: rating,
      content: COMMUNITY_REVIEW_CONTENTS[index % COMMUNITY_REVIEW_CONTENTS.length] ?? 'Great event!',
      createdAt: getTimestampFromNow(-index, 19, 0),
      updatedAt: getTimestampFromNow(-index, 19, 0),
    };
  });

// for one specific interest (spanish) only
export const eventsForOneInterest: EventBasic[] = [
  {
    id: 'spanish-conversations-cafe-comercial',
    title: 'Spanish Conversations @ Café Comercial',
    imageUrl: './assets/dummy-data/event-lightning.avif',
    slug: 'spanish-conversations-cafe-comercial',
    startTime: getTimestampFromNow(2, 19, 0),
    mapLocation: { label: 'Café Comercial', lat: 40.4201, lng: -3.7035 },
    attendeesSummary: getDynamicAttendees(22),
    ratingValue: 4.8,
    ratingsCount: 41,
    descriptionText: 'Casual Spanish conversation over coffee — practice with locals and fellow learners.',
    visibility: 'public',
  },
  {
    id: 'museum-visit-prado',
    title: 'Museum Visit @ Prado',
    imageUrl: './assets/dummy-data/event-sketch.avif',
    slug: 'museum-visit-prado',
    startTime: getTimestampFromNow(13, 11, 0),
    mapLocation: { label: 'Museo del Prado', lat: 40.4138, lng: -3.6921 },
    attendeesSummary: getDynamicAttendees(11),
    ratingValue: 4.9,
    ratingsCount: 28,
    descriptionText: 'Guided visit to the Prado with Spanish discussion of selected masterpieces.',
    visibility: 'public',
  },
  {
    id: 'tapas-spanish-practice-malasana',
    title: 'Tapas & Spanish Practice @ Malasaña',
    imageUrl: './assets/dummy-data/event-wine.jpg',
    slug: 'tapas-spanish-practice-malasana',
    startTime: getTimestampFromNow(22, 20, 0),
    mapLocation: { label: 'Malasaña', lat: 40.4267, lng: -3.7037 },
    attendeesSummary: getDynamicAttendees(16),
    ratingValue: 4.7,
    ratingsCount: 63,
    descriptionText: 'Tapas crawl through Malasaña with Spanish-only conversation at each stop.',
    visibility: 'public',
  },
];

export const communitiesForOneInterest: CommunityBasic[] = [
  {
    id: 'madrid-language-exchange',
    name: 'Madrid Language Exchange',
    imageUrl: './assets/dummy-data/event-lightning.avif',
    slug: 'madrid-language-exchange',
    membersCount: 412,
    ratingValue: 4.8,
    ratingsCount: 96,
    descriptionText: 'A community for language exchange and practicing Spanish with locals in Madrid.',
    description: 'A community for language exchange and practicing Spanish with locals in Madrid.',
    interests: ['language-exchange', 'spanish', 'spanish-practice'],
  },
  {
    id: 'cultura-madrid',
    name: 'Cultura Madrid',
    imageUrl: './assets/dummy-data/event-sketch.avif',
    slug: 'cultura-madrid',
    membersCount: 287,
    ratingValue: 4.9,
    ratingsCount: 54,
    descriptionText: 'A community for language exchange and practicing Spanish with locals in Madrid.',
    description: 'A community for language exchange and practicing Spanish with locals in Madrid.',
    interests: ['spanish', 'spanish-practice'],
  },
  {
    id: 'tapas-and-talk',
    name: 'Tapas & Talk',
    imageUrl: './assets/dummy-data/event-wine.jpg',
    slug: 'tapas-and-talk',
    membersCount: 193,
    ratingValue: 4.7,
    ratingsCount: 71,
    descriptionText: 'A community for language exchange and practicing Spanish with locals in Madrid.',
    description: 'A community for language exchange and practicing Spanish with locals in Madrid.',
    interests: ['spanish', 'spanish-practice', 'food'],
  },
];

export const externalLinksForOneInterest: Link[] = [
  {
    label: 'Spanish Coffee whatsapp group',
    href: 'https://chat.whatsapp.com/example-spanish-coffee',
  },
  {
    label: 'Real Language Exchanges group',
    href: 'https://www.meetup.com/example-language-exchanges',
  },
];
//

export const memberCommunitiesForOneMember: CommunityMemberWithCommunityAvatar[] = [
  {
    ...toCommunityAvatar(communities[3]),
    attendedCount: 21,
    hostedCount: 7,
    createdAt: getTimestampFromNow(2, 19, 0),
    isHost: true,
    status: 'member',
  },
  {
    ...toCommunityAvatar(communities[4]),
    attendedCount: 11,
    hostedCount: 3,
    createdAt: getTimestampFromNow(2, 19, 0),
    isHost: true,
    isContributor: true,
    status: 'member',
  },
  {
    ...toCommunityAvatar(communities[5]),
    attendedCount: 4,
    hostedCount: 0,
    createdAt: getTimestampFromNow(2, 19, 0),
    status: 'member',
  },
  {
    ...toCommunityAvatar(communities[0]),
    attendedCount: 0,
    hostedCount: 0,
    createdAt: getTimestampFromNow(2, 19, 0),
    status: 'pending',
  },
  {
    ...toCommunityAvatar(communities[1]),
    attendedCount: 0,
    hostedCount: 0,
    createdAt: getTimestampFromNow(2, 19, 0),
    status: 'rejected',
  },
  {
    ...toCommunityAvatar(communities[2]),
    attendedCount: 0,
    hostedCount: 0,
    createdAt: getTimestampFromNow(2, 19, 0),
    status: 'banned',
  },
];

export const memberInterestsForOneMember: InterestFollowerRole[] = [
  interests[1],
  interests[3],
  interests[5],
  interests[7],
  interests[9],
  interests[11],
].map(interest => ({
  label: interest.label,
  attendedCount: Math.floor(Math.random() * 20) + 1,
  hostedCount: 5,
}));

export const questionAnswersForOneMember: Pick<MemberQuestionAnswer, 'question' | 'answer'>[] = [
  { question: 'What brings you to Madrid?', answer: 'I\'m here to learn Spanish and meet new people.' },
  { question: "What's one amazing thing that you've done?", answer: 'I once free climbed the Eiffel Tower' },
  { question: 'Quotes to live life by?', answer: 'To be a sailor of the world, bound for all ports' },
];


// use timestamp for easier sorting
function getTimestampFromNow(daysFromNow: number, hours: number, minutes: number): Date {
  const date = addDays(new Date(), daysFromNow);
  date.setHours(hours, minutes, 0, 0);
  return date;

  function addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }
}

function getFirstName(name: string): string {
  return name.split(' ')[0];
}

export function toMemberAvatar(member: (typeof members)[number]): MemberAvatar {
  return {
    id: member.id,
    slug: member.id,
    label: getFirstName(member.name),
    imageUrl: member.avatar,
  };
}

function toMemberHostAvatar(member: (typeof members)[number]): MemberAvatar {
  return {
    id: member.id,
    slug: member.id,
    label: member.name,
    imageUrl: member.avatar,
  };
}

function toEventAttendee(member: (typeof members)[number], index: number): EventAttendeeAvatar {
  return {
    ...toMemberAvatar(member),
    topInterests: [0, 1, 2].map(offset => ({
      label: interests[(index * 3 + offset) % interests.length].label,
    })),
  };
}
