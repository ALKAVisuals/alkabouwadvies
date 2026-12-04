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

## Stap 3 · Cookiebanner en Consent Mode V2, 4 december 2026

Chromium gebruikte de lokale Netlify-build met nagebootste hostnamen, geblokkeerde DNS-resolutie, lokaal beantwoorde tagrequests en geblokkeerde uitgaande requests. Er zijn geen formulieren of echte conversies verstuurd.

### Geteste toestemmingswaarden

| Keuze | `analytics_storage` | `ad_storage` | `ad_user_data` | `ad_personalization` | Geverifieerde loaders |
| --- | --- | --- | --- | --- | --- |
| Eerste bezoek of Weigeren | `denied` | `denied` | `denied` | `denied` | Geen GTM, GA4 of Contentsquare |
| Alleen analyse | `granted` | `denied` | `denied` | `denied` | GA4 en Contentsquare |
| Analyse + conversiemeting | `granted` | `granted` | `denied` | `denied` | GA4 en Contentsquare, één GTM na de consent-update |

De toestemmingsmatrix geldt voor de productiehostnamen. Op de previewhost hield de test alle drie de meetloaders geblokkeerd, ook na Analyse + conversiemeting. De bestaande ChatGPT Ads-attributie bleef actief na de toepasselijke keuze en is getest met een synthetische campagneparameter.

### Browser- en buildresultaten

| Controle | Resultaat |
| --- | --- |
| Build en automatisering | `npm run build` geslaagd. `npm test` bevatte 67 geslaagde tests en 0 mislukkingen. |
| Eerste bezoek, opgeslagen keuze en navigatie | Geen externe meetloader vóór een keuze. Geldige keuzes worden op een volgende pagina toegepast. Verlopen, ongeldige en toekomstige toestemmingsdata tonen de banner zonder meetloaders. |
| Weigeren en intrekking | Weigeren, intrekken naar Alleen analyse en volledig intrekken zijn getest. De browser verwijderde synthetische toepasselijke `_gcl_*`-, GA4- en Contentsquare-cookies. Bij intrekking stopte GTM ook in een tweede geopend tabblad. |
| Toetsenbord en bediening | Enter opent de voorkeuren via de footer. Focus gaat naar de titel en Tab bereikt de bediening. Escape en Sluiten herstellen de focus naar de opener. De Cookie-instellingen-knop in het cookiebeleid opende dezelfde voorkeuren. |
| Weergave en overlap | Gecontroleerd op 1440 × 900, 1024 × 768, 820 × 1180, 390 × 844, 320 × 568 en 667 × 375. De drie keuzes hebben steeds dezelfde afmetingen en opmaak. Op tablet daalde de bannerhoogte van 436 naar 153 px. Mobiele navigatie kon over de banner heen open. De offerteknop en dienstenkiezer waren met de banner in beeld bereikbaar door te scrollen. |
| Werkelijke container onder isolatie | Het gedownloade openbare GTM-script startte na toestemming op de contactpagina. Na het vooruitzetten van de browserklok ontstond precies één `gtm.timer`-event van 60 seconden zonder formulieractie. Externe requests bleven tegengehouden. |
| Productie en GitHub vóór push | `main` stond op `5d7ef56`, GitHub Pages gebruikte `main:/`, voor de projectbranch was geen open PR en Netlify publiceerde deploy `6aec9c6ca3f06a0ab4f681a2`. |
| GitHub en productie na push | GitHub toont [`79e7a11`](https://github.com/ALKAVisuals/alkabouwadvies/commit/79e7a1100db4d0ab060048457dec2af104e15ae2) en de blob-ID’s van alle vijftien bestanden, inclusief de vier screenshots, kwamen overeen. Er waren nul GitHub-deployments voor de projectbranch. `main` stond op `5d7ef56` en Netlify publiceerde nog deploy `6aec9c6ca3f06a0ab4f681a2`. |

### Screenshots

| Scherm | Bestand |
| --- | --- |
| Desktop, 1440 × 900 | [Cookiebanner desktop](screenshots/cookiebanner-desktop.png) |
| Tablet, 820 × 1180 | [Cookiebanner tablet](screenshots/cookiebanner-tablet.png) |
| Mobiel, 390 × 844 | [Cookiebanner mobiel](screenshots/cookiebanner-mobiel.png) |
| Heropende voorkeuren met Alleen analyse als opgeslagen keuze | [Cookievoorkeuren](screenshots/cookievoorkeuren.png) |

### Afwijkingen en risico’s vóór productie

- **Timer en klikken.** Het cookie- en privacybeleid beschrijven Google Ads-meting rond een geslaagde aanvraag. De bestaande openbare GTM-container heeft daarnaast aparte tags voor een timer na 60 seconden, telefoonklikken en e-mailklikken. Bij uitrol naar de reguliere pagina’s komen meer pagina’s in bereik van deze triggers. Bevestig welke gebeurtenissen als conversie meetellen en of de beschrijving daarbij past.
- **Mogelijk dubbele leadconversie.** De website geeft `generate_lead` na een geslaagde formulierverzending door aan GA4. De container heeft voor datzelfde event ook een voorwaardelijke native Ads-tag. De bestaande documentatie noemt de GA4-import als primaire actie. Zonder verificatie in Google Ads staat niet vast of de native actie en de import beide worden geteld of voor biedingen gebruikt. [Google Ads over primaire en secundaire conversieacties](https://support.google.com/google-ads/answer/11461796)
- **Verbeterde conversies.** Cookie- en privacybeleid sluiten verbeterde conversies en verzending van formulierinhoud of contactgegevens uit. De openbare container bevat instellingen voor automatische herkenning van aangeleverde gegevens en een `user_data`-koppeling bij de native leadtag. De site geeft daarom ook bij advertentietoestemming `ad_user_data: 'denied'` door en blijft `ad_personalization: 'denied'` gebruiken. Google beschrijft dat dit gebruik van aangeleverde persoonsgegevens voor advertenties uitsluit en kan beperken hoeveel conversiegegevens via klik-ID’s naar Ads worden geëxporteerd. De uiteindelijke gegevensverwerking en conversietoewijzing zijn nog te verifiëren. [Google Ads Consent Mode-referentie](https://support.google.com/google-ads/answer/13802165?hl=en)
- **URL-gegevens en tekstconsistentie.** GA4 krijgt vanuit de site het pad en maximaal de toegestane Google-klik-ID’s. De bestaande native Ads-tags krijgen een eigen URL-variabele. Controleer bij die route of ook andere queryparameters kunnen worden meegestuurd, gezien de beperktere uitleg in het beleid. Paragraaf 4 van het cookiebeleid noemt GA4 pas bij toestemming voor analyse én conversiemeting, terwijl paragraaf 2 en de banner ook Alleen analyse aanbieden.
- **Volgorde voor beoordeling.** Deze review geeft voldoende bewijs voor de websitecode in de projectbranch. De productiegeschiktheid blijft afhankelijk van verificatie van de feitelijke tagrequests, conversieacties en beleidsteksten. Er zijn in deze stap geen live Ads- of GTM-instellingen of beleidspagina’s gewijzigd.

## Vervolgcontroles

| Controle | Verwacht | Uitkomst |
| --- | --- | --- |
| Meetgebeurtenissen van de live bestemmingen | Valideer werkelijke meetgebeurtenissen en conversietelling binnen een veilige testopzet. | Nog niet uitgevoerd |
| Formulieren en dienstenkiezer in de browser | De bestaande paden blijven bruikbaar onder geïsoleerde testcondities. | Nog niet uitgevoerd |
| Google Tag Assistant, GTM-container en Google Ads-ontvangst | Valideer veilig de daadwerkelijke consent- en tagvolgorde. Registreer afzonderlijk wat over Ads-ontvangst kan worden aangetoond. | Nog niet uitgevoerd |

De nulmeting gebruikte lokale code en simulaties, plus leescontroles op GitHub en Netlify. Er zijn geen echte formulieren verstuurd of conversies veroorzaakt. Screenshots horen bij de beoordeling van de cookiebanner in een latere stap.
