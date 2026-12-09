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

## Stap 5 · Definitieve technische beoordeling, 4 december 2026

**NOG NIET GEREED VOOR LIVEGANG.** De beperkte URL-correctie is getest. Een aanvullend Google-verzoek bevat nog de onbewerkte pagina-URL. De tweede GA4-aanvraag bij een laadwedstrijd blijft mogelijk. De voorgestelde beleidstekst en verdere ingrepen in taginstellingen wachten op beoordeling. De live Ads-acties, doelen, primaire en secundaire inrichting, budgetten, campagnes, biedstrategieën en de live GTM-container zijn ongemoeid gelaten.

### Uitgevoerde eindtests

De Netlify-build draaide lokaal in Chromium met nagebootste hostnamen, geblokkeerde DNS, afgevangen requests en synthetische gegevens. Google-scripts zijn als statische bestanden lokaal teruggespeeld. Formulier-POST’s, Ads-verzoeken en Google Analytics-verzoeken zijn lokaal beantwoord of geblokkeerd voordat ze een externe bestemming bereikten.

| Controle | Resultaat |
| --- | --- |
| Build en regressiesuite | `npm run build` geslaagd. `npm test` meldde 67 geslaagd, 0 mislukt en 0 overgeslagen. |
| Scope en preview | Alle 31 reguliere routes, inclusief acht blogartikelen, gecontroleerd. De site biedt GTM pas aan na de keuze voor conversiemeting. De 33 uitgesloten HTML-paden hebben zelf geen nieuwe GTM-loader. De bestaande doorverwijzing van `aankoopadvies.html` landt wel op de in-scope homepage. Op de previewhost werd GTM, GA4 of Contentsquare niet aangevraagd, ook niet na toestemming en navigatie. |
| Consent en opmaak | Eerste bezoek, Weigeren, Alleen analyse, Analyse + conversiemeting, opgeslagen en ongeldige keuzes, intrekking en intrekking over twee tabbladen geslaagd. Startwaarden en `ad_user_data: 'denied'` en `ad_personalization: 'denied'` gecontroleerd. Lay-outcontroles op desktop, tablet, mobiel en drie tussenformaten geslaagd. De zwart-gouden Inter-banner en drie gelijkwaardige knoppen zijn behouden. [Screenshots uit stap 3](#screenshots) |
| Metingen en formulieren | GA4, Contentsquare-loader en ChatGPT Ads-attributie gecontroleerd onder hun bestaande keuzes. De 23 gedeelde contactformulieren en de zes afwijkende formulieren, inclusief de dienstenkiezer, slaagden met lokale serverantwoorden. Ook validatiefout, HTTP-fout en retry, campagnevelden, gesimuleerde bijlage en voorrang voor Google-klik zijn gecontroleerd. |
| Timer, telefoon, e-mail en native offerte | Met vertraagde GA4-responses zijn een timer na 60 seconden, telefoon- en e-mailklikken en één geslaagde synthetische offerte getest. In deze proef zijn alle vier de gelabelde Ads-verzoeken afgevangen. Ze gebruikten de gefilterde URL. In het offertescenario zijn één gelabeld native conversieverzoek en één GA4-`generate_lead`-verzoek voor dezelfde lokale aanvraag waargenomen. Het afzonderlijke bestaande Ads-event was ook zichtbaar. De serverregistratie is in deze opstelling niet getest. |
| URL en klik-ID’s | In de normale proef met Alleen analyse bevatte het GA4-paginaweergaveverzoek geen synthetische Google-klik-ID. Na toestemming voor conversiemeting bevatte het gewone Ads-verzoek en de volgende GA4-lead die toegestane ID wel. De extra synthetische queryparameter was afwezig in die verzoeken en in de geteste gelabelde Ads-conversies. Het aanvullende Ads-gerelateerde `/ccm/collect`-verzoek bevatte die extra parameter nog. Volledige URL-minimalisatie is daarmee **niet geslaagd**. |
| Aangeleverde gegevens | Geen geteste synthetische e-mailwaarde of bijbehorende hash en geen `em`-parameter gevonden in de afgevangen verzoeken uit de proef. De openbare container bevat nog automatische herkenning en een `user_data`-koppeling. Dit ene onderzochte pad bewijst geen volledige afwezigheid van verwerking in alle tagpaden. |
| Dubbele GA4-aanvraag | Met één snelle respons werd één GA4-bibliotheekaanvraag gemeten. Bij vertraagde GA4-responses, en incidenteel ook bij normale reactiesnelheid, vroeg de Google-runtime een tweede bibliotheek voor hetzelfde meet-ID aan. In de gemeten formuliertest was één GA4-leadrequest zichtbaar. De test op afwezigheid van een dubbele bibliotheekaanvraag is **niet geslaagd**. |
| Tag Assistant en bestemmingsontvangst | Niet uitgevoerd. De normale preview blokkeert tagging. Er is geen afzonderlijke geautoriseerde testbestemming met veilige meetdoelen voor deze branch. De browsertest ziet opgebouwde requests en verifieert geen ontvangen, toegerekende of voor biedingen gebruikte conversies. [Google over controle met Tag Assistant](https://developers.google.com/tag-platform/security/guides/consent-debugging) |
| GitHub en productie na push | Analyse, URL-correctie en eindrapport [`0fa1955`](https://github.com/ALKAVisuals/alkabouwadvies/commit/0fa1955c4c6cbfdfc88d6e7552e57bd5472ade2a) staan op GitHub. De projectbranch had nul GitHub-deployments. GitHub Pages gebruikte `main:/`, `main` stond op `5d7ef56` en Netlify publiceerde nog deploy `6aec9c6ca3f06a0ab4f681a2`. |

### Beoordeling van de laadvarianten

GTM pas na het afronden van de rechtstreekse GA4-aanvraag starten, ook met de door Google gedocumenteerde GTM-startmelding, bracht de gemeten bibliotheekaanvragen terug naar één. De geïsoleerde proef liet dan bepaalde gelabelde native Ads-verzoeken niet meer zien. Die aanpak is niet toegepast.

In een tweede prototype startte na conversietoestemming alleen GTM rechtstreeks. De runtime haalde daarna GA4 eenmaal op. In de vertraagde proef waren timer, telefoon, e-mail, native offerte en GA4-lead aanwezig. Deze variant laat het laden van GA4 afhangen van de opstart van GTM. Failover bij een geblokkeerd of onvolledig geladen GTM-script en een snelle overstap vanuit Alleen analyse zijn nog niet voldoende aangetoond. De bestaande loaders blijven daarom op de projectbranch. Leg het eigenaarschap van één GA4-initialisatiepad in een afzonderlijke testwerkruimte vast vóór een wijziging. [Google over Google-tagconfiguratie en laadwedstrijden](https://developers.google.com/tag-platform/gtagjs/configure)

### Betekenis voor de bestaande Ads-acties

- De timer meet bewust betrokkenheid. De telefoon- en e-mailklikken meten contactintentie. Die gebeurtenissen zijn afzonderlijke acties naast contact- of offerteaanvragen. In het geval van één aanvraag zijn de native offerteactie en de GA4-import wel twee paden voor dezelfde handeling. De afgevangen verzoeken tonen beide technische routes. Google Ads kan beide verwerken, maar daadwerkelijke dubbeltelling van één aanvraag is niet bewezen. De eerdere alleen-lezen controle bevestigde dat beide acties primair zijn. Geen actie of instelling is gewijzigd.
- De code geeft met Alleen analyse geen klik-ID door in de ingestelde pagina-URL. Bij toestemming voor conversiemeting blijven de drie gevalideerde klik-ID’s beschikbaar. `ad_user_data: 'denied'` kan volgens Google de export van conversies op basis van klik-ID’s naar Ads beperken. `ad_personalization: 'denied'` schakelt gebruik voor advertentiepersonalisatie uit. De proeven bevestigen de ingestelde waarden. Ze meten geen effect op live conversievolumes. [Google Ads Consent Mode-referentie](https://support.google.com/google-ads/answer/13802165?hl=en)

### Blokkades en goedkeuringen

1. **Resterende URL-verwerking.** Breng in een geautoriseerde, niet-gepubliceerde GTM-werkruimte de bron van de onbewerkte URL in kaart en verifieer dezelfde domein-, pad- en klik-ID-beperking voor aanvullende Google-verzoeken. Controleer ook automatische gebruikersgegevens. Behoud de timer en alle overige bewust ingestelde acties.
2. **Eén GA4-initialisatiepad.** Bevestig in die werkruimte één ondersteunde initialisatie, met behoud van GA4 bij Alleen analyse, Ads-labels bij conversietoestemming en een aantoonbare terugval of herstelroute bij uitval. Laat zien dat de timer, klikken en afzonderlijke leadpaden blijven werken en verifieer de verwerking bij de bestemmingen.
3. **Beleid.** Beoordeel de [voorgestelde teksten](BELEIDSVOORSTEL.md) en keur concrete aanpassingen pas goed als de uiteindelijke gegevensverwerking daarbij aansluit. De huidige beleidspagina’s zijn ongewijzigd.

De lokaal geteste instructies en rollback staan in [README.md](README.md). De lokale homepage, contactpagina, een blogartikel en het actuele consentscript gaven HTTP 200. De inverse codepatch is met `git apply --reverse --check` gecontroleerd. De werkende code van stappen 2 en 3 is behouden. Stap 5 wijzigt alleen het doorgeven van de gefilterde pagina-URL en de documentatie.

## Stap 6 · Resterende technische blokkades

Dit onderdeel bewaart de eerder uitgevoerde proeven. Het actuele resultaat en publicatiebesluit staan bij [stap 7](#stap-7--praktische-afronding).


### 6.1 · Isolatie en toegang

De lokale proef gebruikt een nieuw headless Chromium-profiel, een lokale build en via Playwright afgevangen reële hostnamen. DNS is in Chromium geblokkeerd, proxygebruik is uitgeschakeld, serviceworkers zijn uitgeschakeld en alle opgevraagde URL’s krijgen een lokaal bestand, een synthetisch antwoord of een blokkade. Publieke Google-scripts zijn vooraf als statische bestanden opgehaald. Er zijn geen echte formulieren of testconversies verstuurd.

De GTM-connector toont bij beide beschikbare koppelingen nul containers. Er is geen testcontainer of meetbestemming gevonden waarmee Tag Assistant en ontvangst veilig kunnen worden geverifieerd. De vereiste rechten en testmiddelen staan in [HANDOVER.md](HANDOVER.md#stap-6--hervatpunt).

### 6.2 · Eén GA4-initialisatiepad

De proeven gebruikten Chromium met lokale kopieën van de publieke GTM-, GA4- en Ads-scripts. De vertraagde variant hield een antwoord op `gtag.js` 700–800 ms tegen. Alle kandidaatwijzigingen draaiden uitsluitend in lokaal onderschepte antwoorden voor `privacy-consent.js`.

| Scenario | Waarneming |
| --- | --- |
| Huidige code, snelle en vertraagde respons | Eén GA4-bibliotheekaanvraag bij de snelle proef. Twee bij vertraagde GA4, waarvan één door de site en één vanuit de Google-runtime met een andere query. |
| GTM eerst, opgeslagen conversietoestemming, snelle of vertraagde levering | Eén GA4-bibliotheekaanvraag. GA4-paginaweergave en lead waren zichtbaar. De 60-seconden-trigger ontstond. |
| Alleen analyse naar conversiemeting | Als GTM begon terwijl de directe GA4-aanvraag nog liep, kon de tweede bibliotheekaanvraag terugkomen. Bij wachten op de lopende aanvraag telden de snelle en al geladen variant ieder één bibliotheekaanvraag en één GA4-lead. |
| Opgeslagen Alleen analyse en Weigeren | Alleen analyse gaf één GA4-loader en geen GTM-loader. De geweigerde voorkeur gaf geen van beide. |
| GTM-netwerkfout en lege HTTP 200 | Terugval op de directe loader gaf één GA4-paginaweergave en één GA4-lead bij netwerkfout. Een lege 200 vereiste in de proef ook een controle na het laadevent. De GTM-afhankelijke acties waren tijdens de nagebootste uitval niet beschikbaar. |
| Behoud van native Ads-verzoeken | De oorspronkelijke configuratie gaf in een vertraagde referentieproef de vier native labels. In de laadvarianten verschenen GA4-lead en timertrigger, maar de volledige set native labels kwam niet reproduceerbaar mee. Eén browserrequest per scenario onder deze isolatie bevestigt geen ontvangst of conversietelling. |

De seriële laadvariant loste de dubbele bibliotheekaanvraag in de gemeten scenario’s lokaal op. De branch behoudt de oorspronkelijke loaders totdat een testcontainer ook native conversies, snelle toestemmingsovergangen en gedeeltelijke GTM-initialisatie reproduceerbaar valideert. [Google over taginitialisatie](https://developers.google.com/tag-platform/gtagjs/configure)

### 6.3 · URL en gebruikersgegevens

- Na conversietoestemming kwam het aanvullende `page_view`-verzoek naar `pagead2.googlesyndication.com/ccm/collect` uit de Google-runtime in `gtm.js`. Het verzoek met `apvc=1` bevatte in `dl` de onbewerkte pagina-URL met de synthetische extra queryparameter. De gelabelde Ads-verzoeken gebruikten in dezelfde proef de gefilterde locatie met de toegestane klik-ID.
- Met opgeslagen Alleen analyse werd GTM niet geladen. De publieke GA4-tag bevat ook een Ads-bestemming. In dit scenario bouwde die Google-runtime een `/ccm/collect`-verzoek met de Ads-bestemming en een apart `gclid`-veld op. De locatie in `dl` bleef gefilterd en het GA4-paginaweergaveverzoek had geen klik-ID.
- De gedocumenteerde `ads_data_redaction` verwijderde het losse klik-ID bij Alleen analyse. Bij tijdelijk of blijvend toepassen van de parameter bleven ongefilterde URL-gegevens bij conversietoestemming zichtbaar. Bij de geteste overgangen ontbrak de klik-ID in sommige Ads-verzoeken rond de overgang, terwijl die in het daaropvolgende GA4-leadverzoek wel zichtbaar was. De variant is daarom niet toegepast. [Google over Ads-dataredactie](https://developers.google.com/tag-platform/security/guides/consent)
- De ongefilterde Google-request bleef verschijnen bij een handmatige GA4-paginaweergave, een globale `send_page_view`-instelling en een expliciete configuratie van de Ads-bestemming met gefilterde locatie. Herschrijven van het browseradres verwijderde de extra queryparameter uit de locatie in eenvoudige proeven. Die methode haalt ook de parameters weg waarop bestaande campagneattributie steunt en verwijderde bij Alleen analyse de klik-ID die na een latere opt-in nodig kan zijn. Deze varianten zijn niet toegepast.
- In de afgevangen proef met een synthetisch ingevuld e-mailadres ontbraken de invoerwaarde, de geteste SHA-256-vormen en het `em`-veld. De publieke GTM- en Google-tagconfiguraties bevatten nog automatische herkenning en de native offertetrigger heeft een `user_data`-koppeling. Dit blijft een testbevinding voor de onderzochte paden. `ad_user_data` en `ad_personalization` bleven `denied`.

Controleer in een afzonderlijke testcontainer welke instelling de automatische Ads-paginaweergave veroorzaakt, en of de rechtstreekse GA4-initialisatie zonder de gekoppelde Ads-bestemming kan werken bij Alleen analyse. Laat de testconfiguratie bij conversietoestemming alle bestaande native labels en de afzonderlijke import reproduceren. Controleer autoherkenning en `user_data` met dezelfde geweigerde consentwaarden, en alle URL-velden en klik-ID’s bij opgeslagen keuzes, overgang en intrekking. [Google over containerbestemmingen](https://support.google.com/tagmanager/answer/17326492?hl=en)

### 6.4 · Bestaande conversies en mogelijke dubbeltelling

- Een lokaal geslaagde contactaanvraag op de bijgebouwpagina en een lokaal geslaagde offerte uit de dienstenkiezer gaven elk één website-POST en één `generate_lead` met uitsluitend het juiste formuliertype. De testvoorbeelden bereikten Netlify Forms niet.
- In de vertraagde referentieproef verschenen de vier verwachte native labels voor timer, telefoon, e-mail en offerte. De website zette één `generate_lead` klaar. Bij een synthetische succesvolle meetrespons was één GA4-leadrequest zichtbaar. Geblokkeerde netwerkantwoorden leverden in andere runs ook verzoeken naar alternatieve Google-meetpaden op. Het aantal browserverzoeken bevestigt geen ontvangen of dubbel getelde conversie.
- Native offerte en GA4-import zijn bestaande afzonderlijke routes. Voor dubbeltelling binnen dezelfde conversieactie is veilige ontvangstcontrole nodig. Alle bestaande timer-, klik-, contact- en offerteacties, native conversies, GA4-imports en primaire/secundaire instellingen blijven het uitgangspunt. De proeven wijzigden geen advertentiestrategie, doelen, campagnes, budgetten of biedstrategieën.

### 6.5 · Eindcontrole

| Controle | Resultaat |
| --- | --- |
| Build en regressiesuite | `npm run build` geslaagd. `npm test` meldt 67 geslaagd, 0 mislukt en 0 overgeslagen. |
| 31 reguliere routes | Chromium vroeg met opgeslagen conversietoestemming per route de site-loaders voor GTM, GA4, Contentsquare en ChatGPT-attributie eenmaal aan. De aparte laadproef met de werkelijke Google-runtime reproduceerde de extra GA4-aanvraag. |
| 33 uitgesloten HTML-paden | De bronbestanden hebben geen GTM-markering of statische GTM-loader. De gebouwde technische bestanden `404.html` en `netlify-forms.html` zijn ook gecontroleerd. |
| Banner en preview | Drie gelijkwaardige knoppen, zwart-goud en Inter op desktop 1440 × 900, tablet 820 × 1180 en mobiel 390 × 844. Op de nagebootste previewhost bleven de drie optionele meetloaders geblokkeerd na toestemming en navigatie. |
| Contact, offerte en dienstenkiezer | Eén afgevangen POST en één website-leadevent per geteste aanvraag. De dienstenkiezer droeg de gekozen dakkapel en bouwtekening over. ChatGPT-campagnevelden werkten bij een synthetische campagne. Een daaropvolgende Google-klik kreeg voorrang. |
| Tag Assistant en ontvangst | Open wegens ontbrekende toegang tot een gescheiden testcontainer en veilige meetbestemmingen. |
| Beleidsvoorstel | Beoordeeld tegen het gedrag van `/ccm/collect`, afzonderlijke klik-ID’s en de ingestelde automatische gebruikersgegevens. De voorgestelde uitspraken over minimale URL’s, Alleen analyse en gebruikersgegevens zijn nog niet vrij te geven. [Beleidsvoorstel](BELEIDSVOORSTEL.md) |

**De volledige trackingrelease wacht op beoordeling.** De testwijzigingen zijn lokaal gebleven. Voor het actuele publicatiebesluit en de overdracht gelden de centrale projectafspraken. [Publicatiestatus](README.md#afzonderlijke-publicatie) · [Hervatpunt](HANDOVER.md#stap-6--hervatpunt)

## Stap 7 · Praktische afronding

De test gebruikte de bestaande build en lokale kopieën van de publieke GA4-, GTM- en Ads-scripts. Chromium gebruikte nagebootste hostnamen, geblokkeerde DNS, uitgeschakelde proxy en serviceworkers en afgevangen requests. Alle Google-verzoeken zijn lokaal beantwoord of geblokkeerd. Er zijn geen echte testconversies verzonden. De vergelijking gebruikte `fc25e16` en de nieuwe websitecode.

| Gerichte controle | Resultaat |
| --- | --- |
| Build en regressie | `npm run build` geslaagd. 23 checks voor consent, formulieren en ChatGPT-attributie en 3 gerichte publieke-buildchecks voor scope en banner geslaagd. |
| Alleen analyse | De referentieproef gaf een afzonderlijke `gclid` in `/ccm/collect`. Na de wijziging ontbraken de drie afzonderlijk geteste klik-ID’s `gclid`, `gbraid` en `wbraid` in de afgevangen Google-verzoeken. GA4-paginaweergave en de Contentsquare-loader bleven zichtbaar. Het aanvullende Ads-verzoek is nog opgebouwd. |
| Weigeren en intrekken | Een opgeslagen geweigerde keuze gaf geen meetloaders of meetrequests. Na intrekking tot Alleen analyse herlaadde de site met GA4 en Contentsquare en zonder de GTM-loader. Na volledig intrekken stond geen van de drie loaders op de herladen pagina. |
| Conversietoestemming en keuzeovergang | Met opgeslagen conversietoestemming en bij een snelle of al geladen overgang vanuit Alleen analyse bleef de geteste `gclid` aanwezig in één GA4-leadrequest per gecontroleerde proef. Opgeslagen conversietoestemming gaf ook gevalideerde `gbraid` en `wbraid` door in de afzonderlijke GA4-paginaweergaveproeven. De gefilterde GA4-locaties bevatten de extra synthetische queryparameter niet. |
| Timer, klikken en native Ads | In de drie proeven met conversietoestemming zijn twee `gtm.linkClick`-events, één `gtm.timer`-event en één website-`generate_lead` waargenomen. De gerichte vergelijking ving bij zowel de referentie als de gewijzigde code geen native conversielabels af. Behoud en ontvangst van alle native Ads-labels zijn in stap 7 niet bevestigd. |
| Onbewerkte locatie en GA4-laadpad | Ook met de correctie bleef de onbewerkte locatie in een Ads-gerelateerde `/ccm/collect`-paginaweergave zichtbaar. De vertraagde referentie en de kandidaat konden ieder twee GA4-bibliotheekaanvragen tonen. De correctie wijzigt de loaders niet. |
| Verklaringen | De bestaande tekstkeuze voor alleen analyse, de omschrijving van timer- en klikacties en de garantie over URL- en gebruikersgegevens sluiten nog niet aan op alle geobserveerde paden. De openbare verklaringen zijn niet aangepast. [Beleidsvoorstel](BELEIDSVOORSTEL.md) |

Het verschil in ontvangen en toegerekende Ads-conversies is niet getest. De volledige trackingrelease blijft open wegens het Ads-verzoek bij Alleen analyse, de onbewerkte URL en onbevestigde verwerking en ontvangst. [Voorgestelde instellingen en publicatiestatus](README.md#google-tag--en-gtm-configuratie)

## Stap B · Cookiebanner en Consent Mode V2

Gebruik de eerdere praktijkbevestiging van de opdrachtgever als context voor de conversies. In stap B is geen nieuw onderzoek naar dubbeltelling uitgevoerd. De browserproeven gebruikten een lokale build, afgevangen requests, bestaande openbare leveranciersscripts, geblokkeerde DNS, uitgeschakelde proxy en serviceworkers. Meetverzoeken zijn alleen lokaal afgehandeld of geblokkeerd.

| Controle | Uitkomst |
| --- | --- |
| Build en gerichte regressie | Build, 23 consent-, formulier- en attributiechecks en drie gerichte publieke-buildchecks geslaagd. |
| Banner en weigeren | Desktop 1440 × 900 en mobiel 390 × 844 gaven drie gelijk vormgegeven opties, Inter en de donkere banner. De knop Cookie-instellingen, focus en Escape werkten. Eerst weigeren startte geen meetloaders en herlaadde de pagina niet. |
| Overgang en intrekking | Alleen analyse startte GA4 en Contentsquare en liet de afzonderlijke GTM-loader uit. Bij conversietoestemming startte GTM en werd advertentieopslag toegestaan. `ad_user_data` en `ad_personalization` bleven `denied`. Volledig intrekken herlaadde de pagina zonder de drie meetloaders. |
| Referrer en advertentiegegevens | De referentieproef stuurde een synthetische queryparameter in de verwijzende URL mee. Na de wijziging stuurden de geteste GA4-verzoeken bij beide toestemmingsopties alleen het domein en pad van de verwijzer. Bij Alleen analyse bevatte ook het geteste `/ccm/collect`-verzoek de gefilterde verwijzer en geen synthetische klik-ID. Na conversietoestemming bleef de toegestane `gclid` in het GA4-verzoek aanwezig. |
| Restafwijking | Bij Alleen analyse bleef een geredigeerd Ads-verzoek zichtbaar. Bij conversietoestemming bevatte een aanvullend Ads-verzoek nog de synthetische queryparameters van zowel het eigen pagina-adres als het verwijzende adres. De websiteparameter is daardoor slechts voor de gecontroleerde meetpaden geverifieerd. |

De lokaal afgevangen paden bevestigen geen verwerking bij de bestemming. [Publicatiebesluit en websitevoorstel](README.md#actueel-besluit--stap-b)

### Eindbeoordeling stap B

Deze beoordeling gebruikt de bestaande afgevangen verzoeken, een gerichte broncontrole van de URL-parameters en de verzendwijze van de formulieren. Er is geen nieuwe browsertest, productieproef of controle van conversietellingen uitgevoerd.

- **Alleen analyse.** De vastgelegde consent-update houdt advertentieopslag, gebruik van advertentiegegevens van gebruikers en advertentiepersonalisatie op `denied`. De bestaande proef bouwde een geredigeerd Ads-verzoek op naast GA4 en Contentsquare. In het onderzochte verzoek waren de synthetische klik-ID en extra querywaarden afwezig. Dat past bij het door Google beschreven cookieloze signaal. De proeven bevestigen de waargenomen browserpaden. Ze stellen geen volledige verwerking aan de kant van Google vast.
- **Conversietoestemming.** De automatische Ads-route nam synthetische querywaarden van het pagina- en verwijzingsadres over. Google documenteert verwerking van het volledige pagina-adres bij toegestane advertentie- en analyseopslag. De test bewijst dat aanvullende URL-waarden kunnen worden doorgegeven. Zij toont geen doorgifte van werkelijke persoonsgegevens of vertrouwelijke waarden. De bekeken siteparameters werden gebruikt voor functionele keuzes en campagneherkomst. De gecontroleerde formulieren sturen contact- en offerte-invoer via POST. De inhoud van externe campagne- of verwijzings-URL’s is niet vastgesteld.
- **Besluit.** Behoud de bestaande inrichting en GA4 bij Alleen analyse. De onderzochte feiten geven geen afzonderlijke technische blokkade. Vervang een gebruikte URL bij de bron zodra is vastgesteld dat zij persoonsgegevens of vertrouwelijke waarden bevat. Publicatie blijft afhankelijk van akkoord. [Google over Consent Mode](https://developers.google.com/tag-platform/security/concepts/consent-mode#how_consent_affects_tag_behavior)

## Stap C · Definitieve controle

De browserproeven gebruikten Chromium 156 op de lokale build. DNS-resolutie was geblokkeerd en de proxy en serviceworkers waren uitgeschakeld. Alle netwerkrequests werden beantwoord met lokale bestanden en synthetische responses of afgebroken. Er zijn geen echte testconversies of klantaanvragen verstuurd.

| Controle | Resultaat |
| --- | --- |
| Productiebuild | `npm run build` geslaagd met Node.js `v24.22.3`. De melding telt 32 HTML-pagina’s. Inclusief de afzonderlijk gekopieerde Netlify-formulierdefinitie staan 33 HTML-bestanden in `_site`. |
| Volledige testsuite | `npm test` gaf 67 geslaagd, 0 mislukt en 0 overgeslagen. |
| Desktop, tablet en mobiel | Chromium op 1440 × 900, 820 × 1180, 390 × 844 en 320 × 568. Inter, donkere banner, gelijke knopvormgeving, toetsenbordfocus, Escape en weigeren zonder herladen gecontroleerd. |
| Safari/WebKit | Safari was in de Linux-omgeving niet beschikbaar. Playwright had geen geïnstalleerde WebKit-runtime. |
| Google-link | Via **Cookiebeleid** in de geopende banner naar de beleidspagina genavigeerd. De twee Google-links zijn in beide pagina’s gecontroleerd. De partnerlink heeft de gevraagde linktekst en gaf afzonderlijk HTTP 200 op de Nederlandstalige Google-pagina. |
| Consent en integraties | Alleen analyse startte GA4 en Contentsquare. Bij conversietoestemming kwam GTM erbij. `ad_user_data` en `ad_personalization` bleven `denied`. Volledig intrekken herlaadde zonder meetloaders. De previewhost hield meetloaders tegen. |
| Volledige routemap | Op alle 31 reguliere routes in Chromium heeft de website bij opgeslagen conversietoestemming GTM, GA4, Contentsquare en ChatGPT-attributie aangeboden. De 33 uitgesloten HTML-bronpaden hadden geen GTM-markering of statische GTM-loader. De gebouwde platformbestanden bleven buiten GTM. Deze controle telt website-loaders. |
| Formulieren en dienstenkiezer | Een contactformulier en een offerte via de dienstenkiezer zijn lokaal afgevangen. Dakkapel en bouwtekening kwamen in de offerte terecht. Beide flows verwerkten één lokale POST en hun bestaande website-leadevent. ChatGPT-campagnevelden en de voorrang voor een Google-klik zijn gecontroleerd. |
| Productie en rollback | GitHub `main` en de gepubliceerde Netlify-deploy verwezen naar `5d7ef56`. Er waren geen open PR’s naar `main`. De inverse wijziging in een geïsoleerde worktree gaf exact de oorspronkelijke Git-boom. De oorspronkelijke build is daar geslaagd. |

Echte sessies, conversieontvangst, attributie, GA4-imports, ChatGPT-campagnevelden in ontvangen aanvragen en Netlify Forms-aflevering worden pas na publicatie bevestigd op regulier verkeer. [Controleplan](README.md#uitrol-en-controles-na-publicatie)

## 9 december 2026 · Samenvoeging met main

Gecontroleerd op de projectbranch na samenvoeging van stap C (`4282cf5`) en productiecommit `ddfbaac`. De Chromium-proeven gebruikten lokale bestanden, afgevangen verzoeken en geblokkeerde DNS-resolutie. Meetverzoeken zijn afgebroken of lokaal afgehandeld. Beide onderzochte formulierinzendingen kregen een lokaal antwoord.

| Controle | Resultaat |
| --- | --- |
| Git en behoud van websitewijzigingen | Git nam alle 79 commits op zonder conflict. Van de 22 op `main` gewijzigde bestanden zijn 20 inhoudelijk identiek aan `main`. De wijzigingen in `scripts/build-site.mjs` en `site-header.js` zijn gecombineerd. Het verschil met `main` in beide bestanden bestaat uit de trackingwijzigingen van stap C. |
| Productiebuild en volledige suite | `npm run build` geslaagd met Node.js v24.22.3. 34 pagina’s in de buildmelding, 35 HTML-bestanden inclusief de afzonderlijk gekopieerde Netlify-formulierdefinitie. `npm test`: 96 geslaagd, 0 mislukt, 0 overgeslagen. |
| Routes en consent | 33 aanwezige sitemaproutes. De website bood op alle 33 routes bij opgeslagen conversietoestemming GTM, GA4, Contentsquare en ChatGPT-attributie aan. De 33 overige HTML-bronpaden hadden geen GTM-markering of statische GTM-loader. De previewhost hield de meetloaders tegen. Banner en gelijkwaardige keuzes zijn op desktop, tablet en mobiel gecontroleerd. |
| Nieuwe websiteonderdelen | Op de drie tekenpagina’s werkten op desktop en mobiel de lokaal geleverde reviewbediening, offerteknoppen naar `#aanvraag`, bestaande formulieren en cookievoorkeuren. Bij Alleen analyse waren de GA4- en Contentsquare-loaders aanwezig en de afzonderlijke GTM-loader afwezig. |
| Formulieren en dienstenkiezer | De contact- en offerteflow gaven elk één afgevangen POST met het bijbehorende website-leadevent. De dienstenkiezer gaf project en dienst door aan het offerteformulier. De ChatGPT-campagnelabels en Google-voorrang zijn gecontroleerd. |
| Productiebaseline en rollback | Netlify-deploy `6b182a87109b28deb1d15e85` publiceert `ddfbaac`. De inverse van het gecombineerde pakket herstelde exact die Git-boom. De baseline-build bevatte ook beide nieuwe tekenpagina’s, het reviewbestand en de Netlify-formulierdefinitie. |

De ontvangst, toerekening en verwerking van echte productiemetingen blijven controles na livegang op regulier verkeer. Het project wacht op definitieve toestemming. [Controleplan](README.md#uitrol-en-controles-na-publicatie)

## Stap E en F · Productiecontroles

De productiebuild heeft de goedgekeurde bestandsboom van `2c81511` als `5550ac0282d2d7f661ede477d0f8e4893afc17e1` gepubliceerd. Netlify-deploy `6b19549abbdc479f000876bd` is `ready` en live sinds 9 december 2026 om 14.16 CET. De browserproeven speelden de live opgehaalde HTML, scripts en stijlen af op het productiehostadres in geïsoleerd Chromium. DNS-resolutie was daar geblokkeerd en netwerkrequests zijn lokaal beantwoord of afgebroken. Er zijn geen echte testconversies of aanvragen verzonden.

| Controle | Resultaat |
| --- | --- |
| Uitgeleverde routes | Alle 33 reguliere sitemaproutes gaven HTTP 200 en precies één consentmarkering voor `GTM-P467L5JC`. De 33 uitgesloten paden gaven 18 verwachte redirects, 13 keer HTTP 404 en twee platformbestanden zonder GTM-markering. |
| Build tegenover uitgeleverde versie | 56 publieke HTML- en assetbestanden opgehaald. De 21 opgehaalde assetbestanden waren identiek aan de lokale build. Netlify herschreef onder meer URL’s naar varianten zonder `.html` en verwerkte de formulierdefinities. De scripttags en inline scriptinhoud van alle 35 HTML-bestanden kwamen overeen met de build. |
| Banner en voorkeuren | Chromium op 1440 × 900, 820 × 1180, 390 × 844 en 320 × 568. Inter, donkere banner, visueel gelijkwaardige keuzes, toetsenbordfocus, weigeren zonder herladen en de knop Cookie-instellingen zijn gecontroleerd. De overgang naar Alleen analyse, conversietoestemming en volledige intrekking volgde de verwachte loadergates. |
| Google en Contentsquare | Bij Weigeren waren er geen optionele meetrequests. Alleen analyse bood GA4 en Contentsquare aan en hield de afzonderlijke GTM-loader tegen. Een beperkt geredigeerd Ads-signaal bleef zichtbaar. Bij conversietoestemming kwam GTM erbij. De afgevangen Google-verzoeken toonden `G-3LX2KFD76S` en `AW-18344101020`. `ad_user_data` en `ad_personalization` bleven `denied`. |
| Beleid en tekenpagina’s | Beide beleidspagina’s en de drie tekenpagina’s gaven ook zonder `.html` HTTP 200. De route van banner naar Cookiebeleid en beide Google-links werkte. Reviews, navigatie, cookievoorkeuren en lokale offerteknoppen zijn op desktop en mobiel gecontroleerd. |
| Formulieren, dienstenkiezer en ChatGPT-attributie | Netlify toont `contactaanvraag` en `offerteaanvraag` als bestaande formulieren. Lokaal afgevangen POST’s bevestigden de geteste contact- en offerteflow, invulling vanuit de dienstenkiezer en de website-leadevents. De ChatGPT-formuliervelden werkten in de synthetische campagneproef. Een Google-klik hield die velden tegen. |

Op regulier verkeer blijven daadwerkelijke GA4- en Contentsquare-ontvangst, Ads-toerekening van timer-, klik- en aanvraagconversies, GA4-imports, ChatGPT-campagnelabels in echte aanvragen en Netlify Forms-aflevering te bevestigen. De extra GA4-bibliotheekaanvraag blijft het eerder vastgelegde optimalisatiepunt. [Productie-uitrol en terugdraaipunt](README.md#stap-e-en-f--productie-uitrol)
