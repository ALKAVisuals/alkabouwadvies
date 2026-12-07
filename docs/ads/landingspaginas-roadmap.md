# TBA Google Ads 2027: roadmap landingspagina’s

**Status op 7 december 2026: plan, geen publicatie.** Werk op een aparte branch en voeg wijzigingen pas na beoordeling en expliciet akkoord samen met `main`. Deze roadmap legt de volgorde vast; er is nog geen nieuwe pagina gebouwd.

## Keuze

Maak één pagina per duidelijke klantvraag, niet per advertentie of zoekwoordvariant. Houd bouwkundig tekenwerk en hulp bij vergunningen herkenbaar gescheiden. Voor de eerste dakkapeltest is een eigen tekenpagina de voorkeursroute: de algemene pagina bedient meerdere actieve groepen en de bestaande dakkapelpagina heeft al verkeer voor vergunningbegeleiding.

## Pagina’s en prioriteit

| Prioriteit | Actieve campagne / groep | Bestemming en actie |
| --- | --- | --- |
| 1 — concept voorbereiden | Bouwtekeningen / Dakkapel | Nu [algemene bouwtekeningenpagina](https://technischbouwadvies.nl/bouwtekening-laten-maken.html). Voorstel: één nieuwe tekenpagina, `/bouwtekening-dakkapel.html`. Daarheen pas na akkoord alleen de actieve tekenadvertentie voor Dakkapel omzetten. |
| 2 — na de eerste beoordeling | Bouwtekeningen / Aanbouw / Uitbouw | Nu dezelfde algemene pagina. Later eerst beoordelen of de bestaande [Aanbouw / Uitbouw-pagina](https://technischbouwadvies.nl/aanbouw-uitbouw.html) het tekenaanbod kan verduidelijken zonder de vergunningroute te verstoren. Zo niet, één aparte tekenpagina voor beide termen samen. |
| Behouden | Bouwtekeningen / Algemeen | Algemene bouwtekeningenpagina houden. Geen aparte pagina per synoniem. |
| Behouden | Vergunningbegeleiding / Algemeen | [Omgevingsvergunning](https://technischbouwadvies.nl/omgevingsvergunning-aanvragen.html) behouden. |
| Behouden | Vergunningbegeleiding / Dakkapel | [Dakkapelvergunning](https://technischbouwadvies.nl/dakkapel.html) behouden. Niet vervangen door de tekenpagina. |
| Behouden | Vergunningbegeleiding / Aanbouw / Uitbouw | Bestaande Aanbouw / Uitbouw-pagina behouden zolang de vergunningroute daarop aansluit. Eén wijziging hier kan ook deze campagne raken. |

Andere diensten alleen toevoegen als zoekopdrachten en aanvragen een aparte klantvraag laten zien. Gepauzeerde onderdelen blijven ongemoeid.

## Bouwbrief: dakkapeltekeningen

- Kop: **Bouwtekening voor uw dakkapel laten maken**.
- Bovenaan in gewone taal: wat de klant ontvangt, de knop *Vraag een offerte voor uw dakkapel aan* en de vanafprijs alleen als **€250 incl. btw** daadwerkelijk geldt voor de omschreven scope. Beschrijf wat inbegrepen is volgens de offerte, bijvoorbeeld gevelaanzichten en een doorsnede. Constructieberekening en vergunningbegeleiding apart benoemen.
- Hergebruik het bestaande offerteformulier en selecteer **Dakkapel** vooraf. Hergebruik het bestaande tekenvoorbeeld als illustratie; noem het geen specifieke dakkapeltekening als het dat niet is. Geen privéklanttekeningen of persoonsgegevens publiceren; een echt klantvoorbeeld alleen met toestemming.
- Controleer de route op mobiel en desktop in een conceptomgeving: kop, prijs, knop, keuze in het formulier, leesbaarheid en cookiebanner. Geen echt testformulier versturen of productiemeting genereren om de knop te controleren.
- Laat bestaande pagina’s, websitebrede tracking, campagne-instellingen, budgetten en biedstrategie ongemoeid. Twee exacte doe-het-zelfuitsluitingen zijn een apart Ads-besluit: `[dakkapel zelf maken tekening]` en `[bouwtekening dakkapel zelf maken]`.

## Dienstenmenu: tegelijk met de nieuwe pagina

- **Bouwtekeningen:** vervang het bestaande menu-item “Dakkapel” door **“Dakkapel laten tekenen”** met als ondertekst “Bouwtekening voor uw dakkapel”. Verwijs naar de nieuwe tekenpagina zodra die bestaat. Voeg geen tweede dakkapelitem toe binnen Bouwtekeningen.
- **Vergunningen:** voeg **“Dakkapelvergunning”** toe, of maak een al passend item expliciet, met als ondertekst “Hulp bij uw vergunningsaanvraag”. Laat deze route naar de bestaande `/dakkapel.html` gaan.
- Pas de gedeelde navigatie in `site-header.js` aan, niet losse menu’s per pagina. Controleer het menu op desktop en mobiel, de dienstaantallen, de exacte bestemmingen en eventuele gelijknamige links in de footer. De bestaande offerteknoppen blijven werken.
- Neem de menuwijziging mee in dezelfde websiteversie als de nieuwe pagina, zodat er geen link naar een niet-bestaande pagina verschijnt. Publiceer of merge niet zonder expliciet akkoord. Dit wijzigt geen bestemmingen in Google Ads; die worden afzonderlijk omgezet na akkoord.

## Nulmeting en evaluatie

Google Ads, 8 september t/m 6 december 2026: `dakkapel tekening` **4/10**, 70 kliks; `bouwtekening dakkapel` **5/10**, 25 kliks. Bij beide is de ervaring op de landingspagina ondergemiddeld. Samen: 95 kliks en €190,89; hele dakkapelgroep: 101 kliks en €223,31. Netlify bevat twee echte dakkapelaanvragen. Voor de analyse nemen we aan dat die via Ads kwamen, maar de advertentiegroep en het zoekwoord zijn niet vastgesteld; geen kosten per aanvraag voor deze groep rapporteren op basis van die aanname.

Na goedgekeurde livegang: datum en oude/nieuwe URL noteren, na 1–2 weken een eerste controle en rond 4 weken vergelijken als er voldoende nieuwe vertoningen zijn. Volg eerst *Ervaring op landingspagina*, daarnaast kwaliteitsscore, kliks, kosten en echte dakkapelaanvragen. Richting 7/10 als mijlpaal, 10/10 als ambitie, geen garantie. Trek bij weinig data geen conclusies uit een losse score of aanvraag.

Bron: [Google Ads: kwaliteitsscore en landingspagina-ervaring](https://support.google.com/google-ads/answer/13738235?hl=nl).
