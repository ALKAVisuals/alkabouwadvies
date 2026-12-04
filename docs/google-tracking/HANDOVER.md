# Overdracht

- Laatste update **4 december 2026, 10.32 CET** (Europe/Amsterdam).
- Actieve branch `feature/google-tracking-update`.
- Baseline voor `main` en de gepubliceerde Netlify-versie `5d7ef561ade1ecd491758fcb8791cd12bfe334b8`.
- Laatst afgeronde deelwerkzaamheid: lokale nulmeting en centrale documentatie van stap 1.
- Huidige stap: stap 1 afronden met commit, veilige push en verificatie.

## Laatst uitgevoerd

De checkout kwam schoon vanaf de actuele `main`. Branch opgezet, 64 HTML-bronbestanden geclassificeerd, tracking en consentcode gelezen, Google-documentatie geverifieerd en productiebronnen vastgesteld. Gewijzigde bestanden staan in [CHANGELOG.md](CHANGELOG.md). De lokale build en alle 66 bestaande tests slaagden. Zie [TEST_RESULTS.md](TEST_RESULTS.md).

## Beslissingen en openstaande controles

- De actieve scope bestaat uit 31 sitemaproutes, inclusief acht blogartikelen. De 11 stedenpagina’s, 18 vervallen bronpagina’s, twee demo’s en twee technische bestanden zijn uitgesloten.
- De GTM-loader staat momenteel alleen op de homepage en kan eerder laden dan `privacy-consent.js`. De huidige installatiesnippet stemt overeen met de officiële GTM-instructie. Valideer de feitelijke laadvolgorde en requests in stap 2. Behandel de oude terugkoppeling van Google en het dashboard als context.
- Behoud GA4, Contentsquare, ChatGPT-attributie en de bestaande privacykeuzes. Houd `ad_personalization` op `denied`.
- Gebruik voor de directe documentatiepush `[skip netlify]`. GitHub Pages gebruikt `main` en het Netlify-productie-ID vóór push is `6aec9c6ca3f06a0ab4f681a2`. De connector toont geen volledige Netlify-branchinstellingen en GitHub blokkeerde inzage in webhooks.
- Commits: baseline `5d7ef561ade1ecd491758fcb8791cd12bfe334b8`. Eerste projectcommit gepland onder `docs: prepare Google tracking update [skip netlify]`.

## Eerstvolgende actie en toestemming

Verifieer na de documentatiepush de branch, bestanden en `main` op GitHub en controleer de huidige Netlify-publicatie. Rond stap 1 af in de voortgangsdocumentatie. Wacht vervolgens op instructie voordat stap 2 begint. Een concept-PR, een merge naar `main`, publicatie naar productie en een strategie die extra gegevens naar Google stuurt vereisen afzonderlijke toestemming.
