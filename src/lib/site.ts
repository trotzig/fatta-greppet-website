export const FEED = 'https://rss.buzzsprout.com/1774883.rss';

/** Med true byggs sajten för demo.fattagreppet.se och döljs för sökmotorer. */
export const demo = false;

/** Besöksstatistik utan kakor. Adressen är Plausibles skript för just fattagreppet.se. */
export const plausible = 'https://plausible.io/js/pa-og3PKM7i114xzxg3ilbz7.js';

export const site = {
  name: 'Fatta Greppet',
  url: demo ? 'https://demo.fattagreppet.se/' : 'https://fattagreppet.se/',
  title: 'Fatta Greppet – golfpodden med Max, Olle och Petter',
  description:
    'Fatta Greppet är golfpodden med Max Jansson, Olle Widegren och Petter Lehmann. Nya avsnitt varje vecka. Lyssna på Spotify, Apple Podcasts och YouTube.',
};

export const links = [
  { name: 'Spotify', url: 'https://open.spotify.com/show/1ZyJxmqCK7ytWDP9NqwCVL' },
  { name: 'Apple Podcasts', url: 'https://podcasts.apple.com/se/podcast/fatta-greppet/id1569369838' },
  { name: 'YouTube', url: 'https://www.youtube.com/playlist?list=PLeY3lktzu-Zo' },
  { name: 'Amazon Music', url: 'https://music.amazon.com/podcasts/560c70d1-0588-4b04-91f7-3af0f318d637' },
  { name: 'Instagram', url: 'https://www.instagram.com/fattagreppet/' },
  { name: 'RSS', url: FEED },
];

export const hosts = [
  {
    id: 'max',
    name: 'Max Jansson',
    bio: 'Räknar kalorier och skapar content ute i Farsta.',
  },
  {
    id: 'petter',
    name: 'Petter Lehmann',
    bio: 'Står för segmentet Shots Fired. Rory McIlroy ligger risigt till.',
  },
  {
    id: 'olle',
    name: 'Olle Widegren',
    bio: 'Vann World Hickory Open 2019. Har hittat svingkänslan. I tennisen.',
    award: 'World Hickory Open 2019',
  },
] as const;

/** Namnen i den ordning de nämns i text. Porträtten följer ordningen i listan ovan. */
export const hostNames = (['max', 'olle', 'petter'] as const).map((id) => hosts.find((h) => h.id === id)!.name).join(', ');

/** Sajtens egna sidor, som de visas i sidfoten. */
export const pages = [
  { name: 'Alla avsnitt', path: '/avsnitt/' },
  { name: 'Svenska golfpoddar', path: '/svenska-golfpoddar/' },
];
