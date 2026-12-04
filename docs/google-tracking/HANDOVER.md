# Overdracht

- Laatste update **4 december 2026, 15.56 CET** (Europe/Amsterdam).
- Actieve branch `feature/google-tracking-update`.
- Baseline voor `main` en de gepubliceerde Netlify-versie `5d7ef561ade1ecd491758fcb8791cd12bfe334b8`.
- Laatste afgeronde stap — stap 5, laatste correctie en eindbeoordeling.
- Huidige status — stap 6 is lokaal uitgevoerd. Een onafhankelijke GTM-testcontainer en meetbestemmingen ontbreken. De uitrol is NOG NIET GEREED VOOR LIVEGANG.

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

De einddocumentatie [`0fa1955`](https://github.com/ALKAVisuals/alkabouwadvies/commit/0fa1955c4c6cbfdfc88d6e7552e57bd5472ade2a) is geverifieerd op GitHub. `main` en de gepubliceerde Netlify-deploy komen overeen met de uitgangswaarden. Wacht op expliciete goedkeuring voor vervolg. Vraag toestemming voor een geïsoleerde GTM-opzet waarin de openstaande verwerking en het enkele GA4-laadpad kunnen worden geverifieerd. Het beleidstekstvoorstel vereist afzonderlijk akkoord vóór toepassing. Maak geen publicatiebesluit zolang de beleidsafwijkingen en conversieverificatie openstaan. De openstaande privacy- en meetcontroles staan in het testverslag. Een concept-PR, een merge naar `main`, publicatie naar productie en een strategie die extra gegevens naar Google stuurt vereisen afzonderlijke toestemming.

## Stap 6 · Hervatpunt

De eigenaar heeft stap 6 vrijgegeven voor lokaal onderzoek en voor een afzonderlijke, ongepubliceerde testopstelling. De voortgang voor elke deelwerkzaamheid en de actuele blokkades staan in [PROGRESS.md](PROGRESS.md#stap-6--resterende-technische-blokkades). De branch bevat uitsluitend documentatiecommits bovenop de websitecode van `add12c5`. De [proeven](TEST_RESULTS.md#stap-6--resterende-technische-blokkades) gebruikten lokaal afgespeelde Google-scripts, nagebootste hosts en afgevangen requests.

1. De beheerder maakt een afzonderlijke GTM-webcontainer en werkruimte aan of wijst een bestaande testcontainer aan. Geef bewerk- en previewtoegang tot die testwerkruimte en deel de publieke GTM-ID. Verbind de testcontainer desgewenst met de beschikbare GTM-connector.
2. Maak een afzonderlijke GA4-testproperty met webstream aan. Deel het meet-ID en geef inzage in DebugView voor ontvangstcontrole. Wijs uitsluitend afzonderlijke Ads-testbestemmingen buiten het productieaccount aan die voor dit soort tests zijn ingericht. Deel de test-ID’s en labels en geef inzage in de ontvangst. Laat de teststream ongekoppeld van productie.
3. Controleer vóór Preview dat elke bestemming, import en eventuele automatische koppeling uitsluitend naar de testmiddelen verwijst. Gebruik een geïsoleerde host. Test eerst met geblokkeerde uitgaande requests, vervolgens met de afzonderlijke testbestemmingen voor zover ontvangst daar mogelijk is. Laat de container ongepubliceerd.
4. Herneem voor 6.2 de seriële laadvariant. Start bij opgeslagen conversietoestemming lokaal eerst GTM. Laat bij een upgrade vanaf Alleen analyse de lopende directe GA4-aanvraag afronden. Controleer terugval bij scriptfouten en onvolledige initialisatie. Vergelijk met de referentie en verifieer alle native labels en de GA4-lead.
5. Herneem voor 6.3 de automatische Ads-paginaweergave en de Ads-bestemming in de rechtstreekse GA4-tag. Controleer op aanvullende URL-velden, alle drie toegestane advertentieklik-ID’s, automatische herkenning en de `user_data`-koppeling. Houd `ad_user_data` en `ad_personalization` op `denied`.
6. Bevestig in Tag Assistant en bij de testbestemmingen de ondersteunde laadvolgorde en aantallen per actie. Behoud alle productieconversies en de primaire/secundaire inrichting. Leg de feitelijke resultaten vast en leg het [beleidsvoorstel](BELEIDSVOORSTEL.md) afzonderlijk voor. Wacht vervolgens op definitieve goedkeuring voor vervolg richting livegang.

Voor lokaal herhalen van de gerichte proeven kan de volgende sessie de website bouwen met `npm run build` en de publieke `gtm.js` en `gtag/js` als bestanden ophalen. Speel de bestanden af via browserinterceptie op nagebootste hosts. Gebruik een schoon browserprofiel, blokkeer DNS, proxy en serviceworkers en laat geen route naar het open netwerk door. Start voor de laadproef met 700–800 ms vertraging op `gtag/js`. Vergelijk Network-initiators, locatie- en klik-ID-velden, labels en `generate_lead` per scenario. Gebruik een synthetische extra queryparameter en synthetische contactgegevens.
