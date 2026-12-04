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
