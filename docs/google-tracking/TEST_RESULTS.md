# Testresultaten

## Stap 1 · Nulmeting, 4 december 2026

Uitgevoerd in de lokale checkout met Node.js `v24.22.3` op basis van `5d7ef561ade1ecd491758fcb8791cd12bfe334b8`.

| Controle | Verwacht | Werkelijk | Uitkomst |
| --- | --- | --- | --- |
| GitHub-ref en lokale status bij start | Actuele `main`, schone checkout en eenduidige projectbranch | GitHub en lokaal identieke `main`-SHA. De projectbranch ontbrak op GitHub en is lokaal vanaf die SHA aangemaakt. | Geslaagd |
| HTML-inventaris | Alle bronbestanden geclassificeerd en alle actieve routes herleidbaar | 64 bronbestanden. 31 unieke sitemaproutes komen overeen met de 31 reguliere pagina’s. `aankoopadvies.html` is een permanente redirect naar de homepage. | Geslaagd |
| Statische GTM-locatie en vergelijking met Google | Container-ID en snippet in de bron en gebouwde homepage vaststellen | Eén loader voor `GTM-P467L5JC` in `index.html`, zowel in bron als build. Komt inhoudelijk overeen met het huidige handmatige snippet. De uitgestelde consentcode staat verderop in de gebouwde `head`. Runtime-laadvolgorde blijft te valideren. | Geslaagd voor broncontrole |
| `npm run build` | Lokale build slaagt | 32 gegenereerde pagina’s. 33 HTML-bestanden in `_site` inclusief de gekopieerde Netlify-formulierdefinitie. | Geslaagd |
| `npm test` | Bestaande suite slaagt | 66 geslaagd, 0 mislukt, 0 overgeslagen. De suite bevat statische en gesimuleerde checks van consent, GA4, Contentsquare, ChatGPT-attributie, formuliergedrag, dienstenkiezer en buildbereik. | Geslaagd |
| Productie en GitHub Pages vóór push | Referentie voor productie en repo-inrichting vastleggen | HTTP HEAD op het domein gaf 200 via Netlify. Project `bouwadvies` publiceert deploy `6aec9c6ca3f06a0ab4f681a2` uit `main` op de referentiecommit. GitHub Pages gebruikt `main:/`. De Actions-API meldde alleen de beheerde GitHub Pages-workflow en in de checkout staan geen eigen workflows. | Geslaagd |
| Directe push zonder Netlify-deploy | Aantoonbare manier om productie- en branch-deploy over te slaan | Netlify documenteert `[skip netlify]` in het bericht van de laatste direct gepushte commit. Er is geen PR nodig voor deze stap. Branchelijsten in Netlify waren niet zichtbaar via de connector. GitHub-webhooks uitlezen gaf HTTP 403. [Netlify deploys beheren](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#skip-a-deploy) | Veilige pushmethode vastgesteld |
| GitHub en gepubliceerde versie na push | Documentatie op projectbranch. De referentie van `main` en de gepubliceerde Netlify-deploy komen overeen met de waarden vóór push. | GitHub retourneerde [`e120774`](https://github.com/ALKAVisuals/alkabouwadvies/commit/e12077401d9c6ed29f37e19066fe9ac4d8e64b78), alle vijf documentatiebestanden en de oorspronkelijke `main`-SHA. De API meldde nul checkruns voor de commit, nul deployments en nul open PR’s voor de projectbranch. Netlify toonde opnieuw gepubliceerde deploy `6aec9c6ca3f06a0ab4f681a2`. | Geslaagd |

De paden in het gedocumenteerde bereik en de lokale Markdown-links zijn gecontroleerd. De 31 paden komen exact overeen met de sitemap en hun gebundelde HTML bevat het bestaande consentscript. De statische GTM-loader komt alleen op de homepage voor.

## Vervolgcontroles

| Controle | Verwacht | Uitkomst |
| --- | --- | --- |
| GTM op alle 31 pagina’s en afwezigheid van nieuwe GTM-code op uitgesloten pagina’s | Juiste container, eenmaal geladen op geschikte pagina’s en binnen de gekozen toestemmingsscope. | Nog niet uitgevoerd |
| Consent Mode V2, laadvolgorde en keuzes | Controleer de vier parameters bij eerste bezoek, weigeren, alleen analyse, advertentietoestemming, opgeslagen voorkeur, wijziging en intrekking. Personalisatie blijft `denied`. | Nog niet uitgevoerd |
| Navigatie, GA4, Contentsquare en ChatGPT-attributie in de browser | Opgeslagen keuzes blijven geldig tussen pagina’s. Er ontstaan geen dubbele meetgebeurtenissen. | Nog niet uitgevoerd |
| Formulieren en dienstenkiezer in de browser | De bestaande paden blijven bruikbaar onder geïsoleerde testcondities. | Nog niet uitgevoerd |
| Desktop, tablet en mobiel | Banner is compact, toegankelijk, gelijkwaardig voor beide hoofdkeuzes en overlapt geen belangrijke bediening. Voeg bewijs toe voor desktop en mobiel, inclusief cookie-instellingen. | Nog niet uitgevoerd |
| Netwerkverkeer in de previewomgeving | Geen productieconversies, formulieraanvragen of onbedoelde meetverzoeken. | Nog niet uitgevoerd |
| Google Tag Assistant, GTM-container en Google Ads-ontvangst | Valideer veilig de daadwerkelijke consent- en tagvolgorde. Registreer afzonderlijk wat over Ads-ontvangst kan worden aangetoond. | Nog niet uitgevoerd |

De nulmeting gebruikte lokale code en simulaties, plus leescontroles op GitHub en Netlify. Er zijn geen echte formulieren verstuurd of conversies veroorzaakt. Screenshots horen bij de beoordeling van de cookiebanner in een latere stap.
