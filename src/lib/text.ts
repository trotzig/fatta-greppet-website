// Delas av bygget och webbläsaren, så att avsnitten ser likadana ut oavsett var de läses in.

const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

export const decode = (s: string) =>
  s.replace(/&(#x?[\da-f]+|\w+);/gi, (match, e: string) => {
    if (e[0] !== '#') return entities[e.toLowerCase()] ?? match;
    const hex = e[1].toLowerCase() === 'x';
    return String.fromCodePoint(parseInt(e.slice(hex ? 2 : 1), hex ? 16 : 10));
  });

/** Beskrivningen som ren text, utan de återkommande raderna med länkar. */
export function toParagraphs(html: string) {
  return html
    .split(/<\/p>|<br\s*\/?>/i)
    .map((p) => decode(p.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim())
    .filter((p) => p && !/https?:\/\//.test(p));
}

/** itunes:duration är antingen sekunder eller HH:MM:SS. */
export const toSeconds = (d: unknown) => String(d ?? 0).split(':').reduce((sum, part) => sum * 60 + Number(part), 0);

/** Avsnittets sida hos Buzzsprout har samma adress som ljudfilen, utan ändelsen. */
export const toUrl = (audio: string) => audio.replace(/\.mp3.*$/, '');

/** Avsnittets adress på sajten, till exempel "20247649-val-misar-och-player-of-the-year". */
export const toId = (audio: string) => toUrl(audio).replace(/^.*\//, '');

export const formatDate = (d: Date) =>
  d.toLocaleDateString('sv-SE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Stockholm' });
