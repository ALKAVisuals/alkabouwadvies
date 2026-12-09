# Google Ads-tag en Google Consent Mode V2

Technisch Bouwadvies · [technischbouwadvies.nl](https://technischbouwadvies.nl/) · [ALKAVisuals/alkabouwadvies](https://github.com/ALKAVisuals/alkabouwadvies)

De bestaande Google Tag Manager-container `GTM-P467L5JC` toepassen op de reguliere, actieve websitepagina’s en blogartikelen. De cookiebanner moet samenwerken met Consent Mode V2 en aansluiten bij de bestaande huisstijl. Behoud de bestaande metingen, toestemmingsstrategie en sitefunctionaliteit.

- Productiebranch `main`
- Projectbranch `feature/google-tracking-update`
- Referentie voor `main` bij aanvang [`5d7ef561ade1ecd491758fcb8791cd12bfe334b8`](https://github.com/ALKAVisuals/alkabouwadvies/commit/5d7ef561ade1ecd491758fcb8791cd12bfe334b8)

## Projectstappen

1. **Voorbereiding en projectbranch** — verifieer repository, Git-status, referentiecommit, branch, pagina’s, tracking, bestaande documentatie en deployment. Richt deze documentatie in. De eerste opdracht geeft alleen deze stap vrij.
2. **Google Ads-tag toepassen** — bepaal op basis van de bestaande build en officiële instructies de kleinste ingreep voor het bereik hieronder. Controleer het container-ID, één containerinstallatie per pagina, consentvolgorde en isolatie buiten productie.
3. **Cookiebanner en Consent Mode V2** — controleer alle vier consentparameters bij eerste bezoek, wijzigen, herladen en intrekken. Toets bestaande stijl, gelijkwaardige keuzes, toetsenbordbediening en desktop, tablet en mobiel. Pas alleen aan wat nodig is. Leg screenshots vast op desktop, tablet en mobiel en van het instellingenscherm.
4. **Testen en controleren** — gebruik een lokale of geïsoleerde omgeving. Valideer laadvolgorde, keuzeovergangen, navigatie, meetintegraties, formulieren, dienstenkiezer, responsiviteit, uitgesloten pagina’s en dubbele metingen. Leg externe controles vast en gebruik Tag Assistant zodra een veilige test mogelijk is.
5. **Afronding voor beoordeling** — vergelijk met `main`, beoordeel scope, testbewijs en vormgeving, geef de gebruiker het paginaoverzicht, screenshots, lokale of veilige preview-instructies en een terugdraaipad. Vraag toestemming voor een eventuele concept-PR en wacht op expliciete goedkeuring voor merge en productie.

6. **Resterende technische blokkades** — lokaal afgebakend en gedocumenteerd.
7. **Praktische afronding** — corrigeer de advertentie-ID-verwerking binnen de bestaande inrichting. Beoordeel de resterende meetpaden, de verklaringen en publicatie per onderdeel.

## Werkafspraken

- Werk uitsluitend op de projectbranch. Behoud het werk van anderen. Commit elke afgeronde logische stap en push alleen naar de projectbranch zodra het deployeffect is gecontroleerd. Verifieer de gepushte commit en bestanden op GitHub.
- Laat `main` en productie onder expliciete goedkeuring vallen. Gebruik tijdens tests synthetische gegevens en voorkom echte klantaanvragen en productieconversies.
- Behoud de bestaande GA4-tag `G-3LX2KFD76S`, Contentsquare-tag `75e1b0df2acc7`, ChatGPT Ads-attributie, formulieren, dienstenkiezer, prijzen, SEO, paginateksten en overige functionaliteit. Houd Google Ads-campagnes, budgetten, biedstrategieën, conversieacties en de live GTM-configuratie buiten de wijzigingen.
- Zorg dat toestemmingswaarden beschikbaar zijn voordat relevante tags actief worden en geef keuzes door. Behoud de privacyvriendelijke standaard `denied` voor optionele tracking en houd `ad_personalization` op `denied`. Een strategie die extra gegevens aan Google doorgeeft vereist voorafgaande toestemming. Consent Mode is één technische maatregel. Leg resterende privacyvragen vast.
- Hergebruik de stijl en componenten van de site. Houd de banner compact en toegankelijk, met gelijkwaardige keuzes en een duidelijke route terug naar instellingen. Gebruik geen betaalde banner of onnodige scripts en afhankelijkheden.
- Houd wijzigingen klein en terugdraaibaar. Werk na iedere deelwerkzaamheid [PROGRESS.md](PROGRESS.md), [HANDOVER.md](HANDOVER.md) en de relevante andere bestanden bij. Noteer feitelijke testresultaten en blokkades.

## Actueel paginabereik

De inventarisatie combineert `git ls-files '*.html'`, `sitemap.xml`, `_redirects`, de paginaverzamelingen in `site-header.js` en uitvoer van `npm run build`.

| Categorie | Bronbestanden | Scope |
| --- | ---: | --- |
| Actieve reguliere pagina’s | 33 | Opnemen, inclusief homepage en acht blogartikelen |
| Stedenpagina’s | 11 | Uitsluiten |
| Vervallen pagina’s | 18 | Uitsluiten, inclusief één doorverwijzende pagina buiten `Vervallen/` |
| Demopagina’s | 2 | Uitsluiten |
| Technische pagina’s | 2 | Uitsluiten |
| **Totaal** | **66** | |

Alle 33 reguliere pagina’s staan in de sitemap. De twee nieuwe routes op `main` zijn `bouwtekening-dakkapel.html` en `bouwtekening-aanbouw-uitbouw.html`. De 31 eerder opgenomen routes blijven in scope. De build meldt 34 pagina’s, inclusief `404.html`. Met de afzonderlijk gekopieerde Netlify-formulierdefinitie bevat `_site` 35 HTML-bestanden.

### Actieve reguliere pagina’s

| Groep | Bestanden |
| --- | --- |
| Homepage en overige pagina’s (7) | `index.html`, `contact.html`, `over-ons.html`, `algemene-voorwaarden.html`, `cookiebeleid.html`, `privacybeleid.html`, `blog.html` |
| Diensten (18) | `3d-visualisaties-vloerplannen.html`, `aanbouw-uitbouw.html`, `bed-breakfast.html`, `bijgebouw.html`, `bouwkundig-advies.html`, `bouwtekening-aanbouw-uitbouw.html`, `bouwtekening-dakkapel.html`, `bouwtekening-digitaliseren.html`, `bouwtekening-laten-maken.html`, `carport-vergunning.html`, `constructieberekening.html`, `dakkapel.html`, `dakopbouw-vergunningen.html`, `erker.html`, `kozijnen-vervangen-vergunning.html`, `mantelzorg.html`, `nokverhoging.html`, `omgevingsvergunning-aanvragen.html` |
| Blogartikelen (8) | `blog/aanbouw-zonder-vergunning-2026.html`, `blog/bestemmingsplan-uitgelegd-2026.html`, `blog/bouwtekening-checklist-2026.html`, `blog/dakkapel-plaatsen-2026.html`, `blog/mantelzorgwoning-bouwen-2026.html`, `blog/nokverhoging-dakopbouw-2026.html`, `blog/omgevingsvergunning-aanvragen-2026.html`, `blog/omgevingswet-2024-complete-gids.html` |

### Uitgesloten pagina’s

- Steden (11) — `amsterdam.html`, `apeldoorn.html`, `arnhem.html`, `breda.html`, `den-haag.html`, `eindhoven.html`, `groningen.html`, `nijmegen.html`, `rotterdam.html`, `tilburg.html`, `utrecht.html`.
- Vervallen (18) — de 17 HTML-bestanden onder `Vervallen/` en `aankoopadvies.html`. `_redirects` stuurt de laatste route permanent door naar de homepage.
- Demo (2) — `demo-city-reference.html`, `democity.html`.
- Technisch (2) — `404.html`, `netlify-forms.html`.

## Bestaande tracking en consent

| Onderdeel | Huidige implementatie |
| --- | --- |
| GTM | De Netlify-build geeft `GTM-P467L5JC` door aan het uitgestelde consentscript in de `head` van de 33 sitemaproutes. `privacy-consent.js` laadt de officiële asynchrone container-URL eenmaal per document op de productiehosts, zodra Analyse + conversiemeting is gekozen. De bestaande `dataLayer` bevat dan de consent-default, de update en de Google-initialisatie. De oude losse homesnippet is verwijderd. [Google GTM-installatie](https://support.google.com/tagmanager/answer/14847097?hl=en), [Consent Mode basisimplementatie](https://developers.google.com/tag-platform/security/concepts/consent-mode#basic-consent-mode) |
| Cookietoestemming | `scripts/build-site.mjs` voegt bestaande bannermarkup en consentassets toe aan de 33 actieve pagina’s. `privacy-consent.js` beheert de keuzes, openingsknop, opslag en intrekking. `privacy-consent.css` bevat de vormgeving. `site-header.js` heeft een terugvalpad voor het consentscript en sluit bekende steden, demo’s en `404.html` uit. |
| Consent Mode | In `privacy-consent.js` starten `analytics_storage`, `ad_storage`, `ad_user_data` en `ad_personalization` op `denied`. De keuze bepaalt `analytics_storage` en `ad_storage`. `ad_user_data` en `ad_personalization` blijven bij elke keuze `denied`. Google beschrijft afzonderlijke interfaces voor websitecode met `gtag.js` en consenttemplates binnen GTM. [Consent voor websites](https://developers.google.com/tag-platform/security/guides/consent), [Consent-initialisatie in GTM](https://support.google.com/tagmanager/answer/10718549) |
| GA4 en Contentsquare | `privacy-consent.js` laadt ze na analysetoestemming op de twee productiehostnamen. Het bestaande `generate_lead`-pad vereist ook advertentietoestemming en een succesvol toegestaan formulier. |
| ChatGPT Ads | `site-header.js` laadt `chatgpt-attribution.js` binnen de bestaande scope. De repo beschrijft de bestaande campagneherkomst in [CHATGPT_ADS_TRACKING_REVIEW.md](../CHATGPT_ADS_TRACKING_REVIEW.md). |

GTM, GA4 en Contentsquare laden alleen op de twee productiehostnamen. De websitecode zet advertentieredactie aan bij Alleen analyse en intrekking. Zie de [gerapporteerde beperking van de gekoppelde Ads-bestemming](#uitkomst-van-stap-7). GA4 en Contentsquare vereisen analysetoestemming. GTM vereist ook advertentietoestemming. Bij teruggaan naar Alleen analyse herlaadt de site als GTM op de pagina al actief was, zodat de nieuwe pagina zonder de Ads-container begint. De keuze Weigeren trekt alle meettoestemming in. Een intrekking werkt ook door in andere geopende tabbladen met een ruimere toestemming.

Gebruik bij eventuele browsertests netwerkblokkering of synthetische netwerkantwoorden om productiemetingen te voorkomen. Zie [TEST_RESULTS.md](TEST_RESULTS.md) voor de uitgevoerde proeven, de screenshots en de reikwijdte van het beschikbare bewijs.

## Beoordeling voor livegang

### Stap E en F · Productie-uitrol

**Live sinds 9 december 2026 om 14.16 CET.** De goedgekeurde bestandsboom van `2c81511` is als squashcommit `5550ac0282d2d7f661ede477d0f8e4893afc17e1` gepubliceerd naar `main`, met `ddfbaac` als enige ouder. Netlify toont als actieve productie-deploy `6b19549abbdc479f000876bd` met status `ready` voor exact die commit. [Productiecommit](https://github.com/ALKAVisuals/alkabouwadvies/commit/5550ac0282d2d7f661ede477d0f8e4893afc17e1) · [Netlify-project](https://app.netlify.com/projects/bouwadvies) · [Live website](https://technischbouwadvies.nl/)

De live controle bevestigde de 33 reguliere routes, het uitsluitingsgedrag van de 33 overige paden, beide beleidspagina’s en de nieuwe tekenroutes. De uitgeleverde bestanden zijn gebruikt voor de browserproeven met afgevangen requests. Banner, voorkeuren, reviews, navigatie, offerteknoppen, bestaande formulierflows en de dienstenkiezer zijn daarmee gecontroleerd. De Google-configuratie en conversieacties vielen buiten de release. [Productiecontroles](TEST_RESULTS.md#stap-e-en-f--productiecontroles)

Daadwerkelijke ontvangst en toerekening van GA4- en Contentsquare-metingen, Ads-klik- en conversieacties, de 60-secondenconversie en GA4-conversie-imports worden op regulier bezoekersverkeer bevestigd. Controleer bij natuurlijke contact- en offerteaanvragen ook de aflevering door Netlify Forms en waar van toepassing de ChatGPT-campagnelabels. De productiecontroles gebruikten geen echte testconversie of testaanvraag.

**Terugdraaipunt.** Wanneer deze productie-uitrol een kritieke fout veroorzaakt, draai de squashcommit `5550ac0282d2d7f661ede477d0f8e4893afc17e1` terug via een nieuwe commit op `main` en de normale Netlify-productiebuild. De directe voorganger `ddfbaac` en de eerder gepubliceerde deploy `6b182a87109b28deb1d15e85` bevatten de recentere websiteverbeteringen. [Terugdraaiprocedure](#terugdraaien)


### Stap C · Publicatiepakket

**Gecombineerd pakket gereed voor publicatie na definitieve toestemming.** De 79 nieuwe commits op `main` zijn samengevoegd met de trackingrelease van stap C (`4282cf5`). De build behoudt `drawing-reviews.js` naast de sitemapgestuurde consentinjectie. De gedeelde header behoudt de nieuwere menu’s, offerteknoppen, routeherkenning en mobiele navigatie naast het event `tba:consent-visibility`. [Hercontrole](TEST_RESULTS.md#9-december-2026--samenvoeging-met-main)

De laatste afzonderlijke trackingwijziging voegt de [officiële Google-verwijzing](https://policies.google.com/technologies/partner-sites?hl=nl) bovenaan het cookiebeleid en bij de Google-paragraaf in de privacyverklaring toe. De banner verwijst via de bestaande link **Cookiebeleid** naar die informatie. De drie keuzes, voorkeuren, toestemmingswaarden en vormgeving zijn behouden. De beleidsteksten beschrijven het beperkte cookieloze signaal en de aanvullende URL-verwerking. [Definitieve teksten](BELEIDSVOORSTEL.md) · [Eindtests](TEST_RESULTS.md#stap-c--definitieve-controle)

#### Bestanden en productiebaseline

De actuele `main` en de gepubliceerde Netlify-versie staan op `ddfbaac713426e33c419f1aa2329565f523ea38d`. Deze commit is na de samenvoeging een voorouder van de projectbranch. De tabel hieronder toont het verschil met actuele productie. Van de 22 bestanden die de recentere websitecommits wijzigden, zijn er 20 inhoudelijk identiek aan `main`. Alleen de build en de gedeelde header combineren wijzigingen van beide kanten. [GitHub-vergelijking](https://github.com/ALKAVisuals/alkabouwadvies/compare/main...feature/google-tracking-update)

| Onderdeel | Te mergen bestanden |
| --- | --- |
| Pagina’s | `index.html`, `cookiebeleid.html`, `privacybeleid.html` |
| Consent, gedeelde bediening en build | `privacy-consent.js`, `privacy-consent.css`, `site-header.js`, `scripts/build-site.mjs` |
| Geautomatiseerde tests | `tests/privacy-consent.test.mjs`, `tests/public-build.test.mjs` |
| Projectdossier | De zes Markdown-bestanden en vier bestaande screenshots in `docs/google-tracking/`. De sitebuild publiceert deze documentatie niet. |

Netlify-project `bouwadvies` publiceert deploy `6b182a87109b28deb1d15e85` met status `ready` vanaf `main` op `ddfbaac`. `netlify.toml` gebruikt `npm run build` en publiceert `_site`; die configuratie is behouden. De lokale gecombineerde build en de 96 tests slaagden. De nieuwe productie-deploy volgt pas na akkoord. [Netlify-project](https://app.netlify.com/projects/bouwadvies)

#### Uitrol en controles na publicatie

1. Controleer vlak vóór de vrijgegeven merge opnieuw de actuele `main`-SHA, de project-SHA en het gepubliceerde Netlify-deploy-ID. Vergelijk veranderingen met deze vastgelegde baseline. Merge het geteste pakket bij voorkeur als één squashcommit op `main`. Gebruik voor de productiecommit een bericht zonder deployskip, zodat de normale Netlify-build start. Leg de productiecommit en het deploy-ID vast.
2. Controleer direct na publicatie op Netlify dat de productie-deploy de bedoelde commit publiceert. Controleer live HTML en assets van de homepage, een dienst, contact, een blogartikel en de twee beleidspagina’s. Controleer waar mogelijk op een mobiel scherm de drie keuzes, de route naar beide Google-links en het heropenen of intrekken van de voorkeuren. Gebruik voor browsercontroles op consent en loaders afgevangen meetrequests. Controleer het sitemapbereik en de uitsluitingen aan de hand van de uitgeleverde build.
3. Controleer formulierbeschikbaarheid en dienstenkiezer zonder verzenden. Controleer verder passief op organisch verkeer of Analytics-paginaweergaven en Contentsquare-sessies werkelijk aankomen, of advertentieklikken en timer-, telefoon- en e-mailacties worden toegerekend, en of native contact-/offertemeting en GA4-conversie-imports verschijnen. Kijk bij natuurlijke aanvragen ook naar Netlify Forms-ontvangst, aflevering en de bestaande ChatGPT-campagnelabels waar van toepassing.

Registratie, ontvangst, attributie, juiste verwerking van native labels en geïmporteerde acties, echte sessieopname en formulieraflevering vereisen regulier productiegebruik en de verwerkingstijd van de bestaande platformen. De lokale proeven bevestigen de websitecode en de afgevangen paden. De extra GA4-bibliotheekaanvraag blijft een optimalisatiepunt.

### Terugdraaien

Als de nieuwe build faalt vóór publicatie, blijft de eerder gepubliceerde productie-deploy actief. Controleer de buildlog en bevestig het gepubliceerde deploy-ID. Een fout die pas na publicatie blijkt, vraagt om een nieuwe productiecommit die het vrijgegeven pakket terugdraait. Gebruik bij een squashmerge `git revert <productiecommit-van-de-uitrol>` op een checkout van de dan actuele `main`. Controleer het resultaat en laat Netlify de revert via de normale productiebuild publiceren. Gebruik bij die revert een commitbericht zonder deployskip. Bij een mergecommit is het terugdraaicommando `git revert -m 1 <mergecommit>`, mits de eerste ouder de geverifieerde productievoorganger is. Beoordeel eventuele latere wijzigingen in dezelfde bestanden op behoud.

Het actuele terugdraaipunt is productiecommit `ddfbaac` met Netlify-deploy `6b182a87109b28deb1d15e85`. Keer alleen de later gepubliceerde trackingrelease op `main` om. In de lokale terugdraaiproef gaf de inverse van het pakket exact de Git-boom van `ddfbaac`. De build van die productieversie bevatte 35 HTML-bestanden, beide nieuwe tekenpagina’s, `drawing-reviews.js` en de Netlify-formulierdefinitie. Controleer na een echte rollback de gepubliceerde SHA, de drie tekenpagina’s, de homepage, het contactformulier en de dienstenkiezer. Als `main` of de actieve deploy vóór uitrol verandert, leg de nieuwe voorganger vast en verifieer het terugdraaipunt opnieuw.

### Actueel besluit · Stap B

**Technisch gereed voor livegang binnen de beoordeelde scope. Publicatie wacht op akkoord op de teksten en de uitrol.** De keuze Alleen analyse behoudt GA4 én Contentsquare. De bestaande gekoppelde Google-configuratie, conversies en advertentiestrategie blijven behouden. De opdrachtgever heeft omzetting naar GTM, gekoppelde Ads- en Analytics-bestemmingen, het negeren van dubbele configuratieopdrachten, containerkwaliteit Goed en de aanwezigheid van alle bestaande conversietags bevestigd. De opdrachtgever heeft bij langdurige praktijkcontrole geen dubbeltellingen waargenomen. De dubbele bibliotheekaanvraag blijft een optimalisatiepunt.

| Keuze | Waargenomen werking |
| --- | --- |
| Weigeren of volledig intrekken | Weigeren startte geen optionele meetloaders. Na volledige intrekking herlaadde de pagina zonder de drie optionele loaders. |
| Alleen analyse | GA4 en Contentsquare laden. De website houdt `ad_storage`, `ad_user_data` en `ad_personalization` op `denied` en activeert `ads_data_redaction`. De gekoppelde Google-tag kan een beperkt cookieloos Ads-signaal opbouwen. De geteste signaalverzoeken bevatten na de correcties geen synthetische klik-ID of extra querywaarde. |
| Analyse + conversiemeting | De site laadt ook de GTM-container en geeft `ad_storage: granted` door. `ad_user_data` en `ad_personalization` blijven op `denied`. |

Een beperkt signaal bij geweigerde advertentieopslag past bij de gedocumenteerde werking van een geladen Consent Mode-tag. Google documenteert bij toegestane advertentie- én analyseopslag ook verwerking van het volledige pagina-adres. In één afgevangen Ads-verzoek na conversietoestemming waren synthetische querywaarden van zowel pagina als verwijzer zichtbaar, buiten de gefilterde waarden van de website. Daarmee is het overdrachtspad aangetoond. De proef toont geen overdracht van echte contactgegevens, dossiergegevens of toegangstokens. De beperkte broncontrole laat functionele keuzes en campagnelabels als querygebruik zien. De gecontroleerde contact- en offerteformulieren versturen invoer in de POST-body. Externe campagne- en verwijzings-URL’s vallen buiten dat bewijs. [Google over Consent Mode](https://developers.google.com/tag-platform/security/concepts/consent-mode#how_consent_affects_tag_behavior) · [Testbewijs en eindbeoordeling](TEST_RESULTS.md#eindbeoordeling-stap-b)

**Noodzakelijke correctie als zulke gegevens in een gebruikte URL staan.** Verwijder contact-, persoons- en dossiergegevens of toegangstokens uit de betreffende URL bij de bron, vóór gebruik van die link. Het gefilterde websitecommando dekt het aanvullende Google-verzoek niet af. Voor de gecontroleerde routes is geen concrete URL met zulke gegevens vastgesteld. De eerder voorgestelde uitschakeling van GA4 bij Alleen analyse is afgewezen. De huidige [beleidsteksten](BELEIDSVOORSTEL.md) vermelden de waargenomen URL-verwerking en het cookieloze signaal en liggen ter goedkeuring voor.

### Historische afwegingen uit stap 7

Onderstaande voorstellen over verplaatsing van Google-tagbestemmingen zijn met het besluit in stap B afgesloten. Ze blijven hier als documentatie van de eerdere afweging.


**De volledige trackingrelease is nog niet gereed voor livegang.** De scope blijft de bestaande Google-tag op 31 reguliere sitemaproutes, de zwart-gouden Inter-banner en Consent Mode V2. De 33 overige HTML-paden blijven buiten de uitrol. Stap 7 gebruikt de bestaande Google-inrichting en de lokale afvang van openbare scripts. De eerder geplande bespreking met Google en afzonderlijke testmiddelen zijn vervallen. [Overdracht](HANDOVER.md#stap-7--hervatpunt)

### Uitkomst van stap 7

| Onderdeel | Status |
| --- | --- |
| Klik-ID bij Alleen analyse | Gecorrigeerd in de websitecode. `ads_data_redaction` staat aan bij geweigerde advertentietoestemming. In de afgevangen verzoeken ontbraken de geteste `gclid`, `gbraid` en `wbraid`. Na advertentietoestemming geeft de code gevalideerde klik-ID’s weer door via `page_location`. |
| Aanvullend Ads-verzoek | Blokkade voor livegang. De rechtstreeks geladen Google-tag bevat ook een Ads-bestemming. Bij Alleen analyse blijft een geredigeerd Ads-verzoek mogelijk. Met conversietoestemming bevat de automatische `/ccm/collect`-paginaweergave nog de onbewerkte locatie. |
| GA4-laadpad | Optimalisatiepunt. Twee bibliotheekaanvragen bij een vertraagde respons zijn eerder aangetoond. Dubbele conversies zijn onbevestigd. Houd GA4 via de directe initialisatie beschikbaar bij Alleen analyse. De ondersteunde inrichting is één eigenaar per bestemming, met de bestaande Ads-bestemming in GTM en de directe GA4-tag voor GA4. Verwijder een extra initialisatie pas als de oorzaak en alle afhankelijke meetpaden zijn bevestigd. |
| Conversies en gebruikersgegevens | De bestaande triggerconfiguratie, acties en instellingen zijn het uitgangspunt. In de gerichte proeven verschenen de timer- en linkkliktriggers en één GA4-leadrequest per proef. Native Ads-labels en telling bij de bestemming blijven onbevestigd in stap 7. Controleer daarnaast de automatische gebruikersgegevens en de `user_data`-koppeling. |

[Gerichte testresultaten](TEST_RESULTS.md#stap-7--praktische-afronding)

### Google-tag- en GTM-configuratie

1. **Scheid de bestaande bestemmingen.** De beoogde wijziging is het verplaatsen van Ads-bestemming `AW-18344101020` van de gecombineerde Google-tag naar een afzonderlijke, reeds bestaande Google Ads-tag binnen dezelfde inrichting. GA4 `G-3LX2KFD76S` blijft op de oorspronkelijke tag. De openbare GTM-container heeft al een rechtstreekse Ads-bestemming voor hetzelfde AW-ID. Zie het [draaiboek hieronder](#draaiboek-voor-de-tagbestemmingen) voor de precieze stappen, productie-impact en terugdraaiing.
2. **Beperk aangeleverde gegevens.** De openbare Ads-configuratie toont automatische herkenning en een `user_data`-eventparameter op de native offerte-tag. De gerichte GTM-wijziging na afzonderlijk akkoord is op die conversietag alleen die eventparameter verwijderen en voor de betrokken Ads-bestemming de automatische herkenning uitschakelen onder **Instellingen → Alle instellingen → Door gebruikers verstrekte gegevens toestaan**. Behoud het label, de trigger en de conversielinker. Als de instelling gedeeld wordt met andere bestemmingen, bepaal eerst de impact. Dit raakt verrijking van conversies met klantgegevens en kan attributie beïnvloeden. [GTM-bestemmingsinstellingen](https://support.google.com/tagmanager/answer/17326492?hl=en)
3. **Automatische paginaweergave.** Google documenteert dat de eerste paginaweergave bij een GTM-bestemming automatisch wordt gestuurd en niet uit te schakelen is bij automatische gebeurtenisdetectie. Die instelling levert daarom geen bevestigde correctie voor de ruwe URL in `/ccm/collect`. Maak dit meetpad onderdeel van de beoordeling van de bestaande Ads-tagconfiguratie. Activeer **Dubbele configuratie op de pagina negeren** alleen als dubbele `config`-commando’s zijn aangetoond. Die optie garandeert geen enkele netwerkaanvraag voor `gtag.js`. [GTM-bestemmingsinstellingen](https://support.google.com/tagmanager/answer/17326492?hl=en) · [Google-tagbeheer](https://support.google.com/tagmanager/answer/12329709?hl=en#conflicting_on-page_code)

### Draaiboek voor de tagbestemmingen

**Status `AWAITING_APPROVAL`.** Deze wijziging staat alleen als voorstel in GitHub. De openbare scripts bevestigen dat de directe GA4-tag beide bestemmingen bevat en dat `GTM-P467L5JC` `AW-18344101020` ook rechtstreeks initialiseert. De gekoppelde GTM-connector gaf geen containers terug. De naam en het Google-tag-ID van de beoogde doeltag, de beschikbare opties in de keuzelijst en de actuele accountinstellingen konden daardoor niet worden geverifieerd. Accountschermen waren niet beschikbaar voor screenshots. De officiële handleiding toont de route in de interface. [Google-tagbeheer](https://support.google.com/tagmanager/answer/12329709?hl=en#remove_a_destination_from_your_tag) · [GTM-bestemmingen](https://support.google.com/tagmanager/answer/17326492?hl=en)

#### Voorbereiding en uitvoering na akkoord

1. Open in **Google Tag Manager → Google-tags** de tag waarvan **Beheer → Google-tag beheren → Bestemmingen** zowel `G-3LX2KFD76S` als `AW-18344101020` toont. Dezelfde tag is bereikbaar via **GA4 → Beheer → Gegevensstreams → bestaande webstream → Taginstellingen configureren**. Leg de oorspronkelijke tagnaam, alle tag-ID’s, bestemmingen en gedeelde instellingen vast. Sla desgewenst screenshots intern op voor de terugdraaiing. Controleer of andere sites dezelfde Google-tag gebruiken. [Toegang tot de Google-tag](https://support.google.com/tagmanager/answer/12329709?hl=en)
2. Open in de **bestaande container `GTM-P467L5JC` → Versies → Live** de gepubliceerde versie. Noteer het versienummer, de rechtstreekse Ads-bestemming `AW-18344101020`, de conversielinker en de bestaande conversietags, labels en triggers uit de tabel hieronder. Leg in het bestaande Ads-account de acties, primaire/secundaire status, telmethode, conversievenster en attributie vast. Controleer in de bestaande GA4-property de Ads-koppeling en de geïmporteerde aanvraagconversie. Daarmee kan dezelfde configuratie na afloop worden vergeleken.
3. Identificeer in **Google-tags** een afzonderlijke **bestaande** Ads-Google-tag die bij het bestaande Ads-pad hoort. Controleer de tag-ID’s en huidige bestemmingen. De doeltag mag niet dezelfde tag of een alias van de direct geladen GA4-tag zijn. Een GTM-container-ID is geen selecteerbare Google-tag. Als geen geschikte bestaande doeltag beschikbaar is of gedeelde instellingen voor andere sites niet zijn afgebakend, stop vóór opslaan. Google vereist dat een verwijderde bestemming meteen aan een tag wordt gekoppeld. [Google-tagbeheer](https://support.google.com/tagmanager/answer/12329709?hl=en#remove_a_destination_from_your_tag)
4. Kies op de originele Google-tag onder **Beheer → Google-tag beheren → Bestemmingen** het verwijdericoon naast uitsluitend `AW-18344101020`. Kies **Een bestaande tag kiezen** (*Choose an existing tag*) en selecteer de geverifieerde Ads-doeltag. Controleer vóór **Opslaan** dat `G-3LX2KFD76S` op de originele tag staat en dat `AW-18344101020` naar de gekozen bestaande tag gaat. Deze opslaanactie verplaatst een bestemming. Ze verwijdert geen conversieacties. Voor deze stap is geen wijziging of publicatie van de aanwezige GTM-conversietags voorzien. [Google-tagbeheer](https://support.google.com/tagmanager/answer/12329709?hl=en#remove_a_destination_from_your_tag)
5. Controleer na verspreiding van de instelling opnieuw beide bestemmingenlijsten en de openbaar geladen tags. De directe GA4-tag moet GA4 blijven initialiseren. De gepubliceerde GTM-container moet de Ads-bestemming en dezelfde vier native labels aanbieden. Vergelijk ook de vastgelegde Ads-acties, GA4-import en gedeelde instellingen. Inspecteer de browserpaden met afgevangen meetrequests als dat nodig is. Verstuur geen timer-, klik- of formulierproeven naar productie. Ontvangst en attributie worden alleen passief via de bestaande rapporten beoordeeld.

#### Te behouden conversiepaden

| Actie | Huidige route die behouden moet blijven |
| --- | --- |
| Timer van 60 seconden | Native Ads-tag `evipCLnR3bIdEJyJk6tE`, bestaande `gtm.timer`-trigger en URL-conditie. |
| Telefoonklik | Native Ads-tag `WpK7COOe3bIdEJyJk6tE`, bestaande `tel:`-trigger. |
| E-mailklik | Native Ads-tag `9jOECNmv3bIdEJyJk6tE`, bestaande `mailto:`-trigger. |
| Contact- en offerteaanvraag via GA4 | De website-eventnaam `generate_lead`, het bestaande formuliertype, dezelfde GA4-stream en de bestaande Ads-import. |
| Native offerteactie | Native Ads-tag `t20pCIi33bIdEJyJk6tE`, bestaande voorwaardelijke `generate_lead`-trigger. Laat de huidige e-mailveldconditie en de configuratie voor klantgegevens in deze scheiding staan. Een ingreep in `user_data` is een afzonderlijk besluit. |

Behoud alle actie-instellingen, doelen, budgetten, campagnes en biedstrategieën. De openbare tagcodes tonen de triggerpaden. Ze tonen geen actuele ontvangst, telling of accountinstellingen. [Eerdere alleen-lezen controle](TEST_RESULTS.md#bewezen-bevindingen)

#### Gevolgen voor de live website

Netlify publiceert deploy `6aec9c6ca3f06a0ab4f681a2` vanaf de productiecommit `5d7ef56`. Een statische controle van de uitgeleverde HTML bevestigde dat de live homepage GTM direct laadt. Op de gecontroleerde contact- en blogpagina stond die snippet niet. De live consentcode laadt GA4 rechtstreeks en bevat de projectbranchcorrectie voor klik-ID-redactie nog niet. [Netlify-project](https://app.netlify.com/projects/bouwadvies) · [Productiecommit](https://github.com/ALKAVisuals/alkabouwadvies/commit/5d7ef56)

Het opslaan van een Google-tagbestemming kan de **live meting wijzigen zonder GitHub-merge, Netlify-deploy of GTM-publicatie**. GA4 en de gekoppelde leadimport behoren via de bestaande stream door te lopen. De homepage houdt haar bestaande native meetroute via GTM zolang de Ads-bestemming actief blijft. Op live routes waar alleen de directe GA4-tag laadt, kan de gekoppelde Ads-paginaweergave en andere aanvullende Ads-meting wegvallen. Ook gedeelde instellingen en kliktoerekening kunnen wijzigen. De website-inhoud en formulieren hebben geen codedeploy nodig voor de verplaatsing. De stap activeert GTM ook niet alsnog op de 31 projectpagina’s en corrigeert de vroege GTM-laadvolgorde van de live homepage niet.

Beoordeel de bestemmingwijziging daarom samen met de consentgestuurde website-uitrol. Controleer of de afzonderlijke Ads-route eerst afgedekt is op de beoogde pagina’s. De scheiding behandelt de gekoppelde Ads-bestemming van de directe GA4-tag. Of de ruwe URL in de automatische GTM-paginaweergave verdwijnt, is onbevestigd.

#### Historische terugdraaiing van de tagbestemming

Gebruik op de **oorspronkelijke Google-tag** **Beheer → Google-tag beheren → Bestemmingen → + Bestemming → Een bestemming kiezen**. Selecteer de bestaande `AW-18344101020`, controleer de vastgelegde oorspronkelijke indeling en sla op. Volgens Google verplaatst het toevoegen van diezelfde bestemming haar terug van de andere tag. Verifieer na verspreiding beide bestemmingen en de eerder genoteerde meetpaden. Combineer of verwijder geen Google-tags voor deze terugdraaiing. Als bij een later akkoord ook de GTM-container wordt gewijzigd, herstel die afzonderlijk via de genoteerde vorige GTM-versie. Een Netlify-rollback herstelt de Google-tagkoppeling niet. Terugzetten herstelt de routering voor volgende bezoeken. Metingen uit een eventuele onderbreking worden daardoor niet teruggehaald. [Een bestemming toevoegen](https://support.google.com/tagmanager/answer/12329709?hl=en#add_a_destination_to_a_google_tag)

### Afzonderlijke publicatie

| Onderdeel | Publicatiestatus |
| --- | --- |
| Zuiver visuele banner-CSS | Afzonderlijk publiceerbaar na akkoord en afbakening tot kleur, Inter en gelijke visuele opmaak. Commit `79e7a11` combineert vormgeving en consentgedrag. |
| Google-tag op 31 routes, consentkoppeling en redactiewijziging | Beoordeel als één trackingrelease. De websitecorrectie voor klik-ID’s hoort bij de consentgestuurde uitrol. De Ads-URL-verwerking en bevestiging van native conversiepaden staan open. |
| Bannertekst, cookie- en privacyverklaring | Nog niet in overeenstemming met alle meetpaden. Cookiebeleid §4 beschrijft GA4 bij gecombineerde toestemming, terwijl GA4 ook bij Alleen analyse laadt. De teksten dekken de timer- en klikacties en de aanvullende URL-verwerking onvoldoende. De ontwerpteksten vereisen afzonderlijk akkoord. [Beleidsvoorstel](BELEIDSVOORSTEL.md) |

## Website lokaal bekijken

Met Git, Node.js en Python 3 op uw computer:

```sh
git clone --branch feature/google-tracking-update https://github.com/ALKAVisuals/alkabouwadvies.git
cd alkabouwadvies
npm run build
python3 -m http.server 4173 --bind 127.0.0.1 --directory _site
```

Open [http://localhost:4173](http://localhost:4173). Met een bestaande checkout kunt u de projectbranch ophalen en op die branch `npm run build` uitvoeren. De pagina’s, dienstenkiezer, cookiebanner en voorkeuren zijn lokaal te bekijken. De drie meetloaders zijn uitgeschakeld op localhost. De statische server bevat geen Netlify Forms-backend. De formuliercontroles in stap 4 gebruikten lokaal gesimuleerde serverantwoorden.

## Hervatten in een nieuwe sessie

1. Verifieer de checkout, Git-status, actieve projectbranch, verwijzingen op GitHub en recente commits. Synchroniseer veilig en behoud bestaande lokale of externe wijzigingen.
2. Lees dit document, [PROGRESS.md](PROGRESS.md), [HANDOVER.md](HANDOVER.md), [CHANGELOG.md](CHANGELOG.md) en [TEST_RESULTS.md](TEST_RESULTS.md).
3. Controleer de benodigde toestemming en hervat de eerstvolgende openstaande werkzaamheid. Behoud de vastgelegde baseline en beperk de wijziging tot de vrijgegeven stap.
