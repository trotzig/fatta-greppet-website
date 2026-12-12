# fattagreppet.se

Webbplatsen för [Fatta Greppet](https://fattagreppet.se), golfpodden med Max Jansson, Olle Widegren och Petter Lehmann.

Sajten är en enda statisk sida byggd med [Astro](https://astro.build). Avsnitten hämtas från poddens [RSS-flöde](https://rss.buzzsprout.com/1774883.rss) när sajten byggs. När någon öppnar sidan läser webbläsaren också flödet, och lägger överst till avsnitt som har släppts efter bygget (`src/lib/live.ts`).

## Kom igång

Du behöver Node 24.

```bash
npm install
npm run dev
```

| Kommando | Vad det gör |
| --- | --- |
| `npm run dev` | Startar en lokal server på `localhost:4321` |
| `npm run build` | Bygger sajten till `dist/` |
| `npm run preview` | Visar den byggda sajten lokalt |
| `npm run images` | Skapar om ikoner och delningsbild från faviconen och soffbilden |

## Ändra innehåll

- **Länkar, presentationer och metabeskrivning:** `src/lib/site.ts`
- **Övriga texter på sidan:** `src/pages/index.astro`
- **Utseende:** `src/styles.css`
- **Avsnitt:** ändras i Buzzsprout, aldrig här

## Publicering

`.github/workflows/publicera.yml` bygger och publicerar till GitHub Pages vid varje push till `main`, och två gånger om dagen för att få med nya avsnitt. Om RSS-flödet inte svarar misslyckas bygget, och den senaste fungerande versionen ligger kvar.

Vill du få ut ett nytt avsnitt direkt kan du köra arbetsflödet **Publicera** för hand under fliken Actions.

### Demo och skarp domän

`demo` i `src/lib/site.ts` styr vilken adress sajten byggs för. Med `true` byggs den för `demo.fattagreppet.se` och döljs för sökmotorer. Sätt den till `false` och byt domän under Settings → Pages när sajten ska ligga på `fattagreppet.se`.

## Rättigheter

Repot är publikt för att sajten ska kunna ligga på GitHub Pages. Det har ingen öppen licens.

- Poddens namn, logotyp, texter och porträtten av programledarna tillhör Fatta Greppet och får inte återanvändas utan tillåtelse.
- Typsnitten Big Shoulders Display och Familjen Grotesk används under SIL Open Font License. Licenstexterna finns i `licenses/`.
