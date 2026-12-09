# Voortgang

| Status | Betekenis |
| --- | --- |
| `NOT_STARTED` | Nog niet begonnen |
| `IN_PROGRESS` | Uitvoering loopt |
| `COMPLETED` | Uitgevoerd en waar van toepassing gecontroleerd |
| `BLOCKED` | Een afhankelijkheid verhindert afronding |
| `AWAITING_APPROVAL` | Expliciete toestemming nodig |

## Stap 1 · Voorbereiding en projectbranch

**Status `COMPLETED`**

| Deelwerkzaamheid | Status | Resultaat |
| --- | --- | --- |
| Repository en Git-status controleren | `COMPLETED` | De publieke repository is toegankelijk. De nieuwe checkout was schoon. |
| Actuele `main` en referentiecommit controleren | `COMPLETED` | `main` en de gepubliceerde Netlify-versie wezen bij aanvang naar `5d7ef561ade1ecd491758fcb8791cd12bfe334b8`. |
| Projectbranch controleren en aanmaken | `COMPLETED` | De branch ontbrak op GitHub. Vanaf de geverifieerde referentiecommit aangemaakt en met de documentatie naar GitHub gepusht. |
| Bestaande documentatie en trackinglocaties onderzoeken | `COMPLETED` | Bestaande projectdocumentatie, consentcode, build en Google-bronnen doorgelopen. Zie [README.md](README.md). |
| HTML-bestanden en productiebereik inventariseren | `COMPLETED` | 64 bronbestanden, waarvan 31 actief en regulier. Alle categorieën en afwijkingen van de aangeleverde telling staan in [README.md](README.md). |
| Deployment controleren | `COMPLETED` | GitHub Pages gebruikt `main`. Netlify toont een productieversie van `main`. Voor een push van uitsluitend documentatie is `[skip netlify]` gekozen om de directe Netlify-deploy over te slaan. |
| Centrale documentatie en nulmeting vastleggen | `COMPLETED` | Vijf documenten, lokale build en 66 geslaagde bestaande tests. |
| Commit pushen en GitHub en productie opnieuw controleren | `COMPLETED` | GitHub toont [`e120774`](https://github.com/ALKAVisuals/alkabouwadvies/commit/e12077401d9c6ed29f37e19066fe9ac4d8e64b78) en alle vijf bestanden. De `main`-SHA en het gepubliceerde Netlify-deploy-ID komen overeen met de uitgangswaarden. |

## Stap 2 · Google Ads-tag toepassen

**Status `COMPLETED`**

| Deelwerkzaamheid | Status | Resultaat |
| --- | --- | --- |
| Projectdocumentatie lezen en branch synchroniseren | `COMPLETED` | De schone checkout is gelijk aan GitHub-commit `a14ad49`. Het vastgelegde bereik is 31 sitemaproutes. |
| Installatie en toestemmingsvolgorde analyseren | `COMPLETED` | De homepage kan GTM vóór de uitgestelde consentcode laden. Google omschrijft blokkering vóór opt-in bij basisconsent. De openbare container bevat een Ads-bestemming, bestaande conversietriggers en instellingen voor gebruikersgegevens. |
| Container integreren en bestaande meetpaden behouden | `COMPLETED` | De sitemapbuild geeft het container-ID door via de bestaande consentscript-tag. GTM start eenmaal na advertentietoestemming, de consent-update en Google-initialisatie op de productiehosts. |
| Volledige scope en geïsoleerde browser testen | `COMPLETED` | Build en 67 tests geslaagd. Alle 31 sitemaproutes, 33 uitgesloten bronbestanden, productiehosts, preview-isolatie en consentovergangen zijn gecontroleerd. |
| Commit pushen en GitHub en productie controleren | `COMPLETED` | GitHub toont [`6181a99`](https://github.com/ALKAVisuals/alkabouwadvies/commit/6181a99ece675b359b9e7345e1f2a44465357660) met de verwachte inhoud van alle tien gewijzigde bestanden. `main` en de gepubliceerde Netlify-deploy komen overeen met de uitgangswaarden. |

## Stap 3 · Cookiebanner en Google Consent Mode V2

**Status `COMPLETED`**

| Deelwerkzaamheid | Status | Resultaat |
| --- | --- | --- |
| Projectdocumentatie lezen en branch synchroniseren | `COMPLETED` | De schone checkout is gelijk aan GitHub-commit `04ca6b5`. |
| Bestaande banner, consent en beleid toetsen | `COMPLETED` | De nulmeting gaf 436 px bannerhoogte op tablet. Cookie- en privacybeleid beperken meting tot de beschreven paginagegevens en geslaagde aanvragen. Afwijkende Ads-tagpaden zijn vastgelegd voor controle vóór productie. |
| Gerichte wijzigingen doorvoeren | `COMPLETED` | Bestaand zwart-goud, Inter en drie gelijkwaardige knoppen. Heropenen toont de huidige keuze. `ad_user_data` en `ad_personalization` zijn altijd `denied`. |
| Geïsoleerde tests en screenshots | `COMPLETED` | Bouw, 67 tests, geïsoleerde browsercontroles en vier screenshots geslaagd. Intrekking is ook tussen twee tabbladen getest. |
| Commit pushen en GitHub en productie controleren | `COMPLETED` | GitHub toont [`79e7a11`](https://github.com/ALKAVisuals/alkabouwadvies/commit/79e7a1100db4d0ab060048457dec2af104e15ae2) met de verwachte inhoud van alle vijftien bestanden, inclusief vier screenshots. `main` en de gepubliceerde Netlify-deploy komen overeen met de uitgangswaarden. |

## Stap 4 · Testen en controleren

**Status `COMPLETED`**

| Deelwerkzaamheid | Status | Resultaat |
| --- | --- | --- |
| Projectdocumentatie lezen en branch synchroniseren | `COMPLETED` | De schone checkout is gelijk aan GitHub-commit `611361a`. Stappen 1–3 dienen als uitgangspunt. |
| Build, tagdekking, consent, integraties en preview | `COMPLETED` | Build en 67 tests geslaagd. Browsercontrole van 31 actieve en 33 uitgesloten HTML-paden, toestemmingsopties, afzonderlijke meetloaders, beide productiehosts en preview geslaagd. |
| Formulieren, dienstenkiezer en responsiviteit | `COMPLETED` | 23 gedeelde contactformulieren en zes afwijkende formulieren met onderschepte requests geslaagd. Dienstenkiezer, formulierfouten, opnieuw verzenden, campagneherkomst en drie hoofdschermformaten gecontroleerd. |
| Gerichte verificatie van de vijf open aandachtspunten | `COMPLETED` | Ads-acties en accountdoelen alleen-lezen gecontroleerd. De timer, beide leadpaden, de URL-afwijking en de grenzen van de meting zijn gedocumenteerd. Bestemmingsverificatie voor livegang blijft open. |
| Aantoonbare fout in de taglaadvolgorde beoordelen | `COMPLETED` | De tweede GA4-aanvraag is reproduceerbaar met de echte Google-scripts. Geteste wijzigingen aan de volgorde veranderden ook de bestemmingsevents en zijn teruggenomen. De branch behoudt de oorspronkelijke tracking. |
| Lokale beoordelingsinstructies | `COMPLETED` | `npm run build` en de lokale statische server zijn uitgevoerd. Homepage, contactpagina, blog en consentscript gaven HTTP 200. Zie [README.md](README.md). |
| Commit pushen en GitHub en productie controleren | `COMPLETED` | GitHub toont [`591bc0e`](https://github.com/ALKAVisuals/alkabouwadvies/commit/591bc0e5d66f2586e809ea4b07128a0d1b0e0d53) met de verwachte inhoud van de vijf documenten. `main` en de gepubliceerde Netlify-deploy komen overeen met de uitgangswaarden. |

## Stap 5 · Laatste correcties en beoordeling

**Status `COMPLETED` · NOG NIET GEREED VOOR LIVEGANG**

| Deelwerkzaamheid | Status | Resultaat |
| --- | --- | --- |
| Opdracht lezen, documentatie controleren en branch synchroniseren | `COMPLETED` | Werkbasis `2adac9b`. De timer, telefoon- en e-mailklikken, native Ads-acties, bestaande GA4-imports en primaire/secundaire instellingen zijn bewust gekozen en blijven behouden. |
| GA4-laadvolgorde en meetpaden onderzoeken | `COMPLETED` | Een prototype met GTM als eerste loader gaf één GA4-aanvraag en behield de onderzochte meetrequests. Het verlegt de verantwoordelijkheid voor het starten van GA4 naar GTM. Overgangen en terugval bij scriptuitval zijn onvoldoende bevestigd. De bestaande laadvolgorde is gehandhaafd. |
| URL-gegevens, gebruikersgegevens en verklaringsteksten | `COMPLETED` | `privacy-consent.js` geeft een gefilterde pagina-URL via de officiële Google-tagparameter door. Klik-ID’s worden alleen bij advertentietoestemming opgenomen in deze URL en bij intrekking gewist uit de parameter. Een aanvullend Google-verzoek blijft de onbewerkte URL gebruiken. Het [beleidstekstvoorstel](BELEIDSVOORSTEL.md) staat los van deze codewijziging. |
| Definitieve regressietests en beoordeling | `COMPLETED` | Build, 67 tests, scope, consent, integraties, 29 formulieren en responsiviteit geslaagd. De extra GA4-aanvraag en ongefilterde URL in het aanvullende Google-verzoek blijven blokkades. Eindbeoordeling NOG NIET GEREED VOOR LIVEGANG. |
| Commit, push en GitHub-verificatie | `COMPLETED` | Analyse, URL-correctie en eindrapport [`0fa1955`](https://github.com/ALKAVisuals/alkabouwadvies/commit/0fa1955c4c6cbfdfc88d6e7552e57bd5472ade2a) op GitHub gecontroleerd. De projectbranch heeft geen GitHub-deployment. Het `main`-referentiepunt en de gepubliceerde Netlify-deploy komen overeen met de uitgangswaarden. |

De Netlify-connector geeft de huidige publicatie en deploycontext terug. De volledige regels voor branch-deploys staan buiten die weergave. GitHub gaf HTTP 403 bij het uitlezen van repositorywebhooks. De gecontroleerde workflows en voorzorg voor de directe documentatiepush staan in [TEST_RESULTS.md](TEST_RESULTS.md).

## Stap 6 · Resterende technische blokkades

**Status `COMPLETED` voor de lokale proeven** vanaf `add12c5`. De eerder gekozen bespreking met Google is vervallen. Zie stap 7 voor het actuele besluit.

| Deelwerkzaamheid | Status | Resultaat |
| --- | --- | --- |
| 6.1 · Lokale testopstelling | `COMPLETED` | Chromium met lokaal nagebootste responses, geblokkeerde DNS, afgevangen meetrequests en lokale kopieën van publieke leveranciersscripts. Geen metingen of formulieren naar productie. |
| 6.2 · Eén GA4-initialisatie | `BLOCKED` | Een lokaal prototype haalt GA4 eenmaal op en herstelt bij gesimuleerde GTM-uitval. Behoud van de afzonderlijke native Ads-verzoeken is onvoldoende aangetoond. Websitecode behouden. |
| 6.3 · URL en gebruikersgegevens | `BLOCKED` | De Google-runtime bouwt aanvullende URL-gegevens op buiten `page_location`. Bij Alleen analyse is een klik-ID aangetroffen in een apart veld. De geteste varianten voldoen nog niet aan URL-minimalisatie en behoud van klik-ID’s bij conversietoestemming. |
| 6.4 · Conversies behouden, lokale controle | `COMPLETED` | Eén website-leadevent per geslaagde test-POST. De vier native Ads-labels en de afzonderlijke GA4-lead zijn geobserveerd. Bestemmingsontvangst en ontdubbeling staan open bij 6.5. |
| 6.5 · Lokale regressie en beleidstoets | `COMPLETED` | Build, 67 tests, scope, banner, beide formulierpaden en dienstenkiezer gecontroleerd. De beleidsvoorstellen voor URL en gebruikersgegevens wachten op verdere verificatie en afzonderlijk akkoord. |
| 6.5 · Bestemmingsontvangst | `BLOCKED` | Ontvangst, toerekening en technische dubbeltelling zijn onbevestigd. Overgedragen naar de eindbeoordeling van stap 7. |
| Besluit over publicatie | `AWAITING_APPROVAL` | Zuiver visuele banner-CSS komt na afbakening in aanmerking voor afzonderlijke publicatie. Tagdekking, consentgedrag en beleid volgen de [publicatiestatus per onderdeel](README.md#afzonderlijke-publicatie). |

## Stap 7 · Praktische afronding

**Status `BLOCKED` voor de volledige trackingrelease.** Werkbasis `fc25e16`.

| Deelwerkzaamheid | Status | Resultaat |
| --- | --- | --- |
| Klik-ID’s bij Alleen analyse | `COMPLETED` | Redactie vóór weigering of intrekking. Vrijgave van toegestane ID’s pas nadat advertentietoestemming in de wachtrij staat. Gerichte browsertest geslaagd voor de drie ID’s in de onderzochte verzoeken. |
| Dubbele GA4-aanvraag | Optimalisatie | Bestaande laadpaden behouden. Eén eigenaar per bestemming is het eenvoudigste ondersteunde ontwerp. De sporadische tweede bibliotheekaanvraag bevestigt geen dubbele conversies. |
| Onbewerkte URL en gekoppelde Ads-bestemming | `BLOCKED` | `/ccm/collect` blijft mogelijk bij Alleen analyse en bevatte bij conversietoestemming de onbewerkte locatie. De bestaande tagkoppelingen en instellingen vragen beoordeling vóór uitrol. |
| Behoud van conversies | Gerichte lokale controle | Timer- en linkkliktriggers, één website-leadevent en een afgevangen GA4-lead zijn aangetoond. Native labels en bestemmingsontvangst onbevestigd in deze proef. |
| Verklaringen en publicatie | `AWAITING_APPROVAL` | Toets vastgelegd. Alleen zuiver visuele banner-CSS komt na afbakening in aanmerking voor een aparte release. [Publicatiestatus](README.md#afzonderlijke-publicatie) |

## Stap B · Definitieve afronding banner en Consent Mode V2

| Onderdeel | Status | Resultaat |
| --- | --- | --- |
| Bestaande Google-configuratie | `COMPLETED` | Opdrachtgever bevestigt omzetting naar GTM, gekoppelde Ads- en Analytics-bestemmingen, negeren van dubbele configuratieopdrachten aan beide kanten, kwaliteit Goed en alle conversietags aanwezig. Langdurige praktijkcontrole liet volgens opdrachtgever geen dubbeltellingen zien. Het dubbele bibliotheekverzoek blijft een optimalisatiepunt. |
| Banner, websiteconsent en referrer | `COMPLETED` | Drie gelijkwaardige keuzes, zwart-goud en Inter. Eerste weigering zonder herladen. Verwijzende URL gefilterd in het websitecommando. [Eindtests](TEST_RESULTS.md#stap-b--cookiebanner-en-consent-mode-v2) |
| Cookie- en privacyverklaring | `AWAITING_APPROVAL` | Definitieve teksten staan op de featurebranch. [Beleidsteksten](BELEIDSVOORSTEL.md) |
| Uitrol | `AWAITING_APPROVAL` | Technisch gereed in de beoordeelde scope. Het beperkte cookieloze signaal past bij Consent Mode. De onbewerkte URL is met synthetische waarden aangetoond. De beperkte broncontrole gaf geen aanwijzing voor persoonsgegevens in gebruikte URL’s. GA4 blijft beschikbaar bij Alleen analyse. [Eindbeoordeling](README.md#actueel-besluit--stap-b) |

## Stap C · Definitieve afronding en voorbereiding voor livegang

| Onderdeel | Status | Resultaat |
| --- | --- | --- |
| Banner en beleidspagina’s | `COMPLETED` | Google-partnerlink met opgegeven tekst op beide pagina’s. De bestaande banner biedt via Cookiebeleid toegang. De definitieve teksten staan klaar. |
| Build en eindtests | `COMPLETED` | 67 bestaande tests, productiebuild, gerichte Chromium-proeven en bereik van 31 actieve en 33 overige HTML-paden gecontroleerd. Safari/WebKit was in de Cloud-testomgeving niet beschikbaar. |
| Merge en rollback | `COMPLETED` | `main` is de oorspronkelijke voorouder. De volledige inverse wijziging reproduceerde de oorspronkelijke Git-boom en de build ervan slaagde. |
| Productie-uitrol | `AWAITING_APPROVAL` | Wacht op definitieve toestemming. Daarna Netlify en live site verifiëren en echte metingen uitsluitend op regulier verkeer beoordelen. [Publicatiepakket](README.md#stap-c--publicatiepakket) |

## 9 december 2026 · Synchronisatie na stap C

| Onderdeel | Status | Resultaat |
| --- | --- | --- |
| Samenvoegen | `COMPLETED` | `main` op `ddfbaac` opgenomen in de projectbranch. Alle 79 nieuwere commits blijven in de geschiedenis. De build en gedeelde header bevatten beide sets wijzigingen. |
| Scope en tests | `COMPLETED` | 33 reguliere sitemaproutes en 33 overige HTML-paden. De build, 96 tests en de gerichte browserproeven zijn geslaagd. |
| Rollback | `COMPLETED` | De inverse pakketwijziging herstelt exact de boom van de actuele productiecommit `ddfbaac`. Die versie is lokaal gebouwd. |
| Livegang | `AWAITING_APPROVAL` | Gecombineerd pakket gereed. Wacht op expliciete toestemming voor merge en uitrol. [Publicatiepakket](README.md#stap-c--publicatiepakket) |

## Stap E en F · Productie-uitrol

| Onderdeel | Status | Resultaat |
| --- | --- | --- |
| Definitief akkoord en GitHub | `COMPLETED` | `2c81511` goedgekeurd. Beide branchkoppen en de productiebaseline kwamen vóór publicatie overeen. De goedgekeurde boom is als squashcommit `5550ac0` naar `main` gepusht. |
| Netlify | `COMPLETED` | De normale productiebuild heeft deploy `6b19549abbdc479f000876bd` voor `5550ac0` gepubliceerd. |
| Technische productiecontroles | `COMPLETED` | 33 reguliere routes, 33 uitsluitingen, beleidspagina’s, consent en gerichte interface- en formulierproeven geslaagd. [Testresultaten](TEST_RESULTS.md#stap-e-en-f--productiecontroles) |
| Bevestiging op regulier verkeer | Open | Werkelijke meetontvangst, conversietoerekening, imports, Netlify-aflevering en campagnevelden in echte aanvragen. |
