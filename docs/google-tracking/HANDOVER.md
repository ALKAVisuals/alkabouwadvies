# Overdracht

- Laatste update **4 december 2026, 10.35 CET** (Europe/Amsterdam).
- Actieve branch `feature/google-tracking-update`.
- Baseline voor `main` en de gepubliceerde Netlify-versie `5d7ef561ade1ecd491758fcb8791cd12bfe334b8`.
- Laatste afgeronde stap — stap 1, voorbereiding en projectbranch.
- Huidige status — stap 2 wacht op instructie van de opdrachtgever.

## Laatst uitgevoerd

De checkout kwam schoon vanaf de actuele `main`. Branch opgezet, 64 HTML-bronbestanden geclassificeerd, tracking en consentcode gelezen, Google-documentatie geverifieerd en productiebronnen vastgesteld. Gewijzigde bestanden staan in [CHANGELOG.md](CHANGELOG.md). De lokale build en alle 66 bestaande tests slaagden. GitHub toont de voorbereidingscommit en alle vijf documenten. De referentie van `main` en de gepubliceerde Netlify-deploy kwamen na de push overeen met de uitgangswaarden. Zie [TEST_RESULTS.md](TEST_RESULTS.md).

## Beslissingen en openstaande controles

- De actieve scope bestaat uit 31 sitemaproutes, inclusief acht blogartikelen. De 11 stedenpagina’s, 18 vervallen bronpagina’s, twee demo’s en twee technische bestanden zijn uitgesloten.
- De GTM-loader staat momenteel alleen op de homepage en kan eerder laden dan `privacy-consent.js`. De huidige installatiesnippet stemt overeen met de officiële GTM-instructie. Valideer de feitelijke laadvolgorde en requests in stap 2. Behandel de oude terugkoppeling van Google en het dashboard als context.
- Behoud GA4, Contentsquare, ChatGPT-attributie en de bestaande privacykeuzes. Houd `ad_personalization` op `denied`.
- De directe documentatiepush gebruikte `[skip netlify]`. GitHub Pages gebruikt `main` en het Netlify-productie-ID vóór en na die push is `6aec9c6ca3f06a0ab4f681a2`. De connector toont geen volledige Netlify-branchinstellingen en GitHub blokkeerde inzage in webhooks.
- Commits — baseline `5d7ef561ade1ecd491758fcb8791cd12bfe334b8`, voorbereidingscommit [`e120774`](https://github.com/ALKAVisuals/alkabouwadvies/commit/e12077401d9c6ed29f37e19066fe9ac4d8e64b78) en verificatiecommit `docs: record GitHub and deployment verification [skip netlify]`.

## Eerstvolgende actie en toestemming

Wacht op instructie voor stap 2. Controleer en synchroniseer daarna de projectbranch. Verifieer in een geïsoleerde lokale build hoe de homepagecontainer en de standaardtoestemming worden geladen. Gebruik die uitkomst om te bepalen waar de container voor de 31 routes kan worden opgenomen zonder uitgesloten pagina’s te raken. Een concept-PR, een merge naar `main`, publicatie naar productie en een strategie die extra gegevens naar Google stuurt vereisen afzonderlijke toestemming.
