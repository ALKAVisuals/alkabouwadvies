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

## Stap 2 · GTM-uitrol, 4 december 2026

De browsertests gebruikten Chromium met lokale HTML en scripts uit de Netlify-build, nagebootste hostnamen, geblokkeerde DNS-resolutie en onderschepte requests. De consentkeuzes en navigatie zijn in de echte browser uitgevoerd. De tests verstuurden geen formulieren, productieconversies of netwerkrequests naar de meetdiensten.

| Controle | Werkelijk | Uitkomst |
| --- | --- | --- |
| Uitgangsvolgorde vaststellen | Met vertraagde levering van `privacy-consent.js` voerde de nagebootste oude homepage GTM uit vóór `consent default`, ook op de previewhost. | Reproduceerbaar |
| Build en regressiesuite | `npm run build` genereerde 32 pagina’s plus het Netlify-formulierbestand. `npm test` meldde 67 geslaagd, 0 mislukt en 0 overgeslagen. | Geslaagd |
| Alle 31 sitemaproutes en acht blogartikelen | Zonder keuze werd geen GTM, GA4 of Contentsquare aangevraagd. Met opgeslagen advertentietoestemming had iedere pagina één GTM-loader, één GA4-loader, één Contentsquare-loader en de bestaande ChatGPT-loader. | Geslaagd |
| Laadvolgorde en herhaalde toestemming | De GTM-teststub zag eerst de vier geweigerde standaardwaarden. Bij het starten stonden de update met advertentietoestemming en de Google-initialisatie al in de wachtrij. Personalisatie bleef `denied`. Herhaald accepteren voegde geen loader toe. | Geslaagd |
| Weigeren, alleen analyse en intrekken | Weigeren blokkeerde de meetloaders. Alleen analyse laadde GA4 en Contentsquare. Intrekking naar Alleen analyse herlaadde zonder GTM. Volledige intrekking herlaadde zonder externe meetloaders. | Geslaagd |
| ChatGPT Ads-attributie | De loader bleef op alle reguliere pagina’s aanwezig. Een synthetisch ChatGPT-campagnelabel werd na advertentietoestemming in de sessie opgeslagen. De bestaande tests controleren ook het wissen bij een latere Google Ads-klik. | Geslaagd |
| Uitgesloten HTML-bestanden | 32 uitgesloten bestanden deden ook met advertentietoestemming geen GTM-aanvraag. `aankoopadvies.html` had zelf geen container en verwees door naar de actieve homepage. Beide technische bestanden hadden geen GTM in de Netlify-build. | Geslaagd |
| Hostnamen en preview | Beide productiehostnamen zijn lokaal nagebootst. Op de previewhost werden GTM, GA4 en Contentsquare ook met advertentietoestemming en bij navigatie naar een blogartikel tegengehouden. | Geslaagd |
| Gepubliceerde container binnen de isolatie | Het gedownloade openbare GTM-script startte na toestemming op de homepage, contactpagina en een blogartikel. Alle vervolgrequests zijn geblokkeerd of lokaal beantwoord. | Geslaagd voor initialisatie |
| Productie en GitHub vóór push | `main` stond op `5d7ef56`, GitHub Pages gebruikte `main:/`, er was geen open PR voor de projectbranch en Netlify publiceerde nog deploy `6aec9c6ca3f06a0ab4f681a2`. | Geslaagd |
| GitHub en gepubliceerde versie na push | GitHub toont [`6181a99`](https://github.com/ALKAVisuals/alkabouwadvies/commit/6181a99ece675b359b9e7345e1f2a44465357660) en de blob-ID’s van alle tien gewijzigde bestanden kwamen overeen. De projectbranch had nul GitHub-deployments. GitHub Pages gebruikte `main:/`, `main` stond op `5d7ef56` en Netlify publiceerde nog deploy `6aec9c6ca3f06a0ab4f681a2`. | Geslaagd |

### Open controles vóór productie

De openbare containerconfiguratie is apart gelezen als JavaScriptbestand. Zij bevat Ads-tags voor telefoon- en e-mailklikken, een timer van 60 seconden en een voorwaardelijke `generate_lead`-trigger. Ook bevat zij instellingen voor automatische verwerking van aangeleverde gebruikersgegevens. De configuratie toont mogelijke tagpaden. Welke gegevens Google in productie werkelijk ontvangt en welke acties als conversie meetellen, is hiermee nog niet bevestigd.

Controleer vóór productie of de timer en de overige Ads-acties voor alle 31 pagina’s bedoeld zijn. Controleer of een aanvraag via zowel de native Ads-tag als de bestaande GA4-import kan meetellen en of verwerking van gebruikersgegevens overeenkomt met de cookietekst. Gebruik Tag Assistant onder geïsoleerde omstandigheden voor runtimeverificatie. [Google over verbeterde conversies via GTM](https://support.google.com/google-ads/answer/13262500)

## Vervolgcontroles

| Controle | Verwacht | Uitkomst |
| --- | --- | --- |
| Consent Mode V2 en cookiebanner in stap 3 | Herhaal de consentcontroles na eventuele aanpassingen. Toets bediening en toegankelijkheid. | Wacht op stap 3 |
| Meetgebeurtenissen van de live bestemmingen | Valideer werkelijke meetgebeurtenissen en conversietelling binnen een veilige testopzet. | Nog niet uitgevoerd |
| Formulieren en dienstenkiezer in de browser | De bestaande paden blijven bruikbaar onder geïsoleerde testcondities. | Nog niet uitgevoerd |
| Desktop, tablet en mobiel | Banner is compact, toegankelijk, gelijkwaardig voor beide hoofdkeuzes en overlapt geen belangrijke bediening. Voeg bewijs toe voor desktop en mobiel, inclusief cookie-instellingen. | Nog niet uitgevoerd |
| Google Tag Assistant, GTM-container en Google Ads-ontvangst | Valideer veilig de daadwerkelijke consent- en tagvolgorde. Registreer afzonderlijk wat over Ads-ontvangst kan worden aangetoond. | Nog niet uitgevoerd |

De nulmeting gebruikte lokale code en simulaties, plus leescontroles op GitHub en Netlify. Er zijn geen echte formulieren verstuurd of conversies veroorzaakt. Screenshots horen bij de beoordeling van de cookiebanner in een latere stap.
