import type { APIRoute } from 'astro';
import { getEpisodes } from '../lib/episodes';
import { episodeUrl } from '../lib/schema';
import { FEED, hosts, links, pages, site } from '../lib/site';

// En kort sammanfattning av sajten i Markdown, för AI-assistenter. Byggs av samma uppgifter som sidorna.
export const GET: APIRoute = async () => {
  const episodes = await getEpisodes();
  const text = `# ${site.name}

> ${site.description}

- Språk: svenska
- Ämne: golf (världstourerna, utrustning, svingteknik, vardagsgolf och golfkultur)
- Programledare: ${hosts.map((h) => h.name).join(', ')}
- Utgivning: ett nytt avsnitt varje vecka
- Antal avsnitt: ${episodes.length}
- RSS-flöde: ${FEED}

## Lyssna

${links.filter((l) => l.url !== FEED).map((l) => `- [${l.name}](${l.url})`).join('\n')}

## Sidor

- [Startsidan](${site.url})
${pages.map((p) => `- [${p.name}](${new URL(p.path, site.url).href})`).join('\n')}

## Avsnitt

${episodes.map((e) => `- [Avsnitt ${e.number}: ${e.title}](${episodeUrl(e)}), ${e.date.toISOString().slice(0, 10)}`).join('\n')}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
