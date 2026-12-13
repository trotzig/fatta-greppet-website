import type { Episode } from './episodes';
import { FEED, hosts, links, site } from './site';

// JSON-LD som delas av sidorna. Varje sak har ett eget @id så att sidorna kan peka på samma podd och personer.

export const podcastId = `${site.url}#podd`;
const publisherId = `${site.url}#fattagreppet`;
const personId = (id: string) => `${site.url}#${id}`;

export const episodeUrl = (e: Pick<Episode, 'id'>) => new URL(`avsnitt/${e.id}/`, site.url).href;

/** Kort hänvisning till podden. Namn och adress står med eftersom sökmotorer inte följer @id mellan sidor. */
export const seriesRef = { '@type': 'PodcastSeries', '@id': podcastId, name: site.name, url: site.url };

export const websiteLd = { '@type': 'WebSite', '@id': `${site.url}#webb`, name: site.name, url: site.url, inLanguage: 'sv-SE' };

export const seriesLd = (episodes: Episode[]) => ({
  '@type': 'PodcastSeries',
  '@id': podcastId,
  name: site.name,
  url: site.url,
  description: site.description,
  inLanguage: 'sv-SE',
  genre: 'Golf',
  image: new URL('icon-512.png', site.url).href,
  webFeed: FEED,
  // Det äldsta avsnittet i flödet.
  startDate: episodes.at(-1)?.date.toISOString().slice(0, 10),
  author: hosts.map((h) => ({ '@id': personId(h.id) })),
  publisher: { '@id': publisherId },
  sameAs: links.filter((l) => l.url !== FEED).map((l) => l.url),
});

export const publisherLd = {
  '@type': 'Organization',
  '@id': publisherId,
  name: site.name,
  url: site.url,
  logo: new URL('icon-512.png', site.url).href,
  sameAs: links.filter((l) => l.name === 'Instagram').map((l) => l.url),
};

export const hostsLd = hosts.map((h) => ({
  '@type': 'Person',
  '@id': personId(h.id),
  name: h.name,
  jobTitle: 'Programledare',
  worksFor: { '@id': publisherId },
  ...('award' in h ? { award: h.award } : {}),
}));

export const episodeLd = (e: Episode) => ({
  '@type': 'PodcastEpisode',
  '@id': `${episodeUrl(e)}#avsnitt`,
  name: e.title,
  episodeNumber: e.number,
  datePublished: e.date.toISOString(),
  description: e.paragraphs.join(' '),
  duration: `PT${e.seconds}S`,
  inLanguage: 'sv-SE',
  url: episodeUrl(e),
  sameAs: e.url,
  associatedMedia: { '@type': 'MediaObject', contentUrl: e.audio, encodingFormat: 'audio/mpeg' },
  partOfSeries: seriesRef,
});

export const breadcrumbLd = (trail: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((t, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: t.name,
    item: new URL(t.path, site.url).href,
  })),
});
