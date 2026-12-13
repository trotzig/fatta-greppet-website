# fattagreppet.se

Webbplatsen för [Fatta Greppet](https://fattagreppet.se), golfpodden med Max Jansson, Olle Widegren och Petter Lehmann.

Sajten är statisk och byggd med [Astro](https://astro.build). Den har en startsida, en sida per avsnitt under `/avsnitt/`, en lista med alla avsnitt och en guide till svenska golfpoddar. Avsnitten hämtas från poddens [RSS-flöde](https://rss.buzzsprout.com/1774883.rss) när sajten byggs. När någon öppnar startsidan läser webbläsaren också flödet, och lägger överst till avsnitt som har släppts efter bygget (`src/lib/live.ts`). Ett sådant avsnitt får sin egen sida vid nästa bygge.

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
- **Övriga texter på startsidan:** `src/pages/index.astro`
- **Guiden till svenska golfpoddar:** `src/lib/poddar.ts`. Skriv beskrivningarna med egna ord, gå igenom listan en gång om året och ändra datumet överst i filen.
- **Sidhuvud, sidfot och statistik för alla sidor:** `src/layouts/Sida.astro`
- **Utseende:** `src/styles.css`
- **Avsnitt:** ändras i Buzzsprout, aldrig här

## Publicering

`.github/workflows/publicera.yml` bygger och publicerar till GitHub Pages vid varje push till `main`, och två gånger om dagen för att få med nya avsnitt. Om RSS-flödet inte svarar misslyckas bygget, och den senaste fungerande versionen ligger kvar.

Vill du få ut ett nytt avsnitt direkt kan du köra arbetsflödet **Publicera** för hand under fliken Actions.

### Domän

Sajten ligger på `https://fattagreppet.se`, utan `www`. Adressen kommer från `site.url` i `src/lib/site.ts` och används i kanonisk länk, delningstaggar, JSON-LD och webbplatskartan. `public/robots.txt` pekar ut webbplatskartan med samma adress.

Så här är domänen uppsatt:

- **GitHub Pages:** `fattagreppet.se` är vald som domän under Settings → Pages, med **Enforce HTTPS** påslaget. Byt alltid domän där innan DNS ändras, så att ingen annan kan ta domänen på GitHub Pages.
- **DNS hos Gandi:** `A`-poster för `@` till `185.199.108.153`, `185.199.109.153`, `185.199.110.153` och `185.199.111.153`, `AAAA`-poster för `@` till `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153` och `2606:50c0:8003::153`, och `CNAME` för `www` till `trotzig.github.io.` Då skickar GitHub Pages `www.fattagreppet.se` vidare till `fattagreppet.se`. `MX`- och `TXT`-posterna för e-post ska vara kvar.
- **Sökmotorer:** sajten ska vara tillagd i Google Search Console, med `sitemap-index.xml` inskickad.

`demo` i `src/lib/site.ts` ska vara `false`. Med `true` byggs sajten för `demo.fattagreppet.se` och får `noindex`, vilket bara är till för en förhandsvisning på en egen underdomän.

## Statistik

Besök och klick på utgående länkar räknas med [Plausible](https://plausible.io), som inte använder kakor. Skriptets adress står i `src/lib/site.ts`. Det laddas bara i den byggda, skarpa sajten och räknar inte besök på `localhost`.

När någon börjar spela ett avsnitt på sajten skickas händelsen `Spela` med avsnittets titel. För att den ska synas i Plausible behöver ett mål med namnet `Spela` finnas under sajtens inställningar där.

## Rättigheter

Repot är publikt för att sajten ska kunna ligga på GitHub Pages. Det har ingen öppen licens.

- Poddens namn, logotyp, texter och porträtten av programledarna tillhör Fatta Greppet och får inte återanvändas utan tillåtelse.
- Typsnitten Big Shoulders Display och Familjen Grotesk används under SIL Open Font License. Licenstexterna finns i `licenses/`.
