export type BilingualQuote = {
  id: string;
  finnishText: string;
  englishText: string;
  topics: Array<'fashion' | 'helsinki' | 'travel' | 'collab' | 'wellness' | 'weather'>;
  vibe: Array<'chic' | 'playful' | 'iconic' | 'cool'>;
  includesName: boolean;
  source: 'curated' | 'templated';
  createdAt: string;
};

const curatedQuotes: BilingualQuote[] = [
  {
    id: 'q-001',
    finnishText: 'Helsinki on catwalkini, ja villapaitani on couture.',
    englishText: 'Helsinki is my catwalk, and my knitwear is couture.',
    topics: ['helsinki', 'fashion'],
    vibe: ['chic', 'iconic'],
    includesName: false,
    source: 'curated',
    createdAt: '2025-09-30',
  },
  {
    id: 'q-002',
    finnishText: 'Bitsy Witsy ei juokse sateelta—hän poseeraa sen läpi.',
    englishText: 'Bitsy Witsy doesn’t run from the rain—she poses through it.',
    topics: ['weather', 'fashion'],
    vibe: ['cool', 'iconic'],
    includesName: true,
    source: 'curated',
    createdAt: '2025-09-30',
  },
  {
    id: 'q-003',
    finnishText: 'Espressoni on pieni, vaikutukseni suuri.',
    englishText: 'My espresso is tiny; my impact is massive.',
    topics: ['helsinki', 'collab'],
    vibe: ['chic', 'playful'],
    includesName: false,
    source: 'curated',
    createdAt: '2025-09-30',
  },
  {
    id: 'q-004',
    finnishText: 'Lentokentälläkin kuljen vain ikkunoiden hehkussa.',
    englishText: 'Even at the airport, I travel in the glow of shop windows.',
    topics: ['travel', 'fashion'],
    vibe: ['cool', 'chic'],
    includesName: false,
    source: 'curated',
    createdAt: '2025-09-30',
  },
  {
    id: 'q-005',
    finnishText: 'Paparazzi? Sanon vain: valo on aina oikealla puolella.',
    englishText: 'Paparazzi? I simply say: the light is always on my side.',
    topics: ['fashion'],
    vibe: ['iconic', 'cool'],
    includesName: false,
    source: 'curated',
    createdAt: '2025-09-30',
  },
  {
    id: 'q-006',
    finnishText: 'Bitsy Witsy syntyi talveen, mutta loistaa kuin elokuu.',
    englishText: 'Bitsy Witsy was born to winter, but shines like August.',
    topics: ['weather', 'helsinki'],
    vibe: ['iconic', 'playful'],
    includesName: true,
    source: 'curated',
    createdAt: '2025-09-30',
  },
  {
    id: 'q-007',
    finnishText: 'Yksi katse, ja yhteistyö on jo trendi.',
    englishText: 'One glance, and the collab is already a trend.',
    topics: ['collab', 'fashion'],
    vibe: ['chic', 'iconic'],
    includesName: false,
    source: 'curated',
    createdAt: '2025-09-30',
  },
  {
    id: 'q-008',
    finnishText: 'Villani on pehmeä, mutta standardini ovat terävät.',
    englishText: 'My fur is soft, but my standards are sharp.',
    topics: ['fashion', 'wellness'],
    vibe: ['chic', 'cool'],
    includesName: false,
    source: 'curated',
    createdAt: '2025-09-30',
  },
  {
    id: 'q-009',
    finnishText: 'Ratikka pysähtyy, kun tyyli kulkee ohi.',
    englishText: 'The tram slows when style walks by.',
    topics: ['helsinki', 'fashion'],
    vibe: ['playful', 'cool'],
    includesName: false,
    source: 'curated',
    createdAt: '2025-09-30',
  },
  {
    id: 'q-010',
    finnishText: 'Bitsy Witsy: pieni tassu, iso vaikutus.',
    englishText: 'Bitsy Witsy: tiny paw, major influence.',
    topics: ['collab', 'fashion'],
    vibe: ['iconic', 'playful'],
    includesName: true,
    source: 'curated',
    createdAt: '2025-09-30',
  },
];

export function getRandomQuote(): BilingualQuote {
  return curatedQuotes[Math.floor(Math.random() * curatedQuotes.length)];
}

export function getCuratedQuotes(): BilingualQuote[] {
  return curatedQuotes.slice();
}
