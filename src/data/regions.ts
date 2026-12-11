/* Beyond the Earth 2027: the six regions for Grand Finale selection. Every country on the event form
   (src/data/eventCountries.ts) belongs to exactly one region. The top FINALE_PER_REGION teams of each
   region in the global qualifier get a place in the Grand Finale. */

export type RegionId = 'sca' | 'apac' | 'me' | 'africa' | 'europe' | 'americas';

export const FINALE_PER_REGION = 10;

/** The Road to the Grand Finale page. */
export const FINALE_PATH = '/beyond-the-earth/grand-finale';

export type Region = { id: RegionId; name: string; color: string; summary: string; flags: string[]; cities: [string, string][] };

export const REGIONS: Region[] = [
  { id: 'sca', name: 'South & Central Asia', color: '#f59e0b', summary: 'India, Pakistan, Bangladesh, Nepal, Sri Lanka, Kazakhstan, Uzbekistan and more', flags: ['IN', 'PK', 'BD', 'NP', 'LK', 'KZ'], cities: [['New Delhi', 'Asia/Kolkata'], ['Karachi', 'Asia/Karachi'], ['Dhaka', 'Asia/Dhaka'], ['Tashkent', 'Asia/Tashkent']] },
  { id: 'apac', name: 'Asia-Pacific', color: '#818cf8', summary: 'China, Japan, South Korea, Singapore, Indonesia, Malaysia, Australia, New Zealand and more', flags: ['CN', 'JP', 'KR', 'SG', 'ID', 'AU'], cities: [['Jakarta', 'Asia/Jakarta'], ['Singapore', 'Asia/Singapore'], ['Tokyo', 'Asia/Tokyo'], ['Sydney', 'Australia/Sydney']] },
  { id: 'me', name: 'Middle East', color: '#eab308', summary: 'Saudi Arabia, UAE, Qatar, Kuwait, Oman, Bahrain, Jordan, Iraq, Iran, Turkey and more', flags: ['SA', 'AE', 'QA', 'TR', 'IR', 'IQ'], cities: [['Istanbul', 'Europe/Istanbul'], ['Riyadh', 'Asia/Riyadh'], ['Tehran', 'Asia/Tehran'], ['Dubai', 'Asia/Dubai']] },
  { id: 'africa', name: 'Africa', color: '#22c55e', summary: 'All 54 African countries, including Egypt, Morocco, Tunisia, Algeria, Nigeria, Kenya, South Africa', flags: ['EG', 'MA', 'NG', 'KE', 'ZA', 'DZ'], cities: [['Lagos', 'Africa/Lagos'], ['Cairo', 'Africa/Cairo'], ['Johannesburg', 'Africa/Johannesburg'], ['Nairobi', 'Africa/Nairobi']] },
  { id: 'europe', name: 'Europe', color: '#60a5fa', summary: 'UK, all EU countries, Ukraine, Russia, the Balkans, Azerbaijan, Georgia, Armenia and more', flags: ['GB', 'DE', 'FR', 'UA', 'PL', 'ES'], cities: [['London', 'Europe/London'], ['Berlin', 'Europe/Berlin'], ['Athens', 'Europe/Athens'], ['Moscow', 'Europe/Moscow']] },
  { id: 'americas', name: 'Americas', color: '#a78bfa', summary: 'North, Central and South America and the Caribbean: US, Canada, Mexico, Brazil, Argentina and more', flags: ['US', 'CA', 'MX', 'BR', 'AR', 'CO'], cities: [['Los Angeles', 'America/Los_Angeles'], ['Mexico City', 'America/Mexico_City'], ['New York', 'America/New_York'], ['São Paulo', 'America/Sao_Paulo']] },
];

const LIST: Record<RegionId, string> = {
  sca: 'IN PK BD NP LK BT MV AF KZ UZ KG TJ TM',
  apac: 'CN JP KR KP TW HK MO SG ID MY TH VN PH KH LA MM MN BN TL AU NZ PG FJ SB VU WS TO TV KI NR MH FM PW CK NU',
  me: 'SA AE QA KW OM BH JO IQ IR TR IL PS LB SY YE',
  africa: 'DZ AO BJ BW BF BI CV CM CF TD KM CD CG CI DJ EG GQ ER SZ ET GA GM GH GN GW KE LS LR LY MG MW ML MR MU MA MZ NA NE NG RW ST SN SC SL SO ZA SS SD TZ TG TN UG ZM ZW',
  europe: 'AL AD AM AT AZ BY BE BA BG HR CY CZ DK EE FI FR GE DE GR VA HU IS IE IT XK LV LI LT LU MT MD MC ME NL MK NO PL PT RO RU SM RS SK SI ES SE CH UA GB',
  americas: 'AG AR BS BB BZ BO BR CA KY CL CO CR CU DM DO EC SV GD GT GY HT HN JM MX NI PA PY PE KN LC VC SR TT US UY VE',
};

/** Country code (ISO alpha-2) -> region. */
export const REGION_OF: Record<string, RegionId> = Object.fromEntries(
  (Object.entries(LIST) as [RegionId, string][]).flatMap(([id, codes]) => codes.split(' ').map((c) => [c, id])),
);

export const regionById = (id: RegionId) => REGIONS.find((r) => r.id === id)!;
export const regionCodes = (id: RegionId) => LIST[id].split(' ');
export const regionForCode = (code: string) => (REGION_OF[code] ? regionById(REGION_OF[code]) : null);
