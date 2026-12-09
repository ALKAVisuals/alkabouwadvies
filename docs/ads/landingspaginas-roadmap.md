# TBA Google Ads 2027: roadmap landingspagina’s

**Status op 7 december 2026: plan, geen publicatie.** Werk op een aparte branch. Voor deze roadmap zijn twee merges naar `main` gepland, elk na aparte beoordeling en expliciet akkoord. Deze roadmap legt de volgorde vast; er is nog geen nieuwe pagina gebouwd.

## Hercontrole na livegang · 8 december 2026

- De drie gepubliceerde pagina’s zijn visueel en functioneel herbekeken. Alle 25 opgevraagde afbeeldingsvarianten laadden. Het verschil met de privépreviews is inhoudelijk: Algemeen en Aanbouw/Uitbouw combineren schematische vergelijkingen met een generiek tekenblad; Dakkapel toont een vereenvoudigd gevelvoorbeeld. De echte klanttekeningen zijn niet geplaatst. Voor een volgende publicatie eerst per pagina de juiste bron, uitsnede en publiceerbare versie kiezen. Geen privébestanden in de repo of online.
- Reproduceerbaar: Algemeen had geen automatische reviewwissel; Dakkapel en Aanbouw/Uitbouw konden op mobiel een kaart boven het zicht van de gebruiker wijzigen. Op alle drie stuurde de offerteknop in de header via de link **zonder .html** naar de contactpagina, in plaats van naar het eigen formulier.
- Conceptcorrecties: één reviewmechanisme met drie startkaarten op desktop en één zichtbare review tegelijk op mobiel, pauze/handmatige wissel en respect voor minder beweging; navigatie ondersteunt de URL met en zonder .html; dubbele tekenbladweergave bij stap 2 op Algemeen verwijderd; Netlify-dienstveld gecorrigeerd.
- Geen nieuwe live uitrol, Ads-wijziging of nieuwe inzending in Netlify. De eerdere toestemming voor de losse correctie is niet gebruikt. Eerst beeldkeuze in een afgeschermde preview afstemmen en daarna één gezamenlijke correctie ter goedkeuring voorleggen. GA4/Google Ads-attributie is afzonderlijk nog niet aangetoond.

### Beeldvoorstel voor de gezamenlijke preview

- **Algemeen:** één openbaar technisch tekenblad, in de opening. Stap 1 houdt de schematische vergelijking en varianten; stap 2 laat zien wat de klant ontvangt, zonder het openingsbeeld te herhalen.
- **Dakkapel:** schematische bestaande gevel zonder dakkapel en dezelfde gevel met dakkapel. Zelfde schaal, uitsnede, grondlijn en neutrale arcering aan de burenzijde. De werkelijke klantvergelijking is een privé-referentie, geen openbare illustratie.
- **Aanbouw/Uitbouw:** de vergelijking van de begane grond en het voorbeeldblad bij oplevering tonen één doorlopend fictief voorbeeld. Het blad toont een achtergevel en dwarsdoorsnede met uitbreiding in goud en vervangt het generieke tekenblad van een ander project. Geen constructieberekening of werktekening.
- Testbranch bevat alleen schematische of al openbare beelden. Privé-referenties zijn alleen opgenomen in het afzonderlijke vergelijkingsbestand voor de eigenaar, niet in de website, repo of online preview. Geen akkoord gevraagd of gegeven voor een nieuwe productie-uitrol.


### SEO-nulmeting en vervolg · 8 december 2026

- De **33 live sitemap-URL’s** gaven HTTP 200. Elk document had één unieke titel en metabeschrijving, een viewport en een canonical die met de sitemap overeenkomt. Geen noindex gevonden. Dit is een technische controle, geen bewijs van Googles indexering.
- **Testbranch:** twee beschrijvende links in de hoofdtekst van Algemeen naar de gespecialiseerde tekenpagina’s. De mobiele snelnavigatie heeft een semantische rol gekregen na een Lighthouse-toegankelijkheidsmelding. Geen wijziging aan tracking, Ads, budgetten, canonicals of vergunningpagina’s.
- **Mobiele Lighthouse-meting:** SEO 100/100 op de drie tekenpagina’s in de lokale testbuild. Lighthouse meet geautomatiseerde controles, niet inhoudskwaliteit, zoekposities, indexering of conversies. De meting op het openbare domein kon vanuit de testbrowser niet worden voltooid; de scores zijn dus geen productiemeting.
- **Vervolg na akkoord en uitrol:** verifieer de drie canonieke URL’s in Google Search Console en meet ze opnieuw op het openbare domein. Controleer mobiel op grootste-zichtbare-element-laadtijd en beeldgewicht. Houd het tekenwerk en de vergunningservice gescheiden: scherp de titel van de bestaande Aanbouw/Uitbouw-vergunningpagina aan in de tweede uitrol. Breid Lighthouse daarna per belangrijk paginatype uit en prioriteer organische vertoningen, klikken en echte aanvragen boven alleen een hoge testscore.


### Gezamenlijke correctie gepubliceerd · 8 december 2026

- De drie bouwtekeningpagina’s zijn samen hersteld op `main` via commit `b33bffc8bdf7b39f0f12c44ed108c1efa785e5ed`; Netlify-publicatie om 16:28 CET. Build met 95 geslaagde tests. Publieke HTML, reviews-script, snelnavigatie, formulierdienstveld en sitemap gecontroleerd. De productiecheck verstuurde geen nieuw formulier; ontvangst van het gecorrigeerde veld in Netlify en werkelijke Ads-attributie zijn nog niet afzonderlijk bevestigd.
- Search Console-nulmeting: Algemeen geïndexeerd op de eigen URL, laatst bezocht 19 november. Dakkapel en Aanbouw/Uitbouw waren aanvankelijk onbekend bij Google; de sitemap was voor het laatst gelezen op 4 december. Google bevestigde op 8 december rond 16:29 CET dat beide nieuwe URL’s bereikbaar en indexeerbaar zijn. Beide verzoeken kwamen in de prioriteitswachtrij. Een verzoek is geen bevestiging van indexering.
- Geen wijzigingen in Google Ads, vergunningpagina’s, trackingconfiguratie of klantdocumenten. De vergunninguitrol blijft afzonderlijk.


### Herstel van de afgesproken voorbeeldbeelden

- Algemeen gebruikt in de ontwerpkaart de afgesproken archiefplattegrond, het echte voorkeursontwerp en vier onderzochte varianten. De bestaande vergroting blijft werken.
- Dakkapel toont uitsneden uit de afgesproken eerste projectversie: bestaande dakkapel en het bredere ontwerp, met gelijke uitsnede, zichtbare grondlijn en burenzijde.
- Aanbouw/Uitbouw gebruikt bij oplevering weer het eerder openbare technische tekenblad als duidelijk gelabeld afzonderlijk voorbeeld, niet als document bij de schematische plattegrond erboven.
- Alleen plaatsingsbestanden zonder namen, adressen, titelblokken en afbeeldingsmetadata. De bron-PDF’s en privépreviews blijven buiten de publieke bestanden. Geen wijziging aan URL’s, SEO-metadata, formulieren, Ads, tracking of vergunningpagina’s.


## Keuze

Maak één pagina per duidelijke klantvraag, niet per advertentie of zoekwoordvariant. Houd bouwkundig tekenwerk en hulp bij vergunningen herkenbaar gescheiden. Voor de eerste dakkapeltest is een eigen tekenpagina de voorkeursroute: de algemene pagina bedient meerdere actieve groepen en de bestaande dakkapelpagina heeft al verkeer voor vergunningbegeleiding.

## Zo werken we per onderdeel

Er zijn twee hoofdonderdelen met elk dezelfde drie advertentiegroepen: **Algemeen, Dakkapel en Aanbouw / Uitbouw**. Elke groep heeft hieronder een eigen checklist en status. Rond een stap af of leg vast waarom die voor deze groep niet van toepassing is. Zet een groep niet op ‘afgerond’ zolang een controle, besluit of afgesproken vervolgmeting nog openstaat.

**Werkvolgorde:** Bouwtekeningen / Dakkapel eerst. Daarna Bouwtekeningen / Aanbouw / Uitbouw en Bouwtekeningen / Algemeen. Vergunningbegeleiding staat voorlopig op **behouden**; die drie groepen krijgen later ieder hun eigen beoordeling, zonder alvast iets te wijzigen. Gepauzeerde onderdelen blijven ongemoeid.

## Uitrol naar main: twee releases voor deze roadmap

**Geen losse merges per advertentiegroep of pagina.** De zes groepen worden afzonderlijk uitgewerkt en afgevinkt, maar alleen per hoofdonderdeel samen naar `main` gebracht. Tussentijdse commits en previews blijven op een aparte branch en raken de live site niet.

| Release | Wat moet klaar zijn vóór de merge | Wat blijft buiten de release |
| --- | --- | --- |
| 1 — Bouwtekeningen | Alle drie de groepen: **1A Algemeen, 1B Dakkapel en 1C Aanbouw / Uitbouw**. Per groep is de checklist beoordeeld, is bouwen of behouden onderbouwd en zijn alle geplande wijzigingen samen gecontroleerd in preview. De nieuwe tekenpagina’s en bijbehorende menulinks gaan tegelijk mee. Na expliciet akkoord: één merge naar `main`. | Geen wijzigingen aan de bestaande vergunningpagina’s, vergunningadvertenties, budgetten of biedstrategie. De bestaande vergunningroutes blijven bereikbaar. |
| 2 — Vergunningbegeleiding | **Na release 1**: beoordeel en rond **2A Algemeen, 2B Dakkapel en 2C Aanbouw / Uitbouw** af op een aparte branch vanaf de dan actuele `main`. Controleer alle vergunningswijzigingen samen in preview. Na expliciet akkoord: één merge naar `main`. | Geen ongeplande wijzigingen aan Bouwtekeningen of gepauzeerde onderdelen. |

Controleer na iedere merge eerst dat de juiste pagina’s en menulinks live staan. Pas eventuele bestemmingslinks in Google Ads daarna en na afzonderlijk akkoord aan. Evaluatie na livegang blijft in elke relevante checklist open tot er voldoende gegevens zijn; die evaluatie is geen voorwaarde om een nog niet gepubliceerde release in preview goed te keuren.

### Vrijgavecontrole offerteformulier — release 1

- **Vóór publicatie:** controleer de drie formulierbronnen en velden in de build, zonder versturen. De tekeningpagina’s roepen `tbaTrackLead('offerteaanvraag')` pas na een succesvolle formulierrespons aan. De preview verzendt het echte GA4-event niet: daarvoor zijn het productiedomein en toestemming **Analyse + conversiemeting** vereist. Dit is geen reden om de aparte trackingbranch mee te publiceren.
- **Na akkoord en website-livegang, vóór advertentiewijzigingen:** gebruik één duidelijk gemarkeerde, rechtstreekse testaanvraag (zonder op een betaalde advertentie te klikken). Controleer de ontvangst in Netlify: juiste formuliernaam, paginabron, projecttype en dienst. Controleer in Tag Assistant of GA4 DebugView dat bij geschikte toestemming één `generate_lead` met `form_type=offerteaanvraag` binnenkomt. Controleer de afwijzing en toestemmingsgevallen zonder extra echte aanvragen. Tel de test niet mee als klantaanvraag.
- **Betaalde herkomst apart verifiëren:** in Google Ads staat automatisch taggen aan; de bestaande actie **GA4 - Offerteformulier verzonden** importeert GA4-event `generate_lead` (geverifieerd 8 december 2026). Controleer bij publicatie dat doorverwijzingen klik-ID’s behouden. Een rechtstreekse test hoeft niet in Google Ads als betaalde conversie te verschijnen; vergelijk de eerste echte, daarvoor in aanmerking komende Ads-aanvraag afzonderlijk op conversieactie.
- **Rapportage:** Bouwtekeningen gebruikt accountstandaarddoelen; formulier (website), contactkliks en paginabezoeken tellen mee voor de campagnedoelen. Ook de oudere websiteactie **offerte aanvraag 12659** staat primair. Neem het totaal **Conversies** dus niet als aantal offertes en tel beide offerteacties niet zonder controle bij elkaar op. Bekijk de gemeten formulieren per actie en houd het aantal werkelijke aanvragen apart. Geen conversiedoelen wijzigen als onderdeel van deze releasecontrole.

### Publicatie en gemarkeerde aanvraag — 8 december 2026

- De drie tekenpagina’s staan samen live sinds 16:02 Nederlandse tijd (GitHub `f39bd118`; Netlify-productiedeploy `6b181bfa115276913b00d0a1`). De drie productie-URL’s zijn opgehaald en gecontroleerd. De vergunningpagina’s, Google Ads en de aparte trackingbranch zijn niet gewijzigd.
- Eén gemarkeerde test op Algemeen om 16:04 Nederlandse tijd. Ontvangst in Netlify bevestigd: bron `bouwtekening-landingspagina`, projecttype `overig`; dienstveld bleef leeg. De lead is herkenbaar aan de bron, maar het dienstveld moet gevuld worden. De test is geen echte aanvraag en ging niet via een advertentie.
- De testbranch gebruikt nu `diensten=bouwtekening` op Algemeen, hetzelfde veld als Dakkapel en Aanbouw / Uitbouw. De lokale build met deze correctie slaagt (91 tests). De correctie staat **niet** live. Een losse productiepush vergt apart akkoord.
- Het GA4-metingsevent van deze aanvraag is niet onafhankelijk bevestigd: de tag laadde na toestemming, maar Tag Assistant maakte geen stabiele verbinding en de gekoppelde realtime-rapporten waren niet toegankelijk. Geen tweede live test gedaan. Geen conclusie over betaalde attributie; huidige advertenties ongewijzigd laten.

### Gezamenlijke eindcontrole — 8 december 2026

- Samenvoeging van testbranch `934bacd8` met `main` `5d7ef561` lokaal nagebootst: geen conflicten, 34 pagina’s gebouwd en 89 tests geslaagd. De bestaande vergunningpagina’s, Netlify-instellingen en aparte trackingbranch blijven buiten scope.
- In Chromium op 1280, 390 en 320 px: alle drie juiste aanbodkop en vanafprijs; headerofferteknop opent het eigen formulier en footerbestemmingen werken. Het Netlify-formulierschema, bron en dienst kloppen voor alle drie; Dakkapel en Aanbouw / Uitbouw zijn vooraf geselecteerd. Geen echte verzending; geen originele klanttekeningen in de release.
- Alle drie advertentieconcepten gecontroleerd: prijs, dienstgrens, bestemmingen en tekengrenzen. De actieve advertenties wijzen alle drie nog naar de bestaande algemene tekenpagina. Alleen Algemeen houdt die permanente bestemming; de twee specifieke bestemmingen worden pas aangepast na live controle en apart Ads-akkoord.
- **Besluit vóór livegang:** technisch gereed voor gezamenlijke publicatie; akkoord is daarna gegeven. Zie de vrijgavecontrole hierboven voor de ene gemarkeerde Netlify/GA4-test na livegang en de afzonderlijke controle van betaalde attributie.


## 1. Bouwtekeningen

### 1A. Algemeen

**Status:** de bestaande URL blijft; de werkwijze is in vier scrollkaarten op de testbranch uitgewerkt, niet gepubliceerd.  
**Nu:** [algemene bouwtekeningenpagina](https://technischbouwadvies.nl/bouwtekening-laten-maken.html). De inhoud behandelt ontwerp, bouwtekeningen, aparte vergunningbegeleiding en apart afgesproken afstemming met de aannemer. Kaart 1 vergelijkt schematische plattegronden van bestaand en voorkeursontwerp, met vier alternatieven eronder en een vergroting per plattegrond. De voorbeelden illustreren alleen de ontwerpfase. Het openbare technische tekenblad is gelabeld als voorbeeld uit een ander project; originele klantdocumenten zitten niet in de repo. Bestaande offerteflow blijft behouden. Op desktop en mobiel gaan de headerknoppen voor Algemeen, Dakkapel en Aanbouw / Uitbouw naar het eigen offerteformulier. De klikroute is op 1280, 390 en 320 px getest, zonder een formulier te versturen. De drie tekenpagina’s gebruiken hetzelfde header- en footermenu. In de footer staan de algemene bouwtekeningenpagina en afzonderlijke links voor tekenwerk en vergunningen; contactgegevens en juridische links zijn behouden.  
**Nulmeting (9 sep–7 dec 2026):** 223 klikken, €481,03, één gemeten offerteformulier en vier homepagebezoeken van 60 seconden. ‘Bouwtekening laten maken’ (zinsgroep + exact) kostte €347,07 voor 155 klikken zonder gemeten formulier; score 4/10, landingspagina-ervaring ondergemiddeld.  
**Volgende actie:** controle na gezamenlijke publicatie afronden. De advertentiewijzigingen wachten op apart akkoord.

1. [x] Zoekwoorden en 35 zichtbare zoekopdrachten beoordeeld (71 van 223 klikken). Het ene gemeten formulier kwam via het trefwoord ‘bouwtekening voor vergunning’ als zinsgroep; de exacte zoekopdracht is niet zichtbaar.
2. [x] Kwaliteitsscore en drie onderdelen gecontroleerd: de algemene hoofdterm heeft een ondergemiddelde landingspagina-ervaring; advertentierelevantie en verwachte CTR zijn gemiddeld.
3. [x] Advertentie en landingspagina afgestemd als concept; zie [Algemeen advertentieconcept](algemeen-advertentie-concept.md). De URL blijft behouden en in Google Ads is niets gewijzigd.
4. [x] Uitsluitingen beoordeeld: drie optionele exacte zoekopdrachten naar andere bureaus (€8,16 voor vier historische klikken). Geen brede uitsluitingen en niets toegevoegd aan Google Ads.
5. [x] Positie en vertoningsaandeel gecontroleerd. Biedingen en budget behouden.
6. [x] Vijf campagneaanbevelingen beoordeeld; niets toegepast.
7. [x] Veilinginzichten en publieke concurrentiepositie vergeleken. Toeschrijving aan Algemeen volgt uit de aangeleverde context en de vergelijking met de eigen cijfers; de groepsnaam staat niet in de CSV.
8. [x] Eindcontrole als concept geslaagd: bestaande URL behouden, openingsblok en advertentietekst sluiten aan; footer en offerteknop getest. Aanvullend zes eigen veelgestelde vragen geplaatst vóór het offerteformulier: vanafprijs, aanlevering, aannemer, vergunningaanvraag, constructieberekening en planning. Geen vaste levertijd voor Algemeen. Build opnieuw gevalideerd met 90 tests.
### Algemeen — zichtbaarheid en aanbevelingen

| Periode | Vertoningen | Klikken | Kosten | Vertoningsaandeel | Gemist door rang | Topblok bij vertoning | Eerste advertentie bij vertoning |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 9 sep–7 dec 2026 | 3.192 | 223 | €481,03 | 22,8% | 53,9% | 76,1% | 10,3% |
| 8 nov–7 dec 2026 | 1.474 | 100 | €215,29 | 23,5% | 55,6% | 77,5% | 8,8% |

Het budgetverlies van **19,5%** in 30 dagen geldt voor de héle campagne Bouwtekeningen, niet specifiek voor Algemeen. Advertentierang is de grotere gemeten beperking; het rapport schrijft die niet aan één afzonderlijke factor toe. De groep had één gemeten offerteformulier op 90 dagen. Advies: eerst advertentie en pagina beter laten aansluiten en echte offerteaanvragen meten; geen hoger bod, hoger budget of streefpositie invoeren.

Google geeft op campagneniveau vijf aanbevelingen: sitelinks, zoekpartners, Display-uitbreiding, Google-leadformulier en doel-CPA. Geen afzonderlijke aanbeveling voor Algemeen of actieve automatische aanbevelingen gevonden in de gekoppelde gegevens. Alleen **sitelinks** inhoudelijk meenemen na de gezamenlijke website-uitrol en apart akkoord: de huidige campagnebrede ‘Dakkapel’ en ‘Aanbouw & Uitbouw’ gaan naar vergunningpagina’s. Geef die een duidelijke vergunningnaam als ze blijven, en voeg losse tekenlinks alleen toe waar relevant. Zoekpartners, Display, Google-formulier en doel-CPA nu niet overnemen. Het eigen offerteformulier blijft de primaire route.

### Algemeen — Veilinginzichten, export van 8 december 2026

Bron: door Karam aangeleverde export `Rapport 'Veilinginzichten' (2).csv`, periode **Onbeperkt** (niet de 90-daagse nulmeting). De groepsnaam staat niet in de CSV. De export kwam als antwoord op het verzoek voor Algemeen. De eigen rij (**22,71%** vertoningsaandeel, **73,65%** top van de pagina, **10,01%** absolute top) past het best bij Algemeen in de gekoppelde cijfers (22,82% vertoningsaandeel zonder datumfilter; de twee andere groepen zitten boven 31%). Dit is een sterke aanwijzing voor de groep, geen expliciete aanduiding in de export.

| Domein | Vertoningsaandeel | Overlap met TBA | Hoger dan TBA als beide zichtbaar zijn |
| --- | ---: | ---: | ---: |
| sktekenwerk.nl | 61,58% | 48,34% | 62,59% |
| crew-a.nl | 30,55% | 43,77% | 93,20% |
| tekenburovreeker.nl | 27,90% | 27,02% | 50,28% |
| deonlineconstructeur.nl | <10% | 18,12% | 73,10% |
| kuiperstekenbureau.nl | <10% | 14,77% | 68,26% |

SK heeft de grootste overlap en het hoogste vertoningsaandeel in de export; Crew-A staat het vaakst hoger wanneer beide advertenties verschijnen. [SK](https://sktekenwerk.nl/bouwtekening-laten-maken/) legt de nadruk op tekeningen voor de vergunning en noemt een openbare vanafprijs van €399 incl. btw. [Crew-A](https://www.crew-a.nl/pakketten) benadrukt duidelijke maatwerkpakketten. De dienstinhoud is niet één-op-één vergelijkbaar. Voor TBA: houd ‘vanaf €250 incl. btw’ gekoppeld aan duidelijk afgebakend tekenwerk en een offerte vooraf. Geen claims over de kosten of conversies van concurrenten; geen bodverhoging en niet bieden op hun namen.


### 1B. Dakkapel

**Status:** stappen 1–8 afgerond voor Dakkapel als testconcept. Uitgevoerd op de testbranch; de nieuwe pagina is niet gepubliceerd. De twee exacte doe-het-zelfuitsluitingen zijn de enige afgesproken advertentiewijzigingen die al actief zijn.
**Nu:** de actieve advertentie verwijst naar de algemene bouwtekeningenpagina.  
**Volgende actie:** controle na gezamenlijke publicatie afronden. Wacht op apart akkoord voor de wijziging van de Google Ads-bestemming.

1. [x] Zoekwoorden en zoekopdrachten beoordelen; kansrijke woorden, aantallen en aanvragen gescheiden houden.
2. [x] Kwaliteitsscore en drie onderdelen vastleggen; vaststellen welk onderdeel prioriteit heeft.
3. [x] Advertentieconcept, aanbod, landingspagina en offerteknop op elkaar afgestemd op de testbranch.
4. [x] Irrelevante zoekopdrachten beoordeeld; twee exacte uitsluitingen toegevoegd en gecontroleerd.
5. [x] Positie en vertoningsaandeel gecontroleerd. Biedingen en budget behouden.
6. [x] Google-aanbevelingen voor Bouwtekeningen beoordeeld voor Dakkapel; niets toegepast.
7. [x] Openbare concurrenten en werkelijke veilingoverlap voor Dakkapel gecontroleerd.
8. [x] Eindcontrole en uitrolbesluit vastgelegd. Publicatie en echte conversietest blijven uitgesteld tot de gezamenlijke uitrol.

#### Bouwbrief: dakkapeltekeningen

- Kop: **Bouwtekening voor uw dakkapel laten maken**.
- Bovenaan in gewone taal: wat de klant ontvangt, de knop *Vraag een offerte voor uw dakkapel aan* en de vanafprijs alleen als **€250 incl. btw** daadwerkelijk geldt voor de omschreven scope. Beschrijf wat inbegrepen is volgens de offerte, bijvoorbeeld gevelaanzichten en een doorsnede. Constructieberekening en vergunningbegeleiding apart benoemen.
- Hergebruik het bestaande offerteformulier en selecteer **Dakkapel** vooraf.
- Voorbeeld: gebruik de eerste tekeningversie van een eerder dakkapelproject als **interne referentie**, omdat de verandering daarin beter zichtbaar is. Presenteer die als ontwerpvoorstel, niet als definitief uitgevoerd werk. Zet één vergelijkbaar gevelaanzicht van de **bestaande situatie** en de **nieuwe situatie** naast elkaar, bij voorkeur op dezelfde schaal en met eenzelfde uitsnede. **Geen detailtekeningen**. Maak voor de site een vereenvoudigde, niet-herleidbare weergave; geen originele klantbestanden, namen, adressen, titelblokken of herkenbare woningdetails in de repo of preview. Gebruik een herkenbaar klantvoorbeeld alleen na afzonderlijk akkoord over het openbaar maken daarvan.
- Controleer de route op mobiel en desktop in een conceptomgeving: kop, prijs, knop, keuze in het formulier, leesbaarheid en cookiebanner. Geen echt testformulier versturen of productiemeting genereren om de knop te controleren.
- Laat bestaande pagina’s, websitebrede tracking, campagne-instellingen, budgetten en biedstrategie ongemoeid. Twee exacte doe-het-zelfuitsluitingen zijn een apart Ads-besluit: `[dakkapel zelf maken tekening]` en `[bouwtekening dakkapel zelf maken]`.

#### Werkwijze: stijlreferentie voor het concept

**Behoud de huidige TBA-stijl.** Hergebruik de bestaande typografie, zwart-gouden kleuren, knoppen, genummerde stapkaarten, afstanden en mobiele opmaak van de [bouwtekeningenpagina](https://technischbouwadvies.nl/bouwtekening-laten-maken.html). Volg de kaartopbouw en het scrollgedrag van [ALKA’s werkwijze](https://alka-visuals-website.autumn-feather-6614.workers.dev/diensten/): per stap een tekstkaart en een beeldkaart, op desktop afwisselend links/rechts en op grotere schermen een stappenlijn. Op desktop zijn de stappen even hoog en dekken ze elkaar volledig af op hetzelfde vaste punt; het stapnummer wisselt pas daar. Zoals bij ALKA verschijnen tekst en beeld vanaf tegenovergestelde kanten, met het beeld vlak na de tekst. Op mobiel komen de kaarten van onder in beeld zonder te overlappen. Bij minder beweging blijven alle kaarten in gewone leesvolgorde staan, zonder animatie. Directe links en toetsenbordfocus openen de bedoelde stap; grote scrollsprongen laten geen lege kaart achter. De bewegingsvoorkeur werkt ook wanneer die tijdens het bezoek wijzigt. De beweging is rechtstreeks overgenomen uit ALKA’s [ServicesProcess-component](https://github.com/ALKAVisuals/alka-visuals-website/blob/main/src/components/ServicesProcess.astro): de easing en het stoppen bij handmatige invoer, de opbouw van de beeldintro en de voortgangslijn. TBA behoudt de drie eigen stappen, kaartinhoud, vaste positie onder de eigen header, mobiele en toegankelijke terugval en het offerteformulier. Behoud de TBA-vormgeving en gebruik geen klantbeelden. Het aantal stappen is niet vast. Gebruik de kortste volgorde die het proces duidelijk maakt; drie stappen past bij de bestaande TBA-opmaak.

1. **Aanvraag** — één genummerde kaart, met twee delen: **Vertel wat u wilt aanpassen** (een korte omschrijving volstaat) en **Voeg toe wat u al heeft** (optioneel). Laat een rustige compositie zien met **archieftekening, schets en foto**: illustratief lijnwerk op twee papieren bladen en een al publiek TBA-ontwerpbeeld als fotovoorbeeld. Gebruik geen klantbestanden of privégegevens. De compositie is uitleg, geen knoppen of extra formulierstap; hergebruik het bestaande uploadveld.
2. **Offerte** — TBA spreekt vooraf af welk tekenwerk nodig is, wat het kost en welke diensten apart worden aangeboden.
3. **Uitwerking en oplevering** — TBA tekent de bestaande en nieuwe situatie en levert de afgesproken tekeningen als PDF. Verwijs hier naar de vergelijking bestaand/nieuw die al hoger op de pagina staat; herhaal niet de hele afbeelding. Een controlemoment of revisie alleen aanbieden als dat in de offerte staat.

**Vaste paginavolgorde:** aanbod → tekenvoorbeeld bestaand/nieuw → werkwijze → offerteformulier. De werkwijze staat dus direct vóór het formulier. De aparte offerteknop bovenaan springt rechtstreeks naar het bestaande formulier met **Dakkapel** voorgeselecteerd; de bezoeker hoeft het stappenplan niet eerst te doorlopen.

#### Dienstenmenu: tegelijk met de nieuwe pagina

- **Bouwtekeningen:** vervang het bestaande menu-item “Dakkapel” door **“Dakkapel tekenen”** met als ondertekst “Bouwtekening voor uw dakkapel”. Verwijs naar de nieuwe tekenpagina zodra die bestaat. Voeg geen tweede dakkapelitem toe binnen Bouwtekeningen.
- **Vergunningen:** voeg **“Dakkapelvergunning”** toe, of maak een al passend item expliciet, met als ondertekst “Hulp bij uw vergunningsaanvraag”. Laat deze route naar de bestaande `/dakkapel.html` gaan.
- Pas de gedeelde navigatie in `site-header.js` aan, niet losse menu’s per pagina. Controleer het menu op desktop en mobiel, de dienstaantallen, de exacte bestemmingen en eventuele gelijknamige links in de footer. De bestaande offerteknoppen blijven werken.
- Neem de menuwijziging mee in release 1 samen met de nieuwe tekenpagina, zodat er geen link naar een niet-bestaande pagina verschijnt. Publiceer of merge niet zonder expliciet akkoord. Dit wijzigt geen bestemmingen in Google Ads; die worden afzonderlijk omgezet na akkoord.

#### Nulmeting en evaluatie

Google Ads, 8 september t/m 6 december 2026: `dakkapel tekening` **4/10**, 70 kliks; `bouwtekening dakkapel` **5/10**, 25 kliks. Bij beide is de ervaring op de landingspagina ondergemiddeld. Samen: 95 kliks en €190,89; hele dakkapelgroep: 101 kliks en €223,31. Netlify bevat twee echte dakkapelaanvragen. Voor de analyse nemen we aan dat die via Ads kwamen, maar de advertentiegroep en het zoekwoord zijn niet vastgesteld; geen kosten per aanvraag voor deze groep rapporteren op basis van die aanname.

Na goedgekeurde livegang: datum en oude/nieuwe URL noteren, na 1–2 weken een eerste controle en rond 4 weken vergelijken als er voldoende nieuwe vertoningen zijn. Volg eerst *Ervaring op landingspagina*, daarnaast kwaliteitsscore, kliks, kosten en echte dakkapelaanvragen. Richting 7/10 als mijlpaal, 10/10 als ambitie, geen garantie. Trek bij weinig data geen conclusies uit een losse score of aanvraag.


#### Stap 4: zoekopdrachten opschonen (gecontroleerd 8 december 2026)

- Google Ads, **9 september t/m 7 december 2026**: 44 zichtbare zoekopdrachten, samen 51 klikken. [Advertentieconcept voor vergunning en deadline](dakkapel-advertentie-vergunning-deadline.md) staat los van deze stap.
- Advies voor uitsluitend **Bouwtekeningen → bouwtekening / dakkapel**: twee exacte uitsluitingszoekwoorden. `[dakkapel zelf maken tekening]`: 10 klikken, €20,89. `[bouwtekening dakkapel zelf maken]`: 2 klikken, €3,55. Samen 12 klikken en €24,44 historische kosten, zonder geregistreerde conversies. Dat is geen gegarandeerde besparing.
- Vóór deze wijziging stonden de twee exacte termen niet bij de actieve uitsluitingen op advertentiegroep- en campagneniveau. Er was geen actieve gedeelde negatieve zoekwoordlijst gekoppeld aan de campagne. Losse termen als `pdf`, `detail`, `vergunning` en `kosten` niet toevoegen als brede uitsluiting: de bedoeling is dubbelzinnig.
- **Status: afgerond op 8 december 2026.** De gebruiker heeft beide termen handmatig opgeslagen. In Google Ads zijn beide geverifieerd als actieve exacte uitsluiting op advertentiegroepniveau, alleen bij **Bouwtekeningen → bouwtekening / dakkapel**. Geen wijzigingen aan andere groepen, budgetten, biedingen of advertenties. Volgende stap: positie en vertoningsaandeel bekijken, zonder automatisch hoger te bieden.

#### Stap 5: zichtbaarheid en positie (nulmeting 8 december 2026)

| Periode | Vertoningen | Klikken | Kosten | Vertoningsaandeel | Gemist door rang | Bij topadvertenties als getoond | Eerste topadvertentie als getoond |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 9 sep t/m 7 dec 2026 | 1.132 | 101 | €223,31 | 33,9% | 47,6% | 75,6% | 30,9% |
| 8 nov t/m 7 dec 2026 | 483 | 46 | €107,90 | 34,2% | 49,7% | 77,8% | 31,9% |

- Advertentiegroep: **Bouwtekeningen → bouwtekening / dakkapel**. Vertoningsaandeel is het aandeel van mogelijke vertoningen. De twee laatste kolommen gaan alleen over gerealiseerde vertoningen en zijn dus niet direct vergelijkbaar met het vertoningsaandeel.
- Budgetverlies is alleen gerapporteerd voor de gehele campagne **Bouwtekeningen | Search | NL**: in de laatste 30 dagen 19,5% door budget en 54,5% door rang. Geen apart gemeten budgetverlies voor Dakkapel.
- Conclusie: Dakkapel staat vaak tussen de topadvertenties wanneer die verschijnt; het belangrijkere knelpunt is dat de advertentie vaak niet verschijnt door advertentierang. Dat bewijst niet dat het bod of de pagina op zichzelf de oorzaak is. Eerder was de landingspagina-ervaring voor de belangrijkste termen onder gemiddeld.
- Besluit: geen hoger budget of hogere biedingen, geen accountwijzigingen. Vergelijk opnieuw als de specifieke pagina live is en de offerteaanvragen gemeten worden, zodra er voldoende gegevens zijn. Volgende stap: Google-aanbevelingen kritisch beoordelen. [Google over vertoningsaandeel](https://support.google.com/google-ads/answer/2497703?hl=nl) en [advertentierang](https://support.google.com/google-ads/answer/1722087?hl=nl).

#### Stap 6: Google-aanbevelingen (controle 8 december 2026)

- Vijf open aanbevelingen gelden voor **Bouwtekeningen | Search | NL** op campagneniveau, niet specifiek voor Dakkapel. Geen nieuwe aanbeveling direct op de advertentiegroep Dakkapel aangetroffen. De uitlezing van automatische toepassing leverde geen actieve inschrijvingen op, zonder een aparte UI-controle. [Google Ads-instellingen](https://support.google.com/google-ads/answer/10276359?hl=nl).
- **Sitelinks:** enige aanbeveling om later op te pakken. Vier links zijn al actief op campagneniveau. De sitelink **Dakkapel** verwijst momenteel naar `/dakkapel.html` (vergunningbegeleiding), niet naar tekenwerk. Geen eigen Dakkapel-sitelinks op groepsniveau gerapporteerd. Na livegang van de nieuwe tekenpagina de sitelinks handmatig beoordelen: geef een vergunningslink een duidelijk label of voeg een gerichte tekenwerklink toe, na akkoord. Google-voorstel niet blind toepassen.
- **Zoekpartners en uitbreiding naar Display:** niet in de huidige test; zou de campagne buiten de huidige zoekopzet uitbreiden.
- **Leadformulier in de advertentie:** niet nu. Eerst de afgesproken meting van het bestaande offerteformulier na livegang controleren; geen tweede formulierroute toevoegen.
- **Doel-CPA (gewenste kosten per conversie):** niet instellen zolang onvoldoende echte offerteaanvragen betrouwbaar gemeten worden.
- Geen wijziging aan aanbevelingen, accountinstellingen, advertenties, budget of biedingen. Volgende stap: concurrenten vergelijken en vastleggen wat voor Dakkapel bruikbaar is.

#### Netlify-offerteformulier: controle 8 december 2026

- In het live Netlify-project `bouwadvies` is het bestaande formulier `offerteaanvraag` actief. Het formulier voor de nieuwe dakkapelpagina hergebruikt dit. Eén verborgen veld heette op de testbranch `diensten[]`, terwijl het geregistreerde Netlify-veld `diensten` heet. De dakkapelpagina gebruikt nu `diensten=bouwtekening`; alle verzonden velden zijn statisch naast de geregistreerde velden gelegd.
- Geen publicatie, Netlify-instellingen of testaanvraag. Controle na livegang: één gemarkeerde aanvraag, ontvangst met bron en dienst in Netlify controleren, en afzonderlijk nagaan of de websiteconversie bij geschikte toestemming wordt geregistreerd. De bestaande Ads-actie `GA4 - Offerteformulier verzonden` is niet hetzelfde als `Leadformulier - Verzenden` voor Googles eigen advertentieformulier. Geen actief Google-leadformulier op campagne of account aangetroffen; niets ingeschakeld of gekoppeld.

#### Stap 7: concurrentenvergelijking Dakkapel (8 december 2026)

| Aanbieder | Openbare aanbieding | Relevantie voor TBA |
| --- | --- | --- |
| [SK Tekenwerk](https://sktekenwerk.nl/verbouwen/dakkapel/) | Vanaf €275 incl. btw, 5–7 werkdagen; pakketten voor tekenwerk, constructie en aanvraag | Direct vergelijkbaar zoekdoel, maar de inbegrepen stukken kunnen verschillen |
| [Tekening-Dakkapel.nl, partner van Bewust Bouwadvies](https://tekening-dakkapel.nl/) | Adverteert op de eigen site met vanaf €250 en levering binnen 3 werkdagen | Niet claimen de snelste of goedkoopste te zijn |
| [AK Bouwadvies](https://akbouwadvies.nl/diensten/bouwkundig-tekenwerk/dakkapel-tekening) | Vanaf circa €300 voor standaardwerk; meestal binnen 5 werkdagen; compleet tekenpakket aangeboden | Vijf werkdagen is nuttig, maar niet uniek |
| [Tekenburo Vreeker](https://www.tekenburovreeker.nl/bouwtekening-dakkapel) | Vanaf €450 incl. btw voor tekenwerk; ook het vergunningstraject als afzonderlijke mogelijkheid | Prijzen niet rechtstreeks vergelijken zonder pakketinhoud |

- Dit zijn **aanbieders van vergelijkbaar werk**. Openbare pagina’s zeggen niets over hun klikprijzen, budget of aanvragen. De daadwerkelijke overlap is daarna apart vastgesteld in het Google Ads-rapport hieronder.
- Besluit voor TBA: bied aan dat klanten bestaande stukken, schets of aannemerstekening meesturen en dat vooraf duidelijk is welk tekenwerk nog nodig is. Gebruik **vanaf €250 incl. btw** en **gebruikelijk 5 werkdagen** als ondersteunende beloften, geen prijs- of snelheidsclaim, geen garantie op goedkeuring. Laat het tekenvoorbeeld op de pagina als bewijs van werk, niet als lokmiddel. Geen biedingen op concurrentnamen, geen Google Ads- of websitewijziging.

#### Aanvulling stap 7: daadwerkelijke veilingoverlap

Bron: screenshot uit Google Ads, gefilterd op **Bouwtekeningen | Search | NL → bouwtekening / dakkapel**, periode **23 juli t/m 8 december 2026**. Dit is een andere periode dan de 90-daagse nulmeting. TBA: 33,78% vertoningsaandeel, 75,15% bovenaan voor gerealiseerde vertoningen en 30,69% absoluut bovenaan.

| Domein | Vertoningsaandeel | Overlap | Hoger dan TBA als beide verschijnen |
| --- | ---: | ---: | ---: |
| sktekenwerk.nl | 43,83% | 33,96% | 57,04% |
| beneluxdakkapellen.nl | 14,19% | 19,72% | 34,32% |
| bouwtekenburonh.nl | 21,44% | 17,62% | 50,33% |
| bouwtekeningexpert.nl | 16,28% | 12,49% | 28,04% |
| ruiterdakkapellen.nl | <10% | 11,20% | 32,29% |
| bewustbouwadvies.nl | 12,22% | 10,97% | 92,55% |
| wiltek.nl | 11,59% | 10,50% | 65,56% |
| crew-a.nl | <10% | 8,40% | 65,28% |
| constructiefgoed.nl | <10% | 7,82% | 31,34% |
| bouwtekeningmaken.nl | <10% | 7,47% | 17,19% |
| tekenburovreeker.nl | <10% | 4,20% | 33,33% |
| teken-direct.nl | 10,64% | 3,97% | 67,65% |
| wb4u.nl | <10% | 2,45% | 52,38% |
| bouwplanvergunning.nl | <10% | 2,45% | 33,33% |

SK Tekenwerk is de belangrijkste benchmark: meeste overlap en het hoogste getoonde vertoningsaandeel in deze tabel. Bouwtekenburo NH en Bouwtekeningexpert zijn overige directe aanbieders van [dakkapeltekenwerk](https://bouwtekenburonh.nl/bouwtekening-dakkapel/) en [dakkapeltekeningen](https://www.bouwtekeningexpert.nl/bouwtekening-dakkapel). Benelux is in de veiling vaak zichtbaar, maar niet hetzelfde type aanbieder als een tekenbureau. Bewust staat vaak hoger wanneer beide verschijnen, maar verschijnt minder vaak tegelijk. [Definities van Google](https://support.google.com/google-ads/answer/2579754?hl=nl). Conclusie ongewijzigd: geen biedingen verhogen of op concurrentnamen gaan adverteren.

#### Stap 8: definitieve controle en besluit (8 december 2026)

- Concept: [Google Ads-tekst voor vergunning en deadline](dakkapel-advertentie-vergunning-deadline.md). De advertentie en pagina bieden tekenwerk vanaf €250 inclusief btw, gebruikelijk 5 werkdagen. De klant kan een deadline noemen; geen garantie op spoed, geen vaste volledige tekenset voor €250 en geen vergunningverlening beloven. Indienen is een extra dienst. Het tekenvoorbeeld ondersteunt vertrouwen op de pagina, niet als advertentielokmiddel.
- Website: `/bouwtekening-dakkapel.html` voor tekenwerk, `/dakkapel.html` voor vergunningbegeleiding. Op de testbranch zijn offerteknop, voorgeselecteerde Dakkapel, Netlify-dienstveld, 13 FAQ-vragen en link gecontroleerd in Chromium op 1280, 390 en 320 px. De build en alle 84 geautomatiseerde tests slagen. Geen formulier verstuurd. De live branch bevat de nieuwe pagina nog niet.
- Ads: de actieve Dakkapel-advertentie gaat nog naar `/bouwtekening-laten-maken.html`; zo laten tot na uitrol en akkoord. Hoofdbestemming daarna `/bouwtekening-dakkapel.html`. Indien gebruikt als aanvullende link vanaf een andere advertentie: **Dakkapel tekenen** → `/bouwtekening-dakkapel.html`. De huidige sitelink naar `/dakkapel.html` is vergunningbegeleiding: gebruik het duidelijke label **Dakkapelvergunning** als die aanvullend wordt behouden; controleer campagnescope voordat een gedeelde link wordt aangepast. Binnen de Dakkapel-advertentie hoeft een sitelink niet de hoofdlink te herhalen.
- Na gezamenlijke livegang: controleer de werkelijke bestemmingen; voer één gemarkeerde offerteaanvraag uit volgens het afgesproken testplan. Controleer ontvangst in Netlify én registratie als echte offerteconversie bij geschikte toestemming. Pas met afzonderlijk akkoord de advertentiebestemming, sitelink en tekst aan. Vergelijk tekstvarianten op dezelfde pagina, met kwaliteitsscore en kosten per echte offerteaanvraag; laat biedingen, budget en gepauzeerde onderdelen ongemoeid.

### 1C. Aanbouw / Uitbouw

**Status:** stappen 1 t/m 8 afgerond als concept. De tekenpagina en [advertentietekst](aanbouw-uitbouw-advertentie-concept.md) gebruiken dezelfde bevestigde vanafprijs voor bouwkundig tekenwerk. Geen algemene levertijd vastgesteld.  
**Nu:** de actieve tekenadvertentie verwijst naar de algemene bouwtekeningenpagina. De aparte vergunningadvertentie gebruikt `/aanbouw-uitbouw.html`.  
**Volgende actie:** controle na gezamenlijke publicatie afronden. De advertentiewijzigingen wachten op apart akkoord.

1. [x] Actieve zoekwoorden en zichtbare zoekopdrachten beoordeeld; kandidaten nog niet aangemerkt als bewezen conversiewinnaars.
2. [x] Kwaliteitsscore en onderdelen uitgelezen; aparte tekenpagina eerst, daarna advertentietekst testen.
3. [x] Advertentieconcept, prijs, landingspagina en offerteknop in de testversie afgestemd.
4. [x] Zoekopdrachten beoordeeld; één exacte doe-het-zelfuitsluiting toegevoegd en gecontroleerd.
5. [x] Positie en vertoningsaandeel beoordeeld; biedingen en budget behouden.
6. [x] Google-aanbevelingen en sitelinks beoordeeld; niets toegepast.
7. [x] Openbare concurrentenvergelijking en werkelijke veilingoverlap voor Aanbouw / Uitbouw vastgelegd.
8. [x] Eindcontrole als concept geslaagd: prijs en inhoud kloppen met advertentie; eigen offerteformulier, bron, projecttype en dienstenveld geverifieerd zonder versturen.

#### Nulmeting 1C: 9 september t/m 7 december 2026

- Actieve advertentiegroep **Bouwtekeningen → Aanbouw / Uitbouw**: 776 vertoningen, 55 klikken, €113,54, geen door Google geregistreerde conversies. Dat bewijst niet dat er geen echte aanvragen zijn geweest. Zes verschillende actieve zoekwoorden in tien combinaties met zoektype; zoekopdrachtenrapport bevat 22 van de 55 klikken.
- **Bouwtekening aanbouw:** 25 klikken en €50,17 over de twee zoektypen. **Bouwtekening uitbouw:** 24 klikken en €51,84. Beide scoren **3/10**; advertentierelevantie bovengemiddeld, verwachte CTR en landingspagina-ervaring onder gemiddeld. Samen 49 klikken en €102,01. **Kosten bouwtekening aanbouw:** 6 klikken en €11,53, 4/10; landingspagina-ervaring onder gemiddeld.
- Eerste kandidaten om later op exact uitsluiten te beoordelen: `[aanbouw tekenen online]` en `[uitbouw tekenen zelf]`: samen 4 klikken, €7,68. Niet gewijzigd. Termen met `fundering`, `kosten` of `detail` niet breed blokkeren; bedoeling is niet eenduidig.
- De actieve advertentie noemt tekenwerk voor aanbouw en uitbouw, vanaf €250 inclusief btw, maar landt op `/bouwtekening-laten-maken.html`. Het bestaande `/aanbouw-uitbouw.html` hoort bij de actieve groep Vergunningbegeleiding en positioneert zich als begeleiding van idee tot vergunning. Besluit: één nieuwe, afzonderlijke pagina voor tekenwerk voor beide zoekwoorden. Geen prijs- of levertijdbelofte van Dakkapel overnemen zonder bevestiging van de scope en levertijd voor aanbouw en uitbouw.
- Geen wijzigingen in Google Ads, aan Dakkapel, aan de live site of aan `main`.

#### Testconcept tekenpagina Aanbouw & Uitbouw

- Nieuwe route `/bouwtekening-aanbouw-uitbouw.html`, met eigen titel, bestaand/nieuw-tekenvoorbeeld zonder klantmateriaal, TBA-stappenkaarten, bestaande klantreviews, FAQ en de bestaande Netlify-offerteflow. Formulier stuurt `projecttype=aanbouw-uitbouw`, `diensten=bouwtekening` en een herkenbare bron mee.
- Bevestigd: vanaf €250 incl. btw voor uitsluitend bouwkundig tekenwerk, met een plattegrond, gevelaanzichten en een dwarsdoorsnede. Constructieve uitwerking en vergunningbegeleiding zijn niet inbegrepen. De offerte bepaalt de exacte stukken en totaalprijs. De vijf werkdagen voor Dakkapel gelden niet automatisch voor deze groep.
- De gedeelde navigatie op de testbranch onderscheidt **Aanbouw & uitbouw tekenen** van **Aanbouwvergunning**. Geen wijzigingen aan de bestaande Dakkapel- en vergunningpagina's, aan productie of aan Ads. Formulierinzending en meting blijven de afgesproken controle na gezamenlijke livegang.

- Stap 3 van de werkwijze toont het al gebruikte openbare technische tekenblad van de algemene bouwtekeningenpagina, expliciet als afzonderlijk voorbeeld. In Outlook is echte uitbouw-intake gevonden (oude en nieuwe plattegrond, plus een apart geannoteerd plan), maar er is geen aangetoonde koppeling met dat tekenblad. De originele klantbijlagen zijn niet in de site of repo opgenomen.

- Reviews: zes openbare Google-reviewfragmenten uit de bestaande, gecontroleerde selectie. Drie kaarten bij het openen, waarvan twee specifiek over aanbouw en uitbouw. Aanvullende reviews zijn eerlijk gelabeld als tekenwerk of advies. Automatisch wisselen per kaart, met pauze en handmatige bediening.

#### Stap 4: zoekopdrachten opschonen (8 december 2026)

- `[uitbouw tekenen zelf]`: door Karam handmatig toegevoegd en daarna uitgelezen als **actieve exacte uitsluiting**, alleen in **Bouwtekeningen → Aanbouw / Uitbouw**. In de nulmeting: 1 klik, €1,74, geen geregistreerde conversie.
- `aanbouw tekenen online` blijft staan: 3 klikken, €5,94; kan ook iemand zijn die online een tekenbureau zoekt. Geen brede uitsluiting op fundering, kosten of detail.
- Geen overige campagne-, advertentie-, budget- of biedwijzigingen.

#### Stap 5: zichtbaarheid en positie (8 december 2026)

| Periode | Vertoningen | Klikken | Kosten | Vertoningsaandeel | Gemist door rang | Tussen topadvertenties als getoond | Eerste topadvertentie als getoond |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 9 sep t/m 7 dec 2026 | 776 | 55 | €113,54 | 31,5% | 52,0% | 81,7% | 20,8% |
| 8 nov t/m 7 dec 2026 | 347 | 25 | €53,97 | 31,5% | 53,7% | 82,9% | 17,5% |

- Budgetverlies is alleen gerapporteerd voor de gehele campagne Bouwtekeningen: 19,5% over de laatste 30 dagen; geen groepscijfer voor Aanbouw / Uitbouw. Gemist door advertentierang bewijst niet dat het bod of de pagina op zichzelf de oorzaak is.
- Besluit: niet meer betalen voor een hogere positie zolang de eigen tekenpagina nog niet live is en echte offerteaanvragen onvoldoende betrouwbaar zijn gemeten. Bij uitrol opnieuw meten met aantallen en kosten per echte offerteaanvraag. Geen Google Ads-wijzigingen.

#### Stap 6: Google-aanbevelingen (controle 8 december 2026)

- Vijf open aanbevelingen gelden voor Bouwtekeningen op campagneniveau, niet direct voor de advertentiegroep Aanbouw / Uitbouw. Via de koppeling geen actieve inschrijvingen voor automatisch toepassen gevonden.
- **Sitelinks:** vier actieve links op campagneniveau, geen eigen sitelinks bij Aanbouw / Uitbouw. De campagne-link **Aanbouw & Uitbouw** gaat naar `/aanbouw-uitbouw.html`, de bestaande vergunningpagina, niet naar de nieuwe tekenpagina. Bewaar dit voor de linkcontrole na gezamenlijke livegang: tekenwerk naar `/bouwtekening-aanbouw-uitbouw.html`; een eventuele aanvullende vergunningslink duidelijk labelen, bijvoorbeeld **Aanbouwvergunning**. Controleer het effect van gedeelde sitelinks op andere groepen voordat iets wordt aangepast.
- **Zoekpartners en Display-uitbreiding:** niet inschakelen voor deze beoordeling. **Google-leadformulier:** niet toevoegen; eerst de meting van het bestaande Netlify-offerteformulier na livegang controleren. **Doel-CPA (gewenste kosten per conversie):** niet instellen zolang echte aanvragen nog onvoldoende betrouwbaar worden gemeten.
- Geen wijzigingen; biedingen, budget en gepauzeerde onderdelen blijven ongemoeid.

#### Stap 7: openbare concurrentenvergelijking (8 december 2026)

| Aanbieder | Openbare positionering |
| --- | --- |
| [SK Tekenwerk](https://sktekenwerk.nl/verbouwen/uitbouw/) | Uitbouwtekening vanaf €400 incl. btw, 5–7 werkdagen; ook een [aparte aanbouwpagina](https://sktekenwerk.nl/verbouwen/aanbouw/) vanaf €400. |
| [BouwtekeningOnline.nl](https://www.bouwtekeningonline.nl/bouwtekening-aanbouw) | Aanbouwtekening €645–€1.195 incl. btw, afhankelijk van grootte en complexiteit. |
| [Bewust Bouwadvies](https://bewustbouwadvies.nl/uitbouw-vergunning-en-bouwtekening/) | Profileert zich voor uitbouw ook met vanaf €250; koppelt tekenwerk aan vergunningsuitleg. |
| [Bouwtekenburo NH](https://bouwtekenburonh.nl/diensten/bouwkundig-tekenwerk/bouwtekening-aanbouw/) | Aanbouwspecifieke pagina die plattegrond, aanzichten en constructie toelicht; nadruk op aanvraag en werkwijze. |

- Verschillende prijs- en pakketinhoud; geen conclusie over wie goedkoper, sneller of winstgevender is. De TBA-belofte is **vanaf €250 incl. btw voor een plattegrond, gevelaanzichten en een dwarsdoorsnede bij eenvoudig tekenwerk**. Constructie en vergunningbegeleiding apart. Geen levertijdbelofte kopiëren en niet op concurrentnamen bieden.
- Dit zijn aanbieders van vergelijkbaar werk. Geen conclusie over werkelijke Ads-overlap voor 1C op basis van het Dakkapel-rapport. Voor definitieve bevestiging: [Veilinginzichten](https://support.google.com/google-ads/answer/2579754?hl=nl) van **Bouwtekeningen | Search | NL → Aanbouw / Uitbouw**, 9 september t/m 7 december 2026. Als het verkeer onder de minimumdrempel ligt, probeer een langere periode en label de periode. Niets gewijzigd in Google Ads.

- Voorlopige export van 1 t/m 7 december 2026: 21 andere domeinen. Hoogste overlap: SK Tekenwerk 44,19%, De Online Constructeur 34,88%, De Prefabriek 25,58%, CREW-A 20,93%, Bouwtekeningmaken.nl 16,28%. De CSV vermeldt geen advertentiegroep en de eigen rij (28,86% vertoningsaandeel) komt niet exact overeen met de gekoppelde cijfers voor deze groep over dezelfde week. Gebruik dit daarom als voorlopige aanwijzing, niet als geverifieerde nulmeting voor 1C. Gevraagde vervolgstap: screenshot met groepsfilter en 90-daagse datumselectie zichtbaar.

- Tweede veilingexport (Onbeperkt): 16 andere domeinen. Hoogste overlap: SK Tekenwerk 39,07% (vertoningsaandeel 45,91%; hoger dan TBA bij gelijktijdige weergave 55,08%), CREW-A 25,17%, De Online Constructeur 24,34%, Prefabmaat 17,72%, De Prefabriek 15,56%. Eigen rij: 31,44% vertoningsaandeel, 80,13% bovenaan en 20,20% absolute top. De CSV vermeldt zelf geen groepsfilter. Karam bevestigde dat Aanbouw / Uitbouw geselecteerd was bij de export. Datumlabel niet vervangen door de datum van de 90-daagse nulmeting. SK is de meest logische benchmark door zijn hoge overlap in beide exports; geen bodverhoging op basis hiervan.

## 2. Vergunningbegeleiding

### 2A. Algemeen

**Status:** behouden; geen wijzigingen gepland.  
**Nu:** [Omgevingsvergunning](https://technischbouwadvies.nl/omgevingsvergunning-aanvragen.html).  
**Volgende actie bij beoordeling:** controleer of algemene vergunningopdrachten en de pagina duidelijk over begeleiding gaan, niet alleen over tekenwerk.

1. [ ] Zoekwoorden en zoekopdrachten beoordelen; kansrijke woorden, aantallen en aanvragen gescheiden houden.
2. [ ] Kwaliteitsscore en drie onderdelen vastleggen; vaststellen welk onderdeel prioriteit heeft.
3. [ ] Advertentie, aanbod, landingspagina en offerteknop op elkaar laten aansluiten; bestaande onderdelen hergebruiken waar dat kan.
4. [ ] Irrelevante zoekopdrachten en eventuele uitsluitingen beoordelen; alleen gericht aanpassen.
5. [ ] Positie en vertoningsaandeel bekijken; niet automatisch hoger bieden.
6. [ ] Google-aanbevelingen beoordelen op relevantie; niet automatisch toepassen.
7. [ ] Concurrenten vergelijken; bieden op hun naam is geen standaardactie.
8. [ ] Besluit per groep vastleggen en zo nodig het concept in preview testen. Bij behouden: kort vastleggen waarom. Pas met de volledige hoofdgroep publiceren; bij wijziging na livegang score en echte aanvragen vergelijken.

### 2B. Dakkapel

**Status:** behouden; de nieuwe tekenpagina vervangt deze bestemming niet.  
**Nu:** [Dakkapelvergunning](https://technischbouwadvies.nl/dakkapel.html).  
**Volgende actie bij beoordeling:** bewaak het onderscheid tussen *Dakkapel tekenen* en *Dakkapelvergunning* en controleer de menuroute zodra de tekenpagina wordt gebouwd.

1. [ ] Zoekwoorden en zoekopdrachten beoordelen; kansrijke woorden, aantallen en aanvragen gescheiden houden.
2. [ ] Kwaliteitsscore en drie onderdelen vastleggen; vaststellen welk onderdeel prioriteit heeft.
3. [ ] Advertentie, aanbod, landingspagina en offerteknop op elkaar laten aansluiten; bestaande onderdelen hergebruiken waar dat kan.
4. [ ] Irrelevante zoekopdrachten en eventuele uitsluitingen beoordelen; alleen gericht aanpassen.
5. [ ] Positie en vertoningsaandeel bekijken; niet automatisch hoger bieden.
6. [ ] Google-aanbevelingen beoordelen op relevantie; niet automatisch toepassen.
7. [ ] Concurrenten vergelijken; bieden op hun naam is geen standaardactie.
8. [ ] Besluit per groep vastleggen en zo nodig het concept in preview testen. Bij behouden: kort vastleggen waarom. Pas met de volledige hoofdgroep publiceren; bij wijziging na livegang score en echte aanvragen vergelijken.

### 2C. Aanbouw / Uitbouw

**Status:** behouden zolang de vergunningroute goed aansluit.  
**Nu:** de bestaande [Aanbouw / Uitbouw-pagina](https://technischbouwadvies.nl/aanbouw-uitbouw.html).  
**Volgende actie bij beoordeling:** beoordeel deze route apart voordat er iets op dezelfde pagina verandert voor Bouwtekeningen / Aanbouw / Uitbouw.

1. [ ] Zoekwoorden en zoekopdrachten beoordelen; kansrijke woorden, aantallen en aanvragen gescheiden houden.
2. [ ] Kwaliteitsscore en drie onderdelen vastleggen; vaststellen welk onderdeel prioriteit heeft.
3. [ ] Advertentie, aanbod, landingspagina en offerteknop op elkaar laten aansluiten; bestaande onderdelen hergebruiken waar dat kan.
4. [ ] Irrelevante zoekopdrachten en eventuele uitsluitingen beoordelen; alleen gericht aanpassen.
5. [ ] Positie en vertoningsaandeel bekijken; niet automatisch hoger bieden.
6. [ ] Google-aanbevelingen beoordelen op relevantie; niet automatisch toepassen.
7. [ ] Concurrenten vergelijken; bieden op hun naam is geen standaardactie.
8. [ ] Besluit per groep vastleggen en zo nodig het concept in preview testen. Bij behouden: kort vastleggen waarom. Pas met de volledige hoofdgroep publiceren; bij wijziging na livegang score en echte aanvragen vergelijken.

## Bron

[Google Ads: kwaliteitsscore en landingspagina-ervaring](https://support.google.com/google-ads/answer/13738235?hl=nl).

**Dakkapel · van input naar tekening.** De aanvraagkaart toont schetsontwerpen, archieftekeningen, foto’s en maten of een voorstel van de aannemer als optionele bronnen. De opleverkaart koppelt deze bronnen aan de afgesproken technische bouwtekening van de bestaande en nieuwe situatie (PDF); ontbrekende gegevens worden eerst afgestemd. De offertekaart en het formulier blijven ongewijzigd.

**Dakkapel · copy voor zoekadvertenties.** De drie stappen maken de route naar een dakkapeltekening concreet: korte aanvraag met optionele bronnen, vrijblijvende offerte met prijs en afgesproken inhoud, technische bouwtekening van bestaand en nieuw als PDF. Geen afmetingen in de stappen. De primaire offerteknop blijft rechtstreeks naar het bestaande formulier gaan. Geen wijzigingen in Ads, tracking of prijsclaims.

**Dakkapel · beeldkaarten afgerond voor beoordeling.** De aanvraagmontage blijft staan. Offerte en oplevering krijgen elk een documentvisual: een fictieve offerte met scope, PDF en prijsafspraak zonder bedrag, en twee gelabelde gevelaanzichten op dezelfde schaal (bestaand zonder dakkapel, nieuw met). Geen echte klantdocumenten, geen aangepaste formulieren of advertentie-instellingen.

**Dakkapel · volledige reviewversie.** De testpagina biedt bovenaan direct een offerteknop en een tekenvoorbeeld. De rest volgt met inhoud en afbakening, bestaande en nieuwe gevel, drie werkwijzekaarten, bestaand offerteformulier en korte FAQ. De exacte prijs en inhoud volgen in een vrijblijvende offerte. **Voor uitrol** de vanafprijs uit de bestaande advertentie met het juiste pakket afstemmen of de advertentie met akkoord aanpassen. Geen publicatie, campagne- of trackingwijziging. Echte klantstukken blijven privé.

**Dakkapel · klantreviews.** Vóór het formulier staan drie korte, letterlijke fragmenten uit de bestaande, openbaar gebruikte Google-reviewselectie van TBA. De projectsoort staat per fragment erbij; ervaringen over vergunning of aanbouw worden niet voorgesteld als uitsluitend dakkapeltekenwerk. De bronlink verwijst naar Google Maps. Geen widget, samengestelde score of extra meettag. Directe offerteknoppen blijven het blok overslaan.

**Dakkapel · automatische reviewwissel.** De eerste drie blijven de opening; daarna wisselt elke acht seconden één kaart zolang het blok in beeld is. De selectie gebruikt acht verschillende reviews uit het bestaande bronbestand. Pauze en handmatig vooruit zijn beschikbaar; bij minder beweging start de wissel niet automatisch. Er worden geen rijen bijgeplaatst en de offertelinks blijven direct.

**Dakkapel · reviewovergang.** Alleen de inhoud van één vaste kaart vervaagt en komt subtiel van onder terug. De andere kaarten, de volgorde, het automatische interval en de bediening blijven zoals ze waren. Bij minder beweging wordt de inhoud zonder overgang gewisseld.

**Dakkapel · prijs en vergunningstekening (reviewconcept).** De testpagina gebruikt dezelfde vanafprijs als de actieve dakkapeladvertentie: €250 incl. btw. De offerte bepaalt de stukken en totaalprijs; de pagina claimt geen specifiek vast startpakket. Bevestig vóór livegang welk type opdracht echt tegen die vanafprijs geleverd kan worden; zonder bevestiging de prijsclaims niet uitrollen. Onder het pakket staat nu: tekenwerk voor een vergunningsaanvraag is mogelijk, begeleiding of indiening is een aparte dienst. Geen Ads-, tracking- of live wijziging.

### Beeldcorrectie 1C (8 december 2026)

Het praktijkvoorbeeld op Aanbouw & Uitbouw gebruikt dezelfde openbare, geanonimiseerde uitsneden als Algemeen: de archiefplattegrond en het uitbouwvoorstel met open woonkeuken. De vergelijking en stap 1 horen bij dezelfde woning. Stap 3 toont het eerder openbare technische tekenblad, expliciet als afzonderlijk voorbeeld uit een ander project. Er zijn geen klantbestanden toegevoegd.
