export type AudienceHighlightTone = 'neutral' | 'green' | 'teal';

export interface AudienceTag {
  label: string;
  tone?: AudienceHighlightTone;
}

export interface CorridorLocation {
  id: string;
  screenName: string;
  shortName: string;
  corridorShort: string;
  corridorFull: string;
  routeBadge: string;
  branchName: string;
  branchShort: string;
  branchAddress: string;
  distanceLabel: string;
  distanceTableLabel: string;
  branchNarrative: string;
  audienceDisplayMode: 'priorities' | 'segments';
  audienceDescription?: string;
  audienceTags: AudienceTag[];
  audienceFilterKeys: string[];
  tableAudienceSummary: string;
  catchmentNote?: string;
  imageUrl: string;
  screenFormat: string;
  dailyTrafficContext: string;
  map: {
    screenX: number;
    screenY: number;
    branchX: number;
    branchY: number;
    routePoints: string;
    labelAnchor: 'top' | 'bottom' | 'left' | 'right';
  };
}

export const DEFAULT_SELECTED_IDS: string[] = ['digital-tebrau', 'cubig-causeway'];

export const AUDIENCE_FILTER_OPTIONS = [
  { id: 'all', label: 'Semua Segmen' },
  { id: 'government', label: 'Penjawat Awam' },
  { id: 'professionals', label: 'Working Professionals' },
  { id: 'b40', label: 'Komuniti Tempatan & B40' },
  { id: 'commuters', label: 'Komuter Harian' },
  { id: 'youth', label: 'Belia & Wanita' },
] as const;

export const JOHOR_CORRIDOR_LOCATIONS: CorridorLocation[] = [
  {
    id: 'digital-tebrau',
    screenName: "D'GITAL @ Tebrau",
    shortName: "D'GITAL Tebrau",
    corridorShort: 'Koridor Tebrau',
    corridorFull: 'Jalan Tebrau (near Taman Pelangi)',
    routeBadge: 'Laluan Utama Ke Cawangan BSN',
    branchName: 'BSN Cawangan Tebrau',
    branchShort: 'BSN Tebrau',
    branchAddress: 'Jalan Tebrau, Taman Pelangi, 80400 Johor Bahru',
    distanceLabel: '850 m • 2 min',
    distanceTableLabel: '850 m (2 min)',
    branchNarrative:
      'Laluan utama trafik harian yang bergerak terus ke arah cawangan BSN.',
    audienceDisplayMode: 'priorities',
    audienceDescription:
      "The location supports the campaign's target audience priorities through exposure to local communities, women, youth, government servants and working professionals, including local commuters and the business community.",
    audienceTags: [
      { label: 'Local Communities', tone: 'neutral' },
      { label: 'Women', tone: 'neutral' },
      { label: 'Youth', tone: 'neutral' },
      { label: 'Government Servants', tone: 'neutral' },
      { label: 'Working Professionals', tone: 'neutral' },
      { label: 'Local Commuters', tone: 'neutral' },
      { label: 'Business Community', tone: 'neutral' },
    ],
    audienceFilterKeys: ['government', 'professionals', 'b40', 'commuters', 'youth'],
    tableAudienceSummary:
      'Local Communities, Women, Youth, Government Servants, Working Professionals',
    catchmentNote:
      'Strategically located along Jalan Tebrau near Taman Pelangi. Ideal catchment targeting north-eastern residential suburbs as well as motorists entering JB via NSE.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBpbWEHdu4kcjVDEdEDyZWxgv-bSFgyNBaqJxXNToigwjCvBsphTnjK4A2jgABbI5ZKH5cUIVzy4C-zlR6t7ztiPbrvS7NV4wg5UZ0A6pNJQZZKvlaOkSKLmyoNWpt7CfJQXBzV43IPFgZbNz4DuhdIMwkpAjRtl_iPPefqcKqjB31l7lCb4ZYw8S03JHz97EaC0xdnf7EvfXONQKKrHZMZ0WMP3DiaLMApXjfLwkQnM8xgKrg-gFCwFLg',
    screenFormat: 'Digital Roadside LED Unipole',
    dailyTrafficContext: 'Arteri utama Jalan Tebrau menghala pusat bandar & Taman Pelangi',
    map: {
      screenX: 622,
      screenY: 222,
      branchX: 548,
      branchY: 294,
      routePoints: '622,222 586,256 548,294',
      labelAnchor: 'right',
    },
  },
  {
    id: 'cubig-causeway',
    screenName: 'CUBIG @ Johor-Singapore Causeway',
    shortName: 'CUBIG Causeway',
    corridorShort: 'Tambak Johor',
    corridorFull: 'Tambak Johor',
    routeBadge: 'Koridor Rentas Sempadan JB-SG',
    branchName: 'BSN Komtar JBCC',
    branchShort: 'BSN Komtar JBCC',
    branchAddress: 'Komtar JBCC, Jalan Tun Abdul Razak, 80000 Johor Bahru',
    distanceLabel: '1.2 km • 4 min',
    distanceTableLabel: '1.2 km (4 min)',
    branchNarrative:
      'Titik tumpuan trafik harian komuter Malaysia-Singapura menuju ke pusat bandar Johor Bahru.',
    audienceDisplayMode: 'segments',
    audienceTags: [
      { label: 'Working Professionals', tone: 'neutral' },
      { label: 'Daily Commuters', tone: 'neutral' },
      { label: 'Malay Community / B40', tone: 'green' },
      { label: 'Women', tone: 'neutral' },
      { label: 'Belia', tone: 'neutral' },
      { label: 'Government Servant', tone: 'teal' },
      { label: 'Lestari / Professional', tone: 'neutral' },
    ],
    audienceFilterKeys: ['government', 'professionals', 'b40', 'commuters', 'youth'],
    tableAudienceSummary:
      'Working Professionals, Daily Commuters, Malay Community / B40, Women, Belia, Government Servant, Lestari / Professional',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBxaR5HQ9rL-Jvl4r4z5_ygwkxqCTIxrpbiz3-Whv0PueImsqT_BdBnnYXYATvQxbDYu68tAYrzINjpWFedVIExNZbIAQLAd0JZADqtfElU79HjsYDLVBJpIpnmZr5yO--5BPCeFZZFhxfvwYXuCon3GCkgkMM4JaGvCo3kOmpFzh638zKSZEcSBoV9VbZJesNT4EloOSBrh70RGUIbmXLVPC3SR0XiCGM1lmDtw6mM3c-aPbSiBqxVWBKF',
    screenFormat: 'Cubic Digital Landmark Display',
    dailyTrafficContext: 'Aliran keluar masuk Tambak Johor & JB Sentral',
    map: {
      screenX: 468,
      screenY: 500,
      branchX: 452,
      branchY: 422,
      routePoints: '468,500 458,462 452,422',
      labelAnchor: 'right',
    },
  },
  {
    id: 'digital-skudai',
    screenName: "D'GITAL @ Skudai",
    shortName: "D'GITAL Skudai",
    corridorShort: 'Koridor Skudai',
    corridorFull: 'Lebuhraya Skudai (Tampoi — Tun Aminah)',
    routeBadge: 'Koridor Barat Johor Bahru',
    branchName: 'BSN Cawangan Skudai',
    branchShort: 'BSN Skudai',
    branchAddress: 'Jalan Kebudayaan 4, Taman Universiti, 81300 Skudai',
    distanceLabel: '950 m • 3 min',
    distanceTableLabel: '950 m (3 min)',
    branchNarrative:
      'Laluan komuter padat dari kawasan perumahan Skudai dan Tampoi terus ke pusat komersial BSN Skudai.',
    audienceDisplayMode: 'priorities',
    audienceDescription:
      'Strategically captures university communities, young families, civil servants, and daily suburban commuters travelling between Senai, Skudai, and central Johor Bahru.',
    audienceTags: [
      { label: 'Youth & Students', tone: 'neutral' },
      { label: 'Local Communities', tone: 'neutral' },
      { label: 'Malay Community / B40', tone: 'green' },
      { label: 'Working Professionals', tone: 'neutral' },
      { label: 'Daily Commuters', tone: 'neutral' },
    ],
    audienceFilterKeys: ['b40', 'commuters', 'youth', 'professionals'],
    tableAudienceSummary:
      'Youth & Students, Local Communities, Malay Community / B40, Working Professionals, Daily Commuters',
    catchmentNote:
      'High-dwell highway corridor linking UTM Skudai, Taman Tun Aminah, and Tampoi industrial-residential belts toward the Skudai commercial strip.',
    imageUrl: '/src/assets/images/billboard_skudai_1797318238867.jpg',
    screenFormat: 'Digital Highway Unipole',
    dailyTrafficContext: 'Laluan Persekutuan 1 (Lebuhraya Skudai arah JB & Senai)',
    map: {
      screenX: 196,
      screenY: 198,
      branchX: 256,
      branchY: 256,
      routePoints: '196,198 228,228 256,256',
      labelAnchor: 'bottom',
    },
  },
  {
    id: 'cubig-larkin',
    screenName: 'CUBIG @ Larkin Sentral',
    shortName: 'CUBIG Larkin',
    corridorShort: 'Hab Transit Larkin',
    corridorFull: 'Jalan Garuda (Hab Bas & Pasar Larkin)',
    routeBadge: 'Hab Pengangkutan & Penjawat Awam',
    branchName: 'BSN Cawangan Larkin',
    branchShort: 'BSN Larkin',
    branchAddress: 'Larkin Perdana, Jalan Susur Larkin Perdana 1, 80350 Johor Bahru',
    distanceLabel: '650 m • 2 min',
    distanceTableLabel: '650 m (2 min)',
    branchNarrative:
      'Kedudukan berhampiran terminal bas utama dan kompleks kerajaan yang menghubungkan pengguna terus ke BSN Larkin.',
    audienceDisplayMode: 'segments',
    audienceTags: [
      { label: 'Daily Commuters', tone: 'neutral' },
      { label: 'Malay Community / B40', tone: 'green' },
      { label: 'Government Servant', tone: 'teal' },
      { label: 'Women', tone: 'neutral' },
      { label: 'Local Communities', tone: 'neutral' },
    ],
    audienceFilterKeys: ['government', 'b40', 'commuters', 'youth'],
    tableAudienceSummary:
      'Daily Commuters, Malay Community / B40, Government Servant, Women, Local Communities',
    catchmentNote:
      'Adjacent to Johor Bahru primary interstate bus terminal, Stadium Larkin, and municipal offices with continuous pedestrian and bus commuter footfall.',
    imageUrl: '/src/assets/images/billboard_larkin_1797318241087.jpg',
    screenFormat: 'Urban Transit Digital Screen',
    dailyTrafficContext: 'Persimpangan Jalan Tun Abdul Razak & Terminal Larkin Sentral',
    map: {
      screenX: 356,
      screenY: 318,
      branchX: 398,
      branchY: 274,
      routePoints: '356,318 378,296 398,274',
      labelAnchor: 'left',
    },
  },
  {
    id: 'digital-pasir-gudang',
    screenName: "D'GITAL @ Pasir Gudang",
    shortName: "D'GITAL Pasir Gudang",
    corridorShort: 'Lebuhraya Pasir Gudang',
    corridorFull: 'Lebuhraya Pasir Gudang (Permas — Masai)',
    routeBadge: 'Koridor Industri & Kediaman Timur',
    branchName: 'BSN Cawangan Pasir Gudang',
    branchShort: 'BSN Pasir Gudang',
    branchAddress: 'Pusat Bandar Pasir Gudang, 81700 Pasir Gudang',
    distanceLabel: '1.4 km • 4 min',
    distanceTableLabel: '1.4 km (4 min)',
    branchNarrative:
      'Aliran trafik ulang-alik pekerja industri, keluarga muda, dan komuniti timur Johor menuju ke pusat bandar Pasir Gudang.',
    audienceDisplayMode: 'priorities',
    audienceDescription:
      'Captures workforce commuters, industrial executives, and residential families travelling along the eastern Pasir Gudang expressway into the town financial centre.',
    audienceTags: [
      { label: 'Working Professionals', tone: 'neutral' },
      { label: 'Business Community', tone: 'neutral' },
      { label: 'Malay Community / B40', tone: 'green' },
      { label: 'Local Commuters', tone: 'neutral' },
      { label: 'Government Servants', tone: 'teal' },
    ],
    audienceFilterKeys: ['professionals', 'b40', 'commuters', 'government'],
    tableAudienceSummary:
      'Working Professionals, Business Community, Malay Community / B40, Local Commuters, Government Servants',
    catchmentNote:
      'High-visibility gantry along Pasir Gudang Highway serving Masai, Seri Alam, and Johor Port commuter corridors.',
    imageUrl: '/src/assets/images/billboard_pasir_gudang_1797318239618.jpg',
    screenFormat: 'Expressway Digital Gantry',
    dailyTrafficContext: 'Lebuhraya Pasir Gudang menghala Pusat Bandar Pasir Gudang',
    map: {
      screenX: 794,
      screenY: 336,
      branchX: 842,
      branchY: 404,
      routePoints: '794,336 820,372 842,404',
      labelAnchor: 'top',
    },
  },
];
