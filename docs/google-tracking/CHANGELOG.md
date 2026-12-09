# Wijzigingen

## 4 december 2026 · Stap 1

Commit [`e120774`](https://github.com/ALKAVisuals/alkabouwadvies/commit/e12077401d9c6ed29f37e19066fe9ac4d8e64b78) op `feature/google-tracking-update`.

| Bestand | Wijziging en reden |
| --- | --- |
| `README.md` | Leg projectdoel, reikwijdte, inventaris, werkafspraken, trackinglocaties, Google-bronnen en hervatinstructies centraal vast. Gebruik sitemap en redirects als bron voor actieve pagina’s. |
| `PROGRESS.md` | Registreer de vijf stappen, deelwerkzaamheden, statussen en toestemming voor vervolgwerk. |
| `CHANGELOG.md` | Leg de documentatiewijzigingen en ontwerpkeuzes vast. |
| `TEST_RESULTS.md` | Registreer de nulmeting, beschikbare deploymentcontroles en nog uit te voeren validaties. |
| `HANDOVER.md` | Leg de precieze uitgangspositie en de eerstvolgende actie voor een volgende sessie vast. |

De documentatiemap blijft buiten het Netlify-buildresultaat via de bestaande lijst van te publiceren bestanden.

## 4 december 2026 · Verificatie van stap 1

Commit `docs: record GitHub and deployment verification [skip netlify]`.

| Bestand | Wijziging en reden |
| --- | --- |
| `PROGRESS.md` | Rond stap 1 af op basis van de geverifieerde push. |
| `TEST_RESULTS.md` | Registreer de feitelijke resultaten van GitHub, Netlify en de documentatiecontrole. |
| `HANDOVER.md` | Noteer de gepushte commit en leg vast dat stap 2 op instructie wacht. |
| `CHANGELOG.md` | Koppel de voorbereidingscommit en deze verificatiewijzigingen aan het project. |

## 4 december 2026 · Stap 2

Commit [`6181a99`](https://github.com/ALKAVisuals/alkabouwadvies/commit/6181a99ece675b359b9e7345e1f2a44465357660) op `feature/google-tracking-update`.

| Bestand | Wijziging en reden |
| --- | --- |
| `index.html` | Verwijder de losse homesnippet zodat de homepage hetzelfde laadpad gebruikt als de overige reguliere pagina’s. |
| `scripts/build-site.mjs` | Voeg het container-ID toe aan de bestaande consentscript-tag van de sitemaproutes. |
| `privacy-consent.js` | Laad GTM op de productiehosts na advertentietoestemming. Zet eerst de bestaande consent-update en Google-initialisatie klaar. Herlaad bij intrekking naar Alleen analyse als de container al actief was. |
| `tests/public-build.test.mjs`, `tests/privacy-consent.test.mjs` | Controleer de enkele buildmarkering per sitemaproute en de afwezigheid van een statische GTM-loader. Actualiseer de checks op de hergebruikte GA4-initialisatie en consentscript-tag. |
| Projectdocumentatie | Leg reikwijdte, testbewijs, risico’s vóór livegang en overdracht vast. |

## 4 december 2026 · Verificatie van stap 2

Commit `docs: record step two verification [skip netlify]`. De voortgang, overdracht en testresultaten bevatten de verificatie van de implementatiecommit op GitHub en de vergelijking met de eerder gepubliceerde versie.

## 4 december 2026 · Stap 3

Commit [`79e7a11`](https://github.com/ALKAVisuals/alkabouwadvies/commit/79e7a1100db4d0ab060048457dec2af104e15ae2) op `feature/google-tracking-update`.

| Onderdeel | Wijziging en reden |
| --- | --- |
| `privacy-consent.js` | Houd `ad_user_data` en `ad_personalization` op `denied`. Respecteer geldige opgeslagen keuzes en wijs ongeldige, verlopen of toekomstige data af. Voer intrekking ook uit in andere geopende tabbladen met ruimere toestemming en wis de lokale Google Ads-cookievarianten. Toon de huidige keuze en ondersteun Sluiten, Escape en focusteruggave. |
| `privacy-consent.css`, `scripts/build-site.mjs` | Behoud zwart-goud, gebruik bestaande kleurvariabelen en Inter, geef de drie acties gelijke afmetingen en maak de banner compacter op kleinere schermen. Reserveer ruimte om onderliggende bediening bereikbaar te houden en geef het geopende mobiele menu voorrang. |
| `site-header.js` | Werk de zwevende acties direct bij bij openen en sluiten, ook bij Escape. |
| `tests/privacy-consent.test.mjs`, `tests/public-build.test.mjs` | Werk de controles bij voor geweigerde toestemming voor advertentiegegevens, validatie van opslag en de bestaande huisstijl. |
| Projectdocumentatie en screenshots | Leg de resultaten, de verschillen met de cookie- en privacyverklaring en de openstaande livegangcontroles vast. |

## 4 december 2026 · Verificatie van stap 3

Commit `docs: record step three verification [skip netlify]`. De voortgang, overdracht en testresultaten bevatten de verificatie van de implementatie, screenshots en productieversie.

## 4 december 2026 · Stap 4

Commit [`591bc0e`](https://github.com/ALKAVisuals/alkabouwadvies/commit/591bc0e5d66f2586e809ea4b07128a0d1b0e0d53) op `feature/google-tracking-update`.

| Onderdeel | Wijziging en reden |
| --- | --- |
| `README.md` | Voeg uitvoerbare instructies toe om de branch lokaal te beoordelen. |
| `TEST_RESULTS.md` | Leg eindtests, afgevangen requests, de alleen-lezen Ads-controle en openstaande livegangbeslissingen vast. |
| `PROGRESS.md` en `HANDOVER.md` | Registreer de gecontroleerde scope, de onbevestigde bestemmingsmeting en de overdracht naar stap 5. |
| `CHANGELOG.md` | Leg de documentatiewijzigingen vast. Na hertest van de alternatieve laadvolgorde is de bestaande websitecode behouden. |

## 4 december 2026 · Verificatie van stap 4

Commit `docs: record step four verification [skip netlify]`. De voortgang, overdracht en testresultaten bevatten de verificatie van de vijf documenten op GitHub en de vergelijking met de eerder gepubliceerde versie.

## 4 december 2026 · Stap 5, analyse en beleidsvoorstel

Commit [`d903216`](https://github.com/ALKAVisuals/alkabouwadvies/commit/d90321666a41cfb0f657b00ca669ab2ad33e7ad4). Leg de onderzochte laadvarianten, de privacygrens en het concrete [beleidstekstvoorstel](BELEIDSVOORSTEL.md) vast voor beoordeling.

## 4 december 2026 · Stap 5, URL-minimalisatie

Commit [`8a3e58a`](https://github.com/ALKAVisuals/alkabouwadvies/commit/8a3e58aca6cc17ef156b5e2b04e2e31b84ce360a).

| Onderdeel | Wijziging en reden |
| --- | --- |
| `privacy-consent.js` | Stel de gefilterde pagina-URL via de gedeelde Google-tagparameter in. Neem alleen bij advertentietoestemming geldige `gclid`, `gbraid` en `wbraid` op. Herbereken de parameter bij wijzigingen en verwijder klik-ID’s bij volledige intrekking. Het browseradres en de bestaande meetbestemmingen blijven gelijk. |
| `tests/privacy-consent.test.mjs` | Actualiseer de bestaande check voor de consentgebonden URL-parameter en volledige intrekking. |
| `PROGRESS.md` en `HANDOVER.md` | Leg uitvoering en grenzen van de correctie vast. |

## 4 december 2026 · Stap 5, eindcontrole en rollback

Commit [`0fa1955`](https://github.com/ALKAVisuals/alkabouwadvies/commit/0fa1955c4c6cbfdfc88d6e7552e57bd5472ade2a). Leg testresultaten, behouden instellingen, openstaande verificaties, livegangbeoordeling, lokaal bekijken en rollback vast.

## 4 december 2026 · Verificatie van stap 5

Commit `docs: verify final project branch and production reference [skip netlify]`. Leg de GitHub-verificatie van de projectcommits en de ongewijzigde Netlify-productiereferentie vast.

## 4 december 2026 · Stap 6.1, geïsoleerde testopstelling

Start stap 6 vanaf `add12c5`. Registreer de lokale testisolatie, de ontbrekende toegang tot gescheiden GTM- en meetbestemmingen, en de instructies voor hervatten. Deze commit bevat uitsluitend projectdocumentatie.

## 4 december 2026 · Stap 6.2, GA4-laadvarianten

Leg de proeven met GTM als eerste loader, seriële initialisatie bij wijziging van consent en terugval bij foutrespons vast. De laadvariant is lokaal beproefd. De websitecode bevat nog de eerdere loaders omdat behoud van alle native Ads-paden niet is aangetoond.

## 4 december 2026 · Stap 6.3, URL en gebruikersgegevens

Documenteer de initiator van `/ccm/collect`, het aparte Ads-klik-ID-veld bij Alleen analyse en de resultaten van de geteste redactiemogelijkheden. De websitecode en de verklaringsteksten zijn niet gewijzigd.

## 4 december 2026 · Stap 6.4, technische conversiecontrole

Leg het onderscheid vast tussen website-events, afgevangen Ads-verzoeken en conversies bij de bestemmingen. Bestaande conversieacties, importen en accountinstellingen zijn behouden.

## 4 december 2026 · Stap 6.5, eindcontrole en overdracht

Leg de geslaagde regressie, de actuele beleidsafwijkingen en de resterende blokkades vast. Documenteer de testmiddelen die de beheerder kan aanmaken of aanwijzen om de volgende sessie direct te laten hervatten.

## 4 december 2026 · Afbakening en overdracht aan Google

Leg het besluit vast om de oorspronkelijke scope aan te houden en verder onderzoek te pauzeren. Vervang de eerdere route via afzonderlijke testmiddelen door de bespreekpunten voor de Google-contactpersoon. Documenteer welke zuiver visuele bannerwijzigingen afzonderlijk in aanmerking komen voor publicatie en welke onderdelen op bevestiging en akkoord wachten.

## 4 december 2026 · Stap 7, klik-ID-redactie en beoordeling

Voeg `ads_data_redaction` toe bij Alleen analyse en intrekking. Herstel de gefilterde locatie met toegestane klik-ID’s pas na de advertentieconsent-update. Leg de gerichte tests, resterende blokkades, afzonderlijke publicatie en voorgestelde Google-instellingen vast.

## 4 december 2026 · Draaiboek scheiding GA4 en Ads

Leg de openbare bestemming- en triggercontrole, uitvoeringsstappen binnen bestaande tags, het productierisico en het terugdraaipad vast. Deze wijziging bestaat uit projectdocumentatie.

## 4 december 2026 · Stap B, banner en definitieve beleidsteksten

Verduidelijk het beperkte signaal naar de gekoppelde Ads-bestemming in de banner en koppel de toelichting aan de dialoog. Behoud de drie keuzes en de huisstijl. Laat een eerste weigering op dezelfde pagina afhandelen. Filter de verwijzende URL in de meegegeven Google-parameter. Werk cookie- en privacyverklaring bij voor goedkeuring en leg het besluit over de bestaande Google-configuratie vast.

## 4 december 2026 · Eindbeoordeling URL en Consent Mode

Leg vast dat GA4 beschikbaar blijft bij Alleen analyse. Maak onderscheid tussen een gedocumenteerd cookieloos signaal en een aantoonbare overdracht van ongewenste gegevens. Beoordeel de bestaande URL-proeven opnieuw en noteer de uitrolstatus. Alleen de projectdocumentatie is bijgewerkt.

## 4 december 2026 · Stap C, Google-verwijzing en publicatievoorbereiding

Voeg de officiële Nederlandstalige verwijzing over gegevensgebruik op partnerwebsites toe aan het cookiebeleid en de privacyverklaring. Gebruik de bestaande bannerlink naar het cookiebeleid. Leg de volledige regressietest, gerichte browsercontroles en de productie- en rollbackbaseline vast.

## 9 december 2026 · Samenvoeging met actuele main

Neem de 79 nieuwe commits tot en met `ddfbaac` op in de projectbranch. Behoud reviewassets, navigatie, offerteknoppen en beide nieuwe tekenpagina’s naast de consentgestuurde tracking uit stap C. Actualiseer de sitemapinventaris, testresultaten en rollback naar de huidige productieversie.

## 9 december 2026 · Stap E en F, productie-uitrol

Publiceer de goedgekeurde trackingrelease als squashcommit `5550ac0` via de normale productiebuild van Netlify. Leg deploy `6b19549abbdc479f000876bd`, de live controles en de nog te bevestigen metingen vast. De verslaglegging is bijgewerkt op de projectbranch.
