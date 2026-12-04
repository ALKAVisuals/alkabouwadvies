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

6. **Resterende technische blokkades** — de lokale proeven zijn afgerond. Bespreek de open punten met de contactpersoon bij Google binnen de bestaande inrichting. Vervolg wacht op goedkeuring.

## Werkafspraken

- Werk uitsluitend op de projectbranch. Behoud het werk van anderen. Commit elke afgeronde logische stap en push alleen naar de projectbranch zodra het deployeffect is gecontroleerd. Verifieer de gepushte commit en bestanden op GitHub.
- Laat `main` en productie onder expliciete goedkeuring vallen. Gebruik tijdens tests synthetische gegevens en voorkom echte klantaanvragen en productieconversies.
- Behoud de bestaande GA4-tag `G-3LX2KFD76S`, Contentsquare-tag `75e1b0df2acc7`, ChatGPT Ads-attributie, formulieren, dienstenkiezer, prijzen, SEO, paginateksten en overige functionaliteit. Houd Google Ads-campagnes, budgetten, biedstrategieën, conversieacties en de live GTM-configuratie buiten de wijzigingen.
- Zorg dat toestemmingswaarden beschikbaar zijn voordat relevante tags actief worden en geef keuzes door. Behoud de privacyvriendelijke standaard `denied` voor optionele tracking en houd `ad_personalization` op `denied`. Een strategie die extra gegevens aan Google doorgeeft vereist voorafgaande toestemming. Consent Mode is één technische maatregel. Leg resterende privacyvragen vast.
- Hergebruik de stijl en componenten van de site. Houd de banner compact en toegankelijk, met gelijkwaardige keuzes en een duidelijke route terug naar instellingen. Gebruik geen betaalde banner of onnodige scripts en afhankelijkheden.
- Houd wijzigingen klein en terugdraaibaar. Werk na iedere deelwerkzaamheid [PROGRESS.md](PROGRESS.md), [HANDOVER.md](HANDOVER.md) en de relevante andere bestanden bij. Noteer feitelijke testresultaten en blokkades.

## Paginabereik op de referentiecommit

De inventarisatie combineert `git ls-files '*.html'`, `sitemap.xml`, `_redirects`, de paginaverzamelingen in `site-header.js` en uitvoer van `npm run build`.

| Categorie | Bronbestanden | Scope |
| --- | ---: | --- |
| Actieve reguliere pagina’s | 31 | Opnemen, inclusief homepage en acht blogartikelen |
| Stedenpagina’s | 11 | Uitsluiten |
| Vervallen pagina’s | 18 | Uitsluiten, inclusief één doorverwijzende pagina buiten `Vervallen/` |
| Demopagina’s | 2 | Uitsluiten |
| Technische pagina’s | 2 | Uitsluiten |
| **Totaal** | **64** | |

Alle 31 reguliere pagina’s staan in de sitemap. De Netlify-build bevat deze pagina’s, `404.html` en `netlify-forms.html`. Het buildbericht telt 32 pagina’s omdat de formulierdefinitie als extra platformbestand wordt gekopieerd.

### Actieve reguliere pagina’s

| Groep | Bestanden |
| --- | --- |
| Homepage en overige pagina’s (7) | `index.html`, `contact.html`, `over-ons.html`, `algemene-voorwaarden.html`, `cookiebeleid.html`, `privacybeleid.html`, `blog.html` |
| Diensten (16) | `3d-visualisaties-vloerplannen.html`, `aanbouw-uitbouw.html`, `bed-breakfast.html`, `bijgebouw.html`, `bouwkundig-advies.html`, `bouwtekening-digitaliseren.html`, `bouwtekening-laten-maken.html`, `carport-vergunning.html`, `constructieberekening.html`, `dakkapel.html`, `dakopbouw-vergunningen.html`, `erker.html`, `kozijnen-vervangen-vergunning.html`, `mantelzorg.html`, `nokverhoging.html`, `omgevingsvergunning-aanvragen.html` |
| Blogartikelen (8) | `blog/aanbouw-zonder-vergunning-2026.html`, `blog/bestemmingsplan-uitgelegd-2026.html`, `blog/bouwtekening-checklist-2026.html`, `blog/dakkapel-plaatsen-2026.html`, `blog/mantelzorgwoning-bouwen-2026.html`, `blog/nokverhoging-dakopbouw-2026.html`, `blog/omgevingsvergunning-aanvragen-2026.html`, `blog/omgevingswet-2024-complete-gids.html` |

### Uitgesloten pagina’s

- Steden (11) — `amsterdam.html`, `apeldoorn.html`, `arnhem.html`, `breda.html`, `den-haag.html`, `eindhoven.html`, `groningen.html`, `nijmegen.html`, `rotterdam.html`, `tilburg.html`, `utrecht.html`.
- Vervallen (18) — de 17 HTML-bestanden onder `Vervallen/` en `aankoopadvies.html`. `_redirects` stuurt de laatste route permanent door naar de homepage.
- Demo (2) — `demo-city-reference.html`, `democity.html`.
- Technisch (2) — `404.html`, `netlify-forms.html`.

## Bestaande tracking en consent

| Onderdeel | Huidige implementatie |
| --- | --- |
| GTM | De Netlify-build geeft `GTM-P467L5JC` door aan het uitgestelde consentscript in de `head` van de 31 sitemaproutes. `privacy-consent.js` laadt de officiële asynchrone container-URL eenmaal per document op de productiehosts, zodra Analyse + conversiemeting is gekozen. De bestaande `dataLayer` bevat dan de consent-default, de update en de Google-initialisatie. De oude losse homesnippet is verwijderd. [Google GTM-installatie](https://support.google.com/tagmanager/answer/14847097?hl=en), [Consent Mode basisimplementatie](https://developers.google.com/tag-platform/security/concepts/consent-mode#basic-consent-mode) |
| Cookietoestemming | `scripts/build-site.mjs` voegt bestaande bannermarkup en consentassets toe aan de 31 actieve pagina’s. `privacy-consent.js` beheert de keuzes, openingsknop, opslag en intrekking. `privacy-consent.css` bevat de vormgeving. `site-header.js` heeft een terugvalpad voor het consentscript en sluit bekende steden, demo’s en `404.html` uit. |
| Consent Mode | In `privacy-consent.js` starten `analytics_storage`, `ad_storage`, `ad_user_data` en `ad_personalization` op `denied`. De keuze bepaalt `analytics_storage` en `ad_storage`. `ad_user_data` en `ad_personalization` blijven bij elke keuze `denied`. Google beschrijft afzonderlijke interfaces voor websitecode met `gtag.js` en consenttemplates binnen GTM. [Consent voor websites](https://developers.google.com/tag-platform/security/guides/consent), [Consent-initialisatie in GTM](https://support.google.com/tagmanager/answer/10718549) |
| GA4 en Contentsquare | `privacy-consent.js` laadt ze na analysetoestemming op de twee productiehostnamen. Het bestaande `generate_lead`-pad vereist ook advertentietoestemming en een succesvol toegestaan formulier. |
| ChatGPT Ads | `site-header.js` laadt `chatgpt-attribution.js` binnen de bestaande scope. De repo beschrijft de bestaande campagneherkomst in [CHATGPT_ADS_TRACKING_REVIEW.md](../CHATGPT_ADS_TRACKING_REVIEW.md). |

GTM, GA4 en Contentsquare laden alleen op de twee productiehostnamen. GA4 en Contentsquare vereisen analysetoestemming. GTM vereist ook advertentietoestemming. Bij teruggaan naar Alleen analyse herlaadt de site als GTM op de pagina al actief was, zodat de nieuwe pagina zonder de Ads-container begint. De keuze Weigeren trekt alle meettoestemming in. Een intrekking werkt ook door in andere geopende tabbladen met een ruimere toestemming.

Gebruik bij browsertests netwerkblokkering of synthetische netwerkantwoorden om productiemetingen te voorkomen. Vóór productie blijft controle nodig op de bestaande Ads-triggers en verwerking van gebruikersgegevens in de gepubliceerde GTM-container. Zie [TEST_RESULTS.md](TEST_RESULTS.md) voor het testbewijs, de screenshots en de afwegingen vóór productie.

## Beoordeling voor livegang

**De volledige trackingrelease wacht op beoordeling door Google en goedkeuring.** De opdracht blijft beperkt tot de bestaande Google-tag op de 31 reguliere pagina’s, de cookiebanner en Consent Mode V2. De 33 overige HTML-paden blijven buiten de scope. Behoud de zwart-gouden Inter-huisstijl, GA4, Contentsquare, ChatGPT Ads-attributie en alle bestaande Ads-conversies en instellingen. De keuze is gemaakt om binnen de bestaande Google-inrichting te blijven. Nieuwe onderzoeken en tests zijn gepauzeerd. [Overdracht](HANDOVER.md#stap-6--hervatpunt)

### Bespreekpunten voor Google

1. **Eén GA4-initialisatie.** De directe GA4-loader en GTM kunnen bij een vertraagde respons beide `gtag.js` voor hetzelfde meet-ID aanvragen. Welke ondersteunde laadvolgorde werkt binnen de bestaande inrichting bij Alleen analyse, de overstap naar conversiemeting en GTM-uitval, met behoud van de native Ads-tags? De lokale variant met één bibliotheekaanvraag bevestigde die native tags onvoldoende reproduceerbaar.
2. **URL’s, klik-ID’s en gebruikersgegevens.** Het aanvullende `/ccm/collect`-verzoek gebruikte na conversietoestemming soms de onbewerkte URL, buiten de gefilterde `page_location`. Bij Alleen analyse verscheen via de Ads-bestemming in de directe GA4-tag een afzonderlijke `gclid`. Welke bestaande taginstelling bepaalt die velden? Hoe blijven `gclid`, `gbraid` en `wbraid` beperkt tot de toepasselijke toestemming? Welke werking hebben automatische herkenning en de `user_data`-koppeling met `ad_user_data` en `ad_personalization` op `denied`?
3. **Ontvangst en technische dubbeltelling.** De browserproeven zagen één website-leadevent per geslaagde test-POST. Bij de synthetische offerte waren de native Ads-route en de GA4-route beide zichtbaar. Kan Google in de bestaande inrichting bevestigen hoe ontvangst, toerekening en eventuele technische dubbeltelling per conversieactie vast te stellen zijn? Behoud de 60-secondenactie, telefoon- en e-mailklikken, contact- en offerteaanvragen, native conversies, GA4-imports en primaire/secundaire instellingen. De twee browserpaden tonen op zichzelf geen dubbeltelling in Ads.

[Observaties uit stap 6](TEST_RESULTS.md#stap-6--resterende-technische-blokkades)

### Afzonderlijke publicatie

| Onderdeel | Publicatiestatus |
| --- | --- |
| Zuiver visuele banner-CSS | Afzonderlijk publiceerbaar na akkoord als de wijziging beperkt blijft tot stijlregels zoals zwart-goud, Inter en de gelijke visuele opmaak van de knoppen. De bestaande commit `79e7a11` combineert vormgeving en consentgedrag. Een afzonderlijke visuele wijziging moet eerst uit die commit worden afgebakend. |
| Google-tag op 31 routes en de consentkoppeling | Wacht op bevestiging van laadvolgorde, URL- en gegevensverwerking en behoud van conversies. Dit omvat wijzigingen aan taginitialisatie, consentwaarden, laden of blokkeren van tags en intrekking. |
| Bannertekst, cookie- en privacyverklaring | Het voorstel wacht op bevestiging van het feitelijke meetgedrag en afzonderlijk akkoord op de tekst. [Beleidsvoorstel](BELEIDSVOORSTEL.md) |

### Terugdraaien

De actieve Netlify-versie draait op de ongewijzigde productiebranch. Er is nu geen productieversie van deze projectbranch om terug te draaien. Draai uitsluitend de URL-codewijziging [`8a3e58a`](https://github.com/ALKAVisuals/alkabouwadvies/commit/8a3e58aca6cc17ef156b5e2b04e2e31b84ce360a) terug op `feature/google-tracking-update` als deze bij beoordeling moet vervallen. Gebruik een revert-commit met deployskip en behoud de commitgeschiedenis.

```sh
git switch feature/google-tracking-update
git diff 8a3e58aca6cc17ef156b5e2b04e2e31b84ce360a^ 8a3e58aca6cc17ef156b5e2b04e2e31b84ce360a -- privacy-consent.js tests/privacy-consent.test.mjs | git apply --reverse --check
git diff 8a3e58aca6cc17ef156b5e2b04e2e31b84ce360a^ 8a3e58aca6cc17ef156b5e2b04e2e31b84ce360a -- privacy-consent.js tests/privacy-consent.test.mjs | git apply --reverse
git add -- privacy-consent.js tests/privacy-consent.test.mjs
git commit -m 'revert: restore previous Google page location [skip netlify]'
npm run build
npm test
```

Controleer de diff. Als de controle aangeeft dat latere codewijzigingen raken aan deze patch, pas de inverse patch dan gericht aan. De projectdocumentatie blijft beschikbaar voor het besluitenlog. Push een revert pas na opdracht naar de projectbranch. Een latere productie-rollback vereist afzonderlijke toestemming en vertrekt van de daadwerkelijk gepubliceerde commit en de bijbehorende Netlify-deploy. Deze stap heeft geen live Ads- of GTM-configuratie om terug te draaien.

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
