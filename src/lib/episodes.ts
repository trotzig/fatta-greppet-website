import { XMLParser } from 'fast-xml-parser';
import { FEED } from './site';
import { decode, toParagraphs, toSeconds, toUrl } from './text';

export interface Episode {
  number: number;
  title: string;
  paragraphs: string[];
  date: Date;
  seconds: number;
  audio: string;
  url: string;
}

export async function getEpisodes(): Promise<Episode[]> {
  const res = await fetch(FEED);
  if (!res.ok) throw new Error(`RSS-flödet svarade ${res.status}`);

  const parser = new XMLParser({
    ignoreAttributes: false,
    parseTagValue: false,
    isArray: (name) => name === 'item',
  });
  const items: any[] = parser.parse(await res.text())?.rss?.channel?.item ?? [];

  // Hellre ett misslyckat bygge (den gamla sajten ligger kvar) än en sajt utan avsnitt.
  if (!items.length) throw new Error('RSS-flödet innehåller inga avsnitt');

  const episodes = items
    .filter((i) => (i['itunes:episodeType'] ?? 'full') === 'full')
    .map((i) => {
      const audio: string = i.enclosure['@_url'];
      return {
        title: decode(i.title),
        paragraphs: toParagraphs(i.description ?? ''),
        date: new Date(i.pubDate),
        seconds: toSeconds(i['itunes:duration']),
        audio,
        url: toUrl(audio),
      };
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime());

  return episodes.map((e, i) => ({ ...e, number: episodes.length - i }));
}
