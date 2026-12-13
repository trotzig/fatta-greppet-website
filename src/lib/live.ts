import { FEED } from './site';
import { decode, formatDate, toId, toParagraphs, toSeconds, toUrl } from './text';

/** Lägger till avsnitt som har släppts efter att sajten byggdes. */
export async function addNewEpisodes() {
  const list = document.querySelector<HTMLOListElement>('.episodes ol');
  const latest = list?.querySelector<HTMLLIElement>('li');
  if (!list || !latest) return;
  const latestDate = Date.parse(latest.querySelector('time')!.dateTime);
  const latestNumber = Number(latest.dataset.number);

  // no-cache: fråga alltid efter en ny version i stället för att lita på webbläsarens kopia.
  const res = await fetch(FEED, { cache: 'no-cache' });
  if (!res.ok) return;
  const feed = new DOMParser().parseFromString(await res.text(), 'text/xml');

  const fresh = [...feed.getElementsByTagName('item')]
    .map((item) => {
      const text = (tag: string) => item.getElementsByTagName(tag)[0]?.textContent?.trim() ?? '';
      return {
        type: text('itunes:episodeType') || 'full',
        title: decode(text('title')),
        paragraphs: toParagraphs(text('description')),
        date: new Date(text('pubDate')),
        seconds: toSeconds(text('itunes:duration')),
        audio: item.getElementsByTagName('enclosure')[0]?.getAttribute('url') ?? '',
      };
    })
    .filter((e) => e.type === 'full' && e.audio.startsWith('https://') && e.date.getTime() > latestDate)
    // Ett avsnitt som redan visas kan ha fått ett nytt datum.
    .filter((e) => !document.querySelector(`.episodes li[data-id="${CSS.escape(toId(e.audio))}"]`))
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  fresh.forEach((e, i) => {
    // Kopian av det senaste avsnittet ger samma uppmärkning som i index.astro.
    const li = latest.cloneNode(true) as HTMLLIElement;
    const number = latestNumber + i + 1;
    li.dataset.number = String(number);
    li.dataset.id = toId(e.audio);

    // Avsnittets egen sida finns först efter nästa bygge. Till dess går länken till Buzzsprout.
    const link = li.querySelector('h3 a') as HTMLAnchorElement;
    link.href = toUrl(e.audio);
    link.textContent = e.title;

    const time = li.querySelector('time')!;
    time.dateTime = e.date.toISOString();
    time.textContent = formatDate(e.date);
    li.querySelector('.meta')!.replaceChildren(`Avsnitt ${number}, `, time, `, ${Math.round(e.seconds / 60)} min`);

    const audio = li.querySelector('audio')!;
    audio.src = e.audio;
    audio.dataset.title = e.title;
    delete audio.dataset.counted;
    audio.setAttribute('aria-label', `Spela ${e.title}`);

    li.querySelectorAll('p:not(.meta)').forEach((p) => p.remove());
    for (const text of e.paragraphs) {
      const p = document.createElement('p');
      p.textContent = text;
      audio.before(p);
    }
    list.prepend(li);
  });
}
