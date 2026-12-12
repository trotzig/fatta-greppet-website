import { XMLParser } from 'fast-xml-parser';
import { FEED } from './site';

export interface Episode {
  number: number;
  title: string;
  paragraphs: string[];
  date: Date;
  seconds: number;
  audio: string;
  url: string;
}

const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

const decode = (s: string) =>
  s.replace(/&(#x?[\da-f]+|\w+);/gi, (match, e: string) => {
    if (e[0] !== '#') return entities[e.toLowerCase()] ?? match;
    const hex = e[1].toLowerCase() === 'x';
    return String.fromCodePoint(parseInt(e.slice(hex ? 2 : 1), hex ? 16 : 10));
  });

/** Beskrivningen som ren text, utan de återkommande raderna med länkar. */
function toParagraphs(html: string) {
  return html
    .split(/<\/p>|<br\s*\/?>/i)
    .map((p) => decode(p.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim())
    .filter((p) => p && !/https?:\/\//.test(p));
}

/** itunes:duration är antingen sekunder eller HH:MM:SS. */
const toSeconds = (d: unknown) => String(d ?? 0).split(':').reduce((sum, part) => sum * 60 + Number(part), 0);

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
        url: audio.replace(/\.mp3.*$/, ''),
      };
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime());

  return episodes.map((e, i) => ({ ...e, number: episodes.length - i }));
}
