# Overdracht

- Laatste update **9 december 2026, 14.19 CET** (Europe/Amsterdam).
- Actieve branch `feature/google-tracking-update`.
- Actieve productie — `5550ac0282d2d7f661ede477d0f8e4893afc17e1`, Netlify-deploy `6b19549abbdc479f000876bd`. Terugdraaipunt — `ddfbaac713426e33c419f1aa2329565f523ea38d`, voormalige deploy `6b182a87109b28deb1d15e85`.
- Laatste afgeronde stap — stap E en F, productie-uitrol en technische live controle.
- Huidige status — goedgekeurde trackingrelease live. Ontvangst en toerekening van metingen en formulieraflevering volgen op regulier verkeer.

## Laatst uitgevoerd

Voor stap 2 zijn alle vijf documenten gelezen en is de schone projectbranch gesynchroniseerd met GitHub op `a14ad49`.

De checkout kwam schoon vanaf de actuele `main`. Branch opgezet, 64 HTML-bronbestanden geclassificeerd, tracking en consentcode gelezen, Google-documentatie geverifieerd en productiebronnen vastgesteld. Gewijzigde bestanden staan in [CHANGELOG.md](CHANGELOG.md). De lokale build en alle 66 bestaande tests slaagden. GitHub toont de voorbereidingscommit en alle vijf documenten. De referentie van `main` en de gepubliceerde Netlify-deploy kwamen na de push overeen met de uitgangswaarden. Zie [TEST_RESULTS.md](TEST_RESULTS.md).

## Stap 2 · Uitvoering

De openbare GTM-container is statisch gelezen zonder JavaScript uit te voeren. Deze bevat Ads-conversietriggers voor telefoon, e-mail, een timer en een voorwaardelijk lead-event, en instellingen voor automatische verwerking van aangeleverde gebruikersgegevens. Verifieer vóór livegang aan de hand van de cookieverklaring, feitelijke netwerkrequests en Google Ads-instellingen welke gegevens en conversies meetellen. De live instellingen bleven buiten stap 2. Het nieuwe scopekenmerk, de laadvolgorde, alle 31 pagina’s en de uitsluitingen zijn lokaal gecontroleerd. De build en alle 67 tests zijn geslaagd. Het testverslag beschrijft ook de afzonderlijke test van de gedownloade container in Chromium met netwerkblokkering. GitHub toont implementatiecommit [`6181a99`](https://github.com/ALKAVisuals/alkabouwadvies/commit/6181a99ece675b359b9e7345e1f2a44465357660) met alle tien gewijzigde bestanden. Na de push bleven `main` en de gepubliceerde Netlify-versie op de uitgangswaarden.

## Stap 3 · Uitvoering

De banner behoudt de bestaande zwart-gouden vormgeving en gebruikt Inter. De drie keuzes zijn gelijkwaardig en de heropende banner toont de opgeslagen keuze. Intrekking werkt ook in geopende tabbladen met een ruimere toestemming. `ad_user_data` en `ad_personalization` staan altijd op `denied`. De lokale build en 67 tests slaagden. Geïsoleerde Chromium-tests tonen de toestemmingsmatrix, bediening, intrekking in twee tabbladen en het bestaande timerevent zonder aanvraag. Vier screenshots staan in [TEST_RESULTS.md](TEST_RESULTS.md). GitHub toont implementatiecommit [`79e7a11`](https://github.com/ALKAVisuals/alkabouwadvies/commit/79e7a1100db4d0ab060048457dec2af104e15ae2) met alle vijftien bestanden. De gepubliceerde Netlify-deploy en `main` bleven op de uitgangswaarden. Vóór productie vragen de timer en klikconversies, overlap met de GA4-import, URL-parameters en gebruikersgegevens nog verificatie op bestemmingsniveau.

## Stap 4 · Eindtests

De lokale build en 67 tests slaagden. Geïsoleerde browsertests dekten de 31 actieve pagina’s, de 33 uitgesloten HTML-paden, toestemmingsopties, preview, de dienstenkiezer en 29 contact- en offerteformulieren. Een trage GA4-response kan een tweede aanvraag voor dezelfde GA4-bibliotheek opleveren. Geteste volgordewijzigingen veranderden ook bestemmingsevents en zijn teruggenomen.

De bestaande Timer, de native leadactie en de GA4-leadimport staan in Ads alle drie primair. De 60-secondenactie is in een geïsoleerde browser op de contactpagina gekoppeld aan een afgevangen Ads-verzoek. Ook zijn afwijkende URL-parameters in een afgevangen Ads-request aangetoond. [TEST_RESULTS.md](TEST_RESULTS.md) bevat het onderscheid tussen geobserveerde requests, historische Ads-conversies en openstaande beslissingen vóór productie. [README.md](README.md) bevat de lokale beoordelingsinstructies. GitHub toont [`591bc0e`](https://github.com/ALKAVisuals/alkabouwadvies/commit/591bc0e5d66f2586e809ea4b07128a0d1b0e0d53) met alle vijf documenten. De gepubliceerde Netlify-deploy en `main` bleven op de uitgangswaarden.

## Stap 5 · Laatste correctie en eindbeoordeling

Analyse [`d903216`](https://github.com/ALKAVisuals/alkabouwadvies/commit/d90321666a41cfb0f657b00ca669ab2ad33e7ad4) en de gerichte URL-codewijziging [`8a3e58a`](https://github.com/ALKAVisuals/alkabouwadvies/commit/8a3e58aca6cc17ef156b5e2b04e2e31b84ce360a) staan op de projectbranch. `privacy-consent.js` geeft een gefilterde locatie door via de officiële Google-tagparameter, met geldige klik-ID’s alleen na advertentietoestemming. Gelabelde Ads-verzoeken en GA4 gebruikten die gefilterde URL in de test. Een extra Google-verzoek bevatte nog de onbewerkte URL. De proef met één GTM-loader gaf één GA4-bibliotheekaanvraag en behoud van de onderzochte meetrequests, maar verplaatst de verantwoordelijkheid voor het laden van GA4 naar GTM. De overgang van Alleen analyse naar conversiemeting en terugval bij mislukte of onvolledige GTM-initialisatie zijn onvoldoende bevestigd. Daarom blijven de bestaande loaders in de branch.

De timer, telefoon- en e-mailklikken, native offerteactie en GA4-lead zijn als afgevangen verzoeken geverifieerd. De huidige consentwaarden en primaire/secundaire inrichting zijn intact. Ontvangst van testconversies is niet vastgesteld. De 67 tests en de functionele browserregressie zijn geslaagd. Er staan concrete vervolgstappen en een [beleidstekstvoorstel](BELEIDSVOORSTEL.md) klaar. Zie [README.md](README.md) voor de lokale beoordelingsroute en rollback.

## Beslissingen en openstaande controles

- De actieve scope bestaat uit 31 sitemaproutes, inclusief acht blogartikelen. De 11 stedenpagina’s, 18 vervallen bronpagina’s, twee demo’s en twee technische bestanden zijn uitgesloten.
- De losse homesnippet is vervangen door één consentgestuurde loader. `scripts/build-site.mjs` geeft het container-ID door aan de bestaande consentscript-tag van de sitemaproutes. `privacy-consent.js` houdt GTM op previewhosts en bij ontbrekende advertentietoestemming tegen. Bij intrekking naar Alleen analyse herlaadt de pagina als GTM al geladen was.
- Behoud GA4, Contentsquare, ChatGPT-attributie en de bestaande privacykeuzes. Houd `ad_personalization` op `denied`.
- De directe documentatiepush gebruikte `[skip netlify]`. GitHub Pages gebruikt `main` en het Netlify-productie-ID vóór en na die push is `6aec9c6ca3f06a0ab4f681a2`. De connector toont geen volledige Netlify-branchinstellingen en GitHub blokkeerde inzage in webhooks.
- Commits — baseline `5d7ef561ade1ecd491758fcb8791cd12bfe334b8`, voorbereidingscommit [`e120774`](https://github.com/ALKAVisuals/alkabouwadvies/commit/e12077401d9c6ed29f37e19066fe9ac4d8e64b78) en verificatiecommit `docs: record GitHub and deployment verification [skip netlify]`.

## Overdracht na stap 5

De einddocumentatie van stap 5 staat in commit [`0fa1955`](https://github.com/ALKAVisuals/alkabouwadvies/commit/0fa1955c4c6cbfdfc88d6e7552e57bd5472ade2a). De websitecode van die stap blijft het vertrekpunt. De lokale proeven uit stap 6 staan in [TEST_RESULTS.md](TEST_RESULTS.md#stap-6--resterende-technische-blokkades).

## Stap 6 · Afbakening

De bevindingen en eerdere publicatieafweging zijn vastgelegd in documentatiecommit [`fc25e16`](https://github.com/ALKAVisuals/alkabouwadvies/commit/fc25e1689c722bb07bd7f47ba1ee0aee35b9abbb). De eigenaar heeft daarna stap 7 vrijgegeven binnen de bestaande Google-inrichting. De eerdere route via Google-contact en aparte testmiddelen is afgesloten.

## Stap 7 · Historische overdracht

- De website heeft een beperkte correctie in `privacy-consent.js`. Bij Alleen analyse of intrekking staan de gefilterde locatie en `ads_data_redaction: true` vóór de consent-update in de wachtrij. De code herstelt toegestane klik-ID’s pas na het vernieuwde advertentieconsent. `ad_user_data` en `ad_personalization` blijven op `denied`.
- De enige wijzigingen in de websitecode raken de Google-parameters en de tests daarvoor. Tagdekking, de huidige aanbieders, triggers, conversieacties en banneropmaak zijn behouden. Het dubbele GA4-laadpad blijft een optimalisatiepunt, zonder bevestigde dubbele conversies.
- Het Ads-verzoek bij Alleen analyse en de ruwe URL bij conversietoestemming blijven open. Ontvangst van native conversies en verwerking van aangeleverde gebruikersgegevens zijn in stap 7 niet bevestigd. [Gerichte resultaten](TEST_RESULTS.md#stap-7--praktische-afronding)
- Wacht op afzonderlijke toestemming om de gedeelde tagbestemming en de automatische verwerking in de bestaande Google-configuratie aan te passen. De exacte voorgestelde instellingen en gevolgen staan in [README.md](README.md#google-tag--en-gtm-configuratie). Eventuele publicatie en nieuwe beleidstekst vragen daarna afzonderlijk akkoord.

## Historisch draaiboek scheiding GA4 en Ads · Afgesloten met stap B

- De openbare directe GA4-tag bevat `G-3LX2KFD76S` én `AW-18344101020`. De openbare container `GTM-P467L5JC` toont dezelfde Ads-bestemming rechtstreeks en de vier bestaande native labels. De live homepage laadt GTM nog direct. De geraadpleegde contact- en blogpagina’s laten de directe GA4-route zien en hebben geen statische GTM-loader. De gecontroleerde productiedeploy was `6aec9c6ca3f06a0ab4f681a2`.
- De beoogde beheerwijziging is alleen verplaatsing van Ads naar een geverifieerde, reeds bestaande Google Ads-tag. De doeltag in de beheerkeuzelijst is nog onbevestigd. De connector toont geen gekoppelde container en er zijn geen accountscreenshots beschikbaar. Leg vóór opslaan de bestemmingen, de live container-/actie-instellingen en de exacte oorspronkelijke tag-ID vast.
- **Een Google-tagwijziging kan de bestaande live meting raken zonder site-deploy.** Waar nu alleen de directe GA4-tag laadt, kan aanvullende Ads-meting vervallen. Behoud alle bestaande acties, labels, imports en instellingen. Wijzigingen aan `user_data` of advertentiestrategie vallen buiten de bestemmingsscheiding.
- Wacht op goedkeuring. Gebruik daarna het [draaiboek voor de tagbestemmingen](README.md#draaiboek-voor-de-tagbestemmingen) om eerst de bestaande doeltag en productie-impact te bevestigen. Het terugdraaipunt is de oorspronkelijke Google-tag. Voeg dezelfde Ads-bestemming daar opnieuw toe als een goedgekeurde wijziging moet worden teruggezet.

## Stap B · Hervatpunt

- De opdrachtgever bevestigt dat de oorspronkelijke Google-tag is omgezet naar de GTM-container. Google Ads en Google Analytics zijn gekoppelde bestemmingen. Dubbele configuratieopdrachten worden in beide omgevingen genegeerd en de containerkwaliteit is Goed. Alle bestaande conversietags zijn aanwezig. Bij langdurige praktijkcontrole heeft de opdrachtgever geen dubbeltellingen gezien. De gekoppelde inrichting en alle conversies blijven behouden. De tweede bibliotheekaanvraag staat alleen als optimalisatiepunt genoteerd.
- De banner en sitecode zijn gericht afgerond. De meegegeven verwijzende URL is gefilterd en bij eerste weigering blijft de bezoeker op dezelfde pagina. De drie opties, huisstijl en integraties zijn behouden. [Gerichte eindtests](TEST_RESULTS.md#stap-b--cookiebanner-en-consent-mode-v2)
- De opdrachtgever heeft het voorstel om GA4 alleen bij conversietoestemming te laden afgewezen. Behoud GA4, Contentsquare en de gekoppelde inrichting. Het geredigeerde cookieloze Ads-signaal bij Alleen analyse past bij Consent Mode. De test bevestigt de ingestelde keuze en de redactie voor de onderzochte verzoeken.
- De aanvullende Ads-route kan bij conversietoestemming onbewerkte URL’s meesturen. Dit is met synthetische waarden aangetoond. De beoordeelde flows gaven geen aanwijzing dat echte persoonsgegevens of vertrouwelijke waarden via URL’s naar Ads gaan. Corrigeer een gebruikte link bij de bron als die dergelijke gegevens bevat.
- De [definitieve beleidsteksten](BELEIDSVOORSTEL.md) staan op de projectbranch voor akkoord. De eerder genoemde blokkade wegens een cookieloos signaal is opgeheven. Wacht op goedkeuring voor publicatie. [Eindbeoordeling](README.md#actueel-besluit--stap-b)

## Stap C · Oorspronkelijke eindcontrole

- Beide beleidspagina’s bevatten de [officiële Google-verwijzing](https://policies.google.com/technologies/partner-sites?hl=nl). De route via **Cookiebeleid** in de bestaande banner werkt. De bestaande algemene Google-privacyverwijzing is beschikbaar op beide pagina’s. [Definitieve teksten](BELEIDSVOORSTEL.md)
- Build, 67 tests en afgevangen Chromium-proeven op desktop, tablet en mobiel zijn geslaagd. Safari/WebKit was niet beschikbaar. De productievalidatie van daadwerkelijk ontvangen en toegerekende metingen en formulieraflevering staat na livegang in het [controleplan](README.md#uitrol-en-controles-na-publicatie). [Eindtests](TEST_RESULTS.md#stap-c--definitieve-controle)
- GitHub `main` staat op `5d7ef56`. Netlify publiceert nog deploy `6aec9c6ca3f06a0ab4f681a2` van dezelfde commit. De afzonderlijke lokale terugdraaiproef herstelde die Git-boom en websitebuild. [Publicatiepakket](README.md#stap-c--publicatiepakket) · [Terugdraaien](README.md#terugdraaien)
- Wacht op definitieve toestemming vóór merge en productie-uitrol. Bevestig daarna opnieuw beide SHAs en de actieve Netlify-versie. De bestaande Google-instellingen en conversieacties vallen buiten de productiehandeling.

## 9 december 2026 · Gereed na samenvoeging met main

- Stap C op `4282cf5` is samengevoegd met de 79 nieuwere commits tot en met `ddfbaac`. De twee overlappende bestanden voegden zonder conflict samen. De build publiceert `drawing-reviews.js` en injecteert de cookievoorkeuren volgens de sitemap. De header behoudt teken- en vergunningmenu’s, lokale offerteknoppen en mobiele navigatie naast het consent-event.
- De sitemap telt nu 33 reguliere routes, inclusief de nieuwe tekenpagina’s voor dakkapel en aanbouw/uitbouw. De 33 overige HTML-bronpaden blijven uitgesloten. De banner, Consent Mode V2, trackingcode en beleidsteksten van stap C zijn inhoudelijk behouden.
- Productiebuild en 96 tests zijn geslaagd. In Chromium zijn de 33 routes en de nieuwe tekenpagina’s gericht gecontroleerd. De brontree na de terugdraaiproef kwam exact overeen met `ddfbaac`; ook die website bouwde. [Eindtests](TEST_RESULTS.md#9-december-2026--samenvoeging-met-main)
- Wacht op definitieve toestemming. Controleer vóór de latere merge opnieuw de actuele productiecommit en Netlify-deploy. Netlify publiceerde tijdens de controle nog `6b182a87109b28deb1d15e85` van `ddfbaac`. [Uitrol](README.md#uitrol-en-controles-na-publicatie) · [Rollback](README.md#terugdraaien)

## Stap E en F · Live

- De eigenaar heeft de banner, beleidsteksten en productie-uitrol expliciet goedgekeurd. De productiecommit `5550ac0` bevat exact dezelfde bestandsboom als goedgekeurde projectcommit `2c81511`. Netlify publiceerde deploy `6b19549abbdc479f000876bd` op 9 december 2026 om 14.16 CET.
- De 33 uitgeleverde sitemaproutes, de 33 uitsluitingen en de gerichte browserproeven zijn geslaagd. Netlify toont de bestaande definities voor contact- en offerteaanvragen. Aanvragen en meetverzoeken in de browserproeven waren afgevangen. [Productiecontroles](TEST_RESULTS.md#stap-e-en-f--productiecontroles)
- Volg op organisch verkeer de ontvangst en toerekening van Analytics, Contentsquare, Ads-conversies en GA4-imports. Controleer bij natuurlijke aanvragen Netlify-aflevering en ChatGPT-campagnelabels waar van toepassing. [Controleplan](README.md#stap-e-en-f--productie-uitrol)
- Bij een kritieke fout in deze release wordt de squashcommit gerevert. Het terugdraaipunt `ddfbaac` bevat de nieuwere websiteverbeteringen. [Terugdraaien](README.md#terugdraaien)
