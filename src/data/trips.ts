// Content for the padel trips page.
// Stops are demonstration content in route order: replace with the real trip inventory when it exists.
// Distances are computed from coordinates, never typed by hand.

export type Lang = 'he' | 'en';
type Text = Record<Lang, string>;

export type Range = 'near' | 'mid' | 'far';
export type Vibe = 'sea' | 'city' | 'game';
export type Time = 'day' | 'night';

export interface Stop {
  id: string;
  lat: number;
  lon: number;
  name: Text;
  country: Text;
  line: Text;
  /** Alt text for the destination photo. */
  photo: Text;
  range: Range;
  vibes: Vibe[];
  time: Time;
  km: number;
}

export const HOME = { lat: 32.0853, lon: 34.7818, name: { he: 'תל אביב', en: 'Tel Aviv' } };

const rad = (deg: number) => (deg * Math.PI) / 180;

export function distanceKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }) {
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

const raw: Omit<Stop, 'km'>[] = [
  {
    id: 'limassol', lat: 34.68, lon: 33.04, range: 'near', vibes: ['sea'], time: 'day',
    name: { he: 'לימסול', en: 'Limassol' },
    country: { he: 'קפריסין', en: 'Cyprus' },
    line: { he: 'הכי קרוב שיש. ים, שמש, ומגרש לפני ארוחת הערב.', en: 'As close as it gets. Sea, sun, and a court before dinner.' },
    photo: { he: 'מרינה בלימסול בשקיעה', en: 'Limassol marina at sunset' },
  },
  {
    id: 'athens', lat: 37.98, lon: 23.73, range: 'near', vibes: ['city'], time: 'night',
    name: { he: 'אתונה', en: 'Athens' },
    country: { he: 'יוון', en: 'Greece' },
    line: { he: 'אקרופוליס בבוקר, משחק בערב על קו החוף.', en: 'The Acropolis in the morning, a match by the coast at night.' },
    photo: { he: 'האקרופוליס באתונה בשעת הזהב', en: 'The Acropolis of Athens at golden hour' },
  },
  {
    id: 'rome', lat: 41.9, lon: 12.5, range: 'mid', vibes: ['city'], time: 'night',
    name: { he: 'רומא', en: 'Rome' },
    country: { he: 'איטליה', en: 'Italy' },
    line: { he: 'פסטה, פיאצה ופאדל. האיטלקים התאהבו במשחק.', en: 'Pasta, piazza, padel. Italy fell hard for the game.' },
    photo: { he: 'הקולוסיאום ברומא בין ערביים', en: 'The Colosseum in Rome at dusk' },
  },
  {
    id: 'barcelona', lat: 41.39, lon: 2.17, range: 'mid', vibes: ['sea', 'city', 'game'], time: 'day',
    name: { he: 'ברצלונה', en: 'Barcelona' },
    country: { he: 'ספרד', en: 'Spain' },
    line: { he: 'עיר שחיה פאדל, בין הים להרים.', en: 'A city that lives padel, between the sea and the hills.' },
    photo: { he: 'ברצלונה מלמעלה, רחובות האשמפלה', en: 'Barcelona from above, the Eixample grid' },
  },
  {
    id: 'madrid', lat: 40.42, lon: -3.7, range: 'mid', vibes: ['city', 'game'], time: 'night',
    name: { he: 'מדריד', en: 'Madrid' },
    country: { he: 'ספרד', en: 'Spain' },
    line: { he: 'בירת הפאדל. מגרשים בכל שכונה, משחקים עד מאוחר.', en: 'The padel capital. Courts in every neighbourhood, games until late.' },
    photo: { he: 'הגראן ויה במדריד בערב', en: 'Gran Vía in Madrid in the evening' },
  },
  {
    id: 'marbella', lat: 36.51, lon: -4.88, range: 'mid', vibes: ['sea', 'game'], time: 'day',
    name: { he: 'מרבלה', en: 'Marbella' },
    country: { he: 'ספרד', en: 'Spain' },
    line: { he: 'כאן הפאדל נחת באירופה בשנות השבעים, ומאז לא עזב.', en: 'Where padel landed in Europe in the seventies, and never left.' },
    photo: { he: 'מרינה במרבלה מול ההר', en: 'A marina in Marbella below the mountain' },
  },
  {
    id: 'lisbon', lat: 38.72, lon: -9.14, range: 'mid', vibes: ['city', 'sea'], time: 'day',
    name: { he: 'ליסבון', en: 'Lisbon' },
    country: { he: 'פורטוגל', en: 'Portugal' },
    line: { he: 'אוקיינוס, רוח קלה, וסצנת פאדל שגדלה מהר.', en: 'Ocean, a light breeze, and a padel scene growing fast.' },
    photo: { he: 'חשמלית צהובה ברחוב בליסבון', en: 'A yellow tram on a Lisbon street' },
  },
  {
    id: 'stockholm', lat: 59.33, lon: 18.07, range: 'mid', vibes: ['city', 'game'], time: 'day',
    name: { he: 'סטוקהולם', en: 'Stockholm' },
    country: { he: 'שוודיה', en: 'Sweden' },
    line: { he: 'אולמות מקורים ענקיים. כאן משחקים גם כשבחוץ שלג.', en: 'Huge indoor halls. They play here with snow outside.' },
    photo: { he: 'סטוקהולם מעל המים בשקיעה', en: 'Stockholm over the water at sunset' },
  },
  {
    id: 'dubai', lat: 25.2, lon: 55.27, range: 'mid', vibes: ['city', 'game'], time: 'night',
    name: { he: 'דובאי', en: 'Dubai' },
    country: { he: 'איחוד האמירויות', en: 'United Arab Emirates' },
    line: { he: 'משחקי לילה מתחת לאורות, כשהמדבר מתקרר.', en: 'Night matches under the lights, once the desert cools down.' },
    photo: { he: 'קו הרקיע של דובאי עם רדת הלילה', en: 'The Dubai skyline at nightfall' },
  },
  {
    id: 'bali', lat: -8.65, lon: 115.14, range: 'far', vibes: ['sea'], time: 'day',
    name: { he: 'באלי', en: 'Bali' },
    country: { he: 'אינדונזיה', en: 'Indonesia' },
    line: { he: 'גלישה בבוקר, פאדל בשקיעה, מגרש בין הדקלים.', en: 'Surf in the morning, padel at sunset, a court among the palms.' },
    photo: { he: 'מקדש על אגם בבאלי בערפל', en: 'A lake temple in Bali in the mist' },
  },
  {
    id: 'buenos-aires', lat: -34.6, lon: -58.38, range: 'far', vibes: ['city', 'game'], time: 'night',
    name: { he: 'בואנוס איירס', en: 'Buenos Aires' },
    country: { he: 'ארגנטינה', en: 'Argentina' },
    line: { he: 'ארגנטינה נושמת פאדל כבר עשרות שנים.', en: 'Argentina has breathed padel for decades.' },
    photo: { he: 'גשר פואנטה דה לה מוחר בבואנוס איירס', en: 'Puente de la Mujer in Buenos Aires' },
  },
  {
    id: 'miami', lat: 25.76, lon: -80.19, range: 'far', vibes: ['sea', 'city'], time: 'night',
    name: { he: 'מיאמי', en: 'Miami' },
    country: { he: 'ארצות הברית', en: 'United States' },
    line: { he: 'פאדל ליד החוף, עם אנרגיה לטינית.', en: 'Padel by the beach, with Latin energy.' },
    photo: { he: 'דקלים מול קו הרקיע של מיאמי בשקיעה', en: 'Palms against the Miami skyline at sunset' },
  },
];

export const stops: Stop[] = raw.map((s) => ({ ...s, km: Math.round(distanceKm(HOME, s) / 10) * 10 }));

/** Stops the scroll flight visits, in order. Every other stop is reached from the "all destinations" globe. */
export const TOUR = ['limassol', 'barcelona', 'dubai', 'miami'];
export const tour: Stop[] = TOUR.map((id) => stops.find((s) => s.id === id)!);

export const links = {
  appStore: 'https://apps.apple.com/il/app/rally/id6762743900',
  googlePlay: 'https://play.google.com/store/apps/details?id=app.rallypadel',
  instagram: 'https://www.instagram.com/rallypadel.app',
  site: 'https://rallypadel.app/',
};

interface Question<T extends string> {
  key: 'range' | 'vibe' | 'time';
  title: Text;
  options: { value: T; label: Text }[];
}

export const questions: [Question<Range>, Question<Vibe>, Question<Time>] = [
  {
    key: 'range',
    title: { he: 'כמה רחוק?', en: 'How far?' },
    options: [
      { value: 'near', label: { he: 'קפיצה קצרה', en: 'A short hop' } },
      { value: 'mid', label: { he: 'אירופה והמפרץ', en: 'Europe and the Gulf' } },
      { value: 'far', label: { he: 'הכי רחוק שאפשר', en: 'As far as it gets' } },
    ],
  },
  {
    key: 'vibe',
    title: { he: 'מה מחפשים?', en: 'What are you after?' },
    options: [
      { value: 'sea', label: { he: 'ים ושמש', en: 'Sea and sun' } },
      { value: 'city', label: { he: 'עיר ואוכל', en: 'City and food' } },
      { value: 'game', label: { he: 'כמה שיותר פאדל', en: 'As much padel as possible' } },
    ],
  },
  {
    key: 'time',
    title: { he: 'מתי משחקים?', en: 'When do you play?' },
    options: [
      { value: 'day', label: { he: 'עם הזריחה', en: 'At sunrise' } },
      { value: 'night', label: { he: 'אחרי השקיעה', en: 'After sunset' } },
    ],
  },
];

export const copy = {
  he: {
    title: 'Rally | טיולי פאדל בעולם',
    description: 'טיולי פאדל בחו״ל עם Rally. טוסו מיעד ליעד על גלובוס תלת־ממדי ומצאו את הטיול שלכם.',
    skip: 'דלגו לתוכן',
    navApp: 'לאפליקציה',
    navLang: 'English',
    navHome: 'Rally, לראש העמוד',
    h1: 'העולם הוא המגרש שלכם.',
    lede: 'טיולי פאדל בחו״ל עם Rally. גללו כדי לטוס מיעד ליעד, או תנו לנו למצוא לכם אחד.',
    heroCta: 'מצאו לי יעד',
    heroCue: 'גללו להמראה',
    kmFrom: 'ק״מ מתל אביב',
    stopCta: 'המשיכו ב־Rally',
    demo: 'יעד להדגמה',
    index: 'כל היעדים',
    allText: 'בחרו יעד, והגלובוס ייקח אתכם לשם.',
    placeBack: 'חזרה לכל היעדים',
    routeLabel: 'היעדים',
    matchTitle: 'לא בטוחים לאן?',
    matchText: 'שלוש בחירות, ואנחנו טסים.',
    matchResult: 'היעד שלכם',
    matchGo: 'טוסו לשם',
    matchEmpty: 'בחרו תשובה בכל שורה.',
    closeTitle: 'העונה מתחילה באפליקציה',
    closeText: 'מגרשים, משחקים, טורנירים וסטטיסטיקות אישיות. הכל במקום אחד.',
    storeApple: 'הורידו מה־App Store',
    storeGoogle: 'הורידו מ־Google Play',
    instagram: 'Rally באינסטגרם',
    site: 'לאתר Rally',
    footer: 'היעדים בעמוד זה הם להדגמה בלבד. צילומים: Unsplash.',
  },
  en: {
    title: 'Rally | Padel trips around the world',
    description: 'Padel trips abroad with Rally. Fly from stop to stop on a 3D globe and find your trip.',
    skip: 'Skip to content',
    navApp: 'Get the app',
    navLang: 'עברית',
    navHome: 'Rally, back to top',
    h1: 'The world is your court.',
    lede: 'Padel trips abroad with Rally. Scroll to fly from stop to stop, or let us find one for you.',
    heroCta: 'Find my trip',
    heroCue: 'Scroll to take off',
    kmFrom: 'km from Tel Aviv',
    stopCta: 'Continue in Rally',
    demo: 'Demo destination',
    index: 'All destinations',
    allText: 'Pick a place and the globe takes you there.',
    placeBack: 'Back to all destinations',
    routeLabel: 'Destinations',
    matchTitle: 'Not sure where to?',
    matchText: 'Three choices, and we fly.',
    matchResult: 'Your stop',
    matchGo: 'Fly there',
    matchEmpty: 'Pick one answer in each row.',
    closeTitle: 'The season starts in the app',
    closeText: 'Courts, matches, tournaments and personal stats. All in one place.',
    storeApple: 'Download on the App Store',
    storeGoogle: 'Get it on Google Play',
    instagram: 'Rally on Instagram',
    site: 'Rally website',
    footer: 'Destinations on this page are for demonstration only. Photos: Unsplash.',
  },
} as const;
