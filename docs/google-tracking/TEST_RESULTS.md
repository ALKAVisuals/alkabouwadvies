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

## Stap 4 · Eindtests, 4 december 2026

De tests gebruikten de Netlify-build van de projectbranch, Chromium, nagebootste hostnamen, geblokkeerde DNS, lokaal geleverde scripts en afgevangen requests. Alle formulierantwoorden kwamen uit de testomgeving. Requests richting Google-diensten zijn afgevangen of lokaal afgehandeld vóór verzending. Bij de gerichte proef met bestemmingen zijn de actuele openbare Google JavaScriptbestanden vooraf als statische bestanden opgehaald en vervolgens lokaal uitgevoerd. De aparte Ads-controles lazen uitsluitend instellingen en bestaande historische totalen uit.

### Websitecode en bediening

| Controle | Uitkomst |
| --- | --- |
| Build en regressiesuite | `npm run build` geslaagd. `npm test` meldde 67 geslaagd, 0 mislukt en 0 overgeslagen op de behouden websitecode. |
| Scope en laadvolgorde | Alle 31 reguliere routes, inclusief acht blogartikelen, met geblokkeerde meetloaders vóór toestemming. Bij opgeslagen advertentietoestemming riep de site op elke route eenmaal hetzelfde GTM-ID, dezelfde GA4-ID en dezelfde Contentsquare-tag aan. In de gecontroleerde wachtrij stonden de default en consent-update vóór de initialisatie van GTM. De afzonderlijke proef met echte leveranciersscripts vond een uitzondering op het aantal GA4-bibliotheekaanvragen, hieronder beschreven. |
| Uitsluitingen | Geen nieuwe GTM-loader in de 33 uitgesloten HTML-bronbestanden. Het doorverwijzende `aankoopadvies.html` bevat geen container. De opgevraagde homepage ná de redirect valt wel binnen de scope. |
| Consent Mode V2 | Eerste bezoek, Weigeren, Alleen analyse, Analyse + conversiemeting, opgeslagen keuze, vernieuwde keuze en intrekken zijn getest. `ad_user_data` en `ad_personalization` bleven `denied`. Intrekking en cookieopruiming werkten in één en twee geopende tabbladen. |
| Integraties en preview | GA4 en Contentsquare werden voor analyse geladen. GTM startte na toestemming voor conversiemeting op beide nagebootste productiehosts. Geen van de drie werd aangevraagd op de previewhost, ook na toestemming en navigatie. ChatGPT-campagnevelden verschenen bij een synthetische ChatGPT-campagne na toestemming. Een Google-klik-ID kreeg voorrang. |
| Formulieren | De 23 routes met het gedeelde contactformulier en de zes afwijkende formulieren op homepage, contactpagina, constructieberekening, dakkapel, aanbouw/uitbouw en bouwtekening zijn met gesimuleerde HTTP 200-antwoorden ingediend. Steeds één lokaal onderschepte POST en bij advertentietoestemming één website-event `generate_lead` met uitsluitend het formuliertype. Ook ongeldige invoer, een gesimuleerde 500 gevolgd door een geslaagde retry, een synthetische PDF, geen toestemming en alleen analyse zijn gecontroleerd. De aflevering door Netlify Forms of e-mail is buiten deze test gebleven. |
| Dienstenkiezer | Projectkeuze Dakkapel, hulpvraag Bouwtekening, drie inhoudelijke keuzes en doorgang naar stap 4 zijn doorlopen. Het aanvraagformulier nam project en dienstverlening over. De test gebruikte lokaal gekopieerde reguliere GSAP-, ScrollTrigger- en Lenis-bestanden. Bij uitval van GSAP stopt bestaande homepagina-JavaScript vóór het instellen van de kiezer. Deze afhankelijkheid bestond al en is als apart verbeterpunt vastgelegd. |
| Banner op verschillende schermen | Desktop 1440 × 900, tablet 820 × 1180 en mobiel 390 × 844 plus drie grensformaten. Gelijkwaardige knoppen, heropenen, focus, Escape en mobiel menu gecontroleerd. De bestaande screenshots zijn onder stap 3 beschikbaar. De vormgeving bleef ongewijzigd. |
| Lokale beoordelingsserver | De homepage, contactpagina, een blogartikel en het consentscript gaven HTTP 200 op de lokale statische server. Zie [README.md](README.md). |
| Tag Assistant | Niet uitgevoerd. De gewone preview blokkeert de meetloaders. De geïsoleerde browser gebruikt lokaal afgevangen bestemmingen en er is voor deze branch geen afzonderlijke Tag Assistant-testbestemming met veilige meetdoelen ingericht. De laadvolgorde is met de browserwachtrij, scriptrequests en echte leveranciersscripts onderzocht. [Google over consentcontrole met Tag Assistant](https://developers.google.com/tag-platform/security/guides/consent-debugging) |
| GitHub en productie vóór push | `main` stond op `5d7ef56`, GitHub Pages gebruikte `main:/`, voor de projectbranch was geen open PR en Netlify publiceerde deploy `6aec9c6ca3f06a0ab4f681a2`. |
| GitHub en productie na push | GitHub toont [`591bc0e`](https://github.com/ALKAVisuals/alkabouwadvies/commit/591bc0e5d66f2586e809ea4b07128a0d1b0e0d53) en de blob-ID’s van de vijf documenten kwamen overeen. Er waren nul GitHub-deployments voor de projectbranch. `main` stond op `5d7ef56` en Netlify publiceerde nog deploy `6aec9c6ca3f06a0ab4f681a2`. |

### Bewezen bevindingen

- **Dubbele GA4-bibliotheekaanvraag bij een laadwedstrijd.** Op de homepage en contactpagina kon GTM bij een vertraagde rechtstreekse GA4-response zelf een tweede `gtag/js` voor hetzelfde GA4-ID aanvragen. Dit is gezien met de echte leveranciersscripts. In de onderzochte formulierproef leverde dat één afgevangen GA4-leadrequest op. Geteste volgordewijzigingen voorkwamen de tweede bibliotheekaanvraag, maar veranderden ook welke gelabelde Ads- of GA4-verzoeken in afzonderlijke scenario’s verschenen. Die varianten zijn daarom teruggenomen. Er is geen websitecode gewijzigd in deze stap.
- **De timer is breder dan de naam en het beleid aangeven.** Het openbare GTM-triggerfilter zoekt op de domein-URL en beperkt zich niet tot de exacte homepage. Op de contactpagina gaf het na 60 seconden zonder formulieractie één `gtm.timer`-event en een afgevangen Ads-conversieverzoek met het bijbehorende label. De alleen-lezen Ads-controle bevestigt dat de timeractie actief en primair is. Het standaardaccountdoel voor websitepaginaweergaven is biedbaar. De bestaande klikacties voor telefoon en e-mail zijn eveneens actief en primair. De huidige beleidsverklaringen beschrijven hoofdzakelijk aanvraagconversies.
- **Een extra URL-parameter bereikt de Ads-request.** De synthetische queryparameter zat in een afgevangen Ads-request, inclusief het gelabelde timerverzoek in de timerproef. De afgevangen GA4-request bevatte de extra parameter niet, in lijn met de bestaande allowlist. Het cookie- en privacybeleid sluiten andere queryparameters uit voor de beschreven metingen. Door de URL-afwijking kan de uitrol niet worden vrijgegeven op basis van de huidige tekst en taginstellingen.

### Mogelijke risico’s en bewuste instellingen

- **Mogelijk dubbele leadconversie.** De native offerteactie en de GA4-import staan allebei actief en primair. Beide gebruiken één conversie per klik binnen hun eigen actie. Dat is geen accountbrede ontdubbeling. Een gesimuleerde aanvraag gaf een GA4-leadrequest en een Ads-request voor `generate_lead`. Een generieke Ads-request bewijst op zichzelf geen registratie onder de native conversieactie. De openbare container bevat daarnaast een voorwaardelijke native offerteactie. De gerichte historische Ads-query gaf in de laatste 30 dagen rijen voor de timer en GA4-import en geen rij voor de native offerteactie. De uitrol zelf was ongepubliceerd. Dubbele registratie van één aanvraag is dus nog niet bewezen. [Google Ads over primaire en secundaire acties](https://support.google.com/google-ads/answer/11461796)
- **Automatische verwerking van aangeleverde gegevens.** De openbare container heeft automatische detectie van aangeleverde gebruikersgegevens en een voorwaardelijke koppeling van `user_data` aan de native offertetrigger. Cookie- en privacybeleid sluiten die verwerking uit. Bij de afgevangen websiteverzoeken voor de geteste synthetische aanvraag is geen synthetisch e-mailadres, bijbehorende geteste hash of `em`-veld aangetroffen. Dat is een waarneming voor dit pad. Het gedrag van andere tagpaden, de serververwerking van Google en inhoudelijke verwerking door Contentsquare zijn hiermee niet vastgesteld.
- **Gevolg van `ad_user_data: 'denied'`.** Dit en `ad_personalization: 'denied'` zijn bewust gehandhaafd. De tags kunnen na conversietoestemming meetverzoeken opbouwen. Google geeft aan dat export van conversies op basis van klik-ID’s en onder meer biedoptimalisatie op GA4-conversies hierdoor beperkt kunnen zijn. De meetimpact van deze branch kan niet uit de geïsoleerde test of historische Ads-totalen worden afgeleid. [Google Ads Consent Mode-referentie](https://support.google.com/google-ads/answer/13802165?hl=en)
- **Verschil binnen het cookiebeleid.** Paragraaf 2 en de banner bieden afzonderlijke websiteanalyse. Paragraaf 4 beschrijft GA4 na de gecombineerde toestemming. De browser bevestigde dat GA4 ook bij Alleen analyse wordt geladen.

### Beslissingen en controles vóór livegang

1. Behandel de pakketbrede uitrol voorlopig als geblokkeerd. Stel vast of timer- en klikacties bedoeld zijn als primaire conversies op de 31 routes, en beslis welke van de twee primaire leadacties voor rapportage en bieding leidend moet zijn.
2. Stem de Ads-tagconfiguratie en de verklaringen op elkaar af voor URL-parameters en automatische gebruikersgegevens. Houd de huidige consentinstellingen aan totdat een eventuele wijziging is goedgekeurd.
3. Beoordeel een enkel, ondersteund GA4-initialisatiepad in samenhang met de GTM-container. Bevestig in een veilige testopstelling dat de gekozen wijziging GA4- en native Ads-paden behoudt en verifieer de toestemmingsstatus met Tag Assistant. Verifieer bestemmingsontvangst op geschikte testacties en houd de uitkomst gescheiden van historische productieconversies.
4. De afhankelijkheid van animatiescripts voor de dienstenkiezer kan afzonderlijk worden aangepakt. De normale formulier- en kiezerpaden slaagden met de bestaande scripts.

Stap 4 omvatte geen wijziging van live Ads- of GTM-instellingen, conversieacties, toestemmingsparameters of websitebestanden. Geen van de geïsoleerde verzoeken is naar echte meetbestemmingen of Netlify Forms doorgestuurd.
