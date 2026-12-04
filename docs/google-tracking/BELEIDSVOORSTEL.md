# Voorstel cookiebanner, cookiebeleid en privacyverklaring

**Status `AWAITING_APPROVAL`**. Deze tekst is bedoeld voor beoordeling. De publicatiebestanden en cookiebanner bevatten nog de bestaande teksten. Gebruik de passages over minimale URL-gegevens en verbeterde conversies pas nadat de verwerking voor alle betrokken tags is gecontroleerd en de werking overeenkomt met de beschrijving. Een aangepaste verklaring vervangt die technische controle niet.

### Beoordeling in stap 6

De tekst wacht op afzonderlijk akkoord. De test van Alleen analyse laadde de directe GA4-tag, waarvan de publieke configuratie ook een Ads-bestemming bevat. De runtime bouwde daarbij een aanvullend `/ccm/collect`-verzoek met een apart klik-ID op. Bij conversietoestemming kwam in een aanvullend verzoek de onbewerkte URL voor. Stel de passages over minimale URL-gegevens en de afbakening van Alleen analyse pas definitief vast nadat deze paden zijn gecorrigeerd en veilig geverifieerd. De geteste e-mailwaarde verscheen niet in meetverzoeken. Verifieer de geconfigureerde automatische gebruikersgegevens en `user_data` ook bij overige relevante triggers vóór toepassing van de tekst. [Testresultaten stap 6](TEST_RESULTS.md#63--url-en-gebruikersgegevens)

## Cookiebanner

Behoud de drie gelijkwaardige knoppen en de bestaande vormgeving. Voorgestelde toelichting in de banner:

> We onthouden uw keuze. Met Alleen analyse staat u websiteanalyse met Google Analytics en Contentsquare toe. Kiest u ook conversiemeting, dan meten we met Google Ads onder meer bezoeken van 60 seconden, klikken op telefoon- en e-maillinks en geslaagde aanvragen. Advertentiepersonalisatie staat uit. U kunt uw keuze later wijzigen via Cookie-instellingen. Lees het Cookiebeleid.

## Cookiebeleid

### Paragraaf 2 · Welke opslag gebruiken wij?

> Wij onthouden uw keuze met functionele browseropslag. Op basis van uw keuze Alleen analyse gebruiken wij Google Analytics 4 en Contentsquare voor websiteanalyse. Kiest u Analyse + conversiemeting, dan staat u daarnaast meting voor Google Ads toe. U kunt beide doelen weigeren en uw keuze later wijzigen via Cookie-instellingen. Wij gebruiken deze toestemming niet voor gepersonaliseerde advertenties.

Voorgestelde toelichting bij de `_gcl_*`-cookies — «Helpt na toestemming een Google Ads-klik te koppelen aan gemeten betrokkenheid of contactintentie, zoals een bezoek van 60 seconden, een klik op een telefoon- of e-maillink of een geslaagde aanvraag.» Bevestig de bestaande bewaartermijn voor de daadwerkelijk gebruikte cookies voordat de tabel wordt gepubliceerd.

### Paragraaf 4 · Google Analytics en Google Ads-conversiemeting

> Met uw toestemming voor websiteanalyse gebruiken wij Google Analytics 4 voor gegevens over paginaweergaven, sessies en betrokkenheid. De keuze Alleen analyse geeft geen toestemming voor Google Ads-conversiemeting.
>
> Als u ook conversiemeting toestaat, meten wij op reguliere pagina’s onder meer het bereiken van 60 seconden nadat de meting op een pagina is gestart, klikken op telefoon- en e-maillinks en geslaagde contact- en offerteaanvragen. Een klik of timer geeft aan dat er belangstelling kan zijn en betekent niet dat er een aanvraag is ontvangen. Een geslaagde formulierverzending kan als meetgebeurtenis worden vastgelegd in Google Analytics en als conversie worden geïmporteerd in Google Ads. Bepaalde acties kunnen ook rechtstreeks door een Google Ads-tag worden gemeten. Wij gebruiken deze metingen om inzicht te krijgen in betrokkenheid en advertentieprestaties.
>
> Voor conversiemeting beperken wij de meegestuurde pagina-URL tot het domein en pad, met toegestane Google-klik-ID’s wanneer die nodig zijn voor advertentieattributie. Andere URL-parameters, formulierinhoud en contact- of projectgegevens horen niet bij deze meting. Wij geven geen toestemming voor advertentiepersonalisatie of het gebruik van aangeleverde persoonsgegevens voor verbeterde conversies.

Voeg de derde alinea alleen toe nadat de URL-beperking voor **alle** Ads-gerelateerde requests geldt, klik-ID’s buiten de toegestane situatie zijn gecontroleerd en de automatisch ingestelde verwerking van gebruikersgegevens in de gepubliceerde tags is nagegaan. Bevestig afzonderlijk de bestaande GA4- en Ads-bewaartermijnen en laat de huidige alinea daarover daarna aansluiten.

## Privacyverklaring

### Paragraaf 7 · Delen van gegevens met derden

Vervang de vermelding van Google Analytics en Google Ads door:

> Google Analytics voor websiteanalyse en Google Ads voor advertentieattributie en meting van betrokkenheid en contactintentie. Wij gebruiken deze diensten na de toestemming die voor het betreffende doel nodig is. Betrokkenheid en contactintentie kunnen onder meer blijken uit de tijd op een pagina, een telefoon- of e-mailklik en een geslaagde contact- of offerteaanvraag.

### Paragraaf 8 · Websiteanalyse, conversiemeting en cookies

> Met uw toestemming voor websiteanalyse gebruiken wij Google Analytics 4 en Contentsquare om te zien hoe de website wordt gebruikt. Kiest u ook voor conversiemeting, dan meten wij met Google Ads onder meer bezoeken van 60 seconden, telefoon- en e-mailklikken en geslaagde contact- en offerteaanvragen. Het website-event voor geslaagde formulierverzendingen bevat het formuliertype. Google Ads kan dit als GA4-conversie ontvangen. Sommige acties worden ook via een afzonderlijke Ads-tag gemeten.
>
> Wij beperken de pagina-URL voor de meting tot het domein en pad en, bij de toepasselijke advertentietoestemming, toegestane Google-klik-ID’s. Formulierinhoud, contactgegevens en projectgegevens horen niet bij deze meting. Wij geven geen toestemming voor verwerking van aangeleverde persoonsgegevens voor advertentiedoeleinden of voor advertentiepersonalisatie.
>
> U kunt beide doelen weigeren, alleen websiteanalyse toestaan of ook conversiemeting toestaan. U kunt uw keuze altijd intrekken of wijzigen via Cookie-instellingen. Zie het Cookiebeleid voor de gebruikte cookies, de bewaartermijnen en de ontvangers.

Behoud de bestaande, afzonderlijke uitleg van Contentsquare en de bediening van de knop Cookie-instellingen. Gebruik de tweede alinea pas nadat de definitieve dataminimalisatie en werking van de tags zijn bevestigd.

## Te besluiten en te verifiëren

- Behoud de bestaande timer, klik- en formulieracties, native Google Ads-conversies, GA4-imports en primaire/secundaire instellingen. Bevestig in een veilige testomgeving wanneer de native en geïmporteerde acties op dezelfde aanvraag reageren en hoe die acties in Google Ads worden toegerekend.
- Kies met de beheerder één ondersteunde initialisatie van het bestaande GA4-meet-ID die alleen-analyse en de native GTM-paden respecteert. Voorstel is om de ondersteunde Google-tagbestemmingen of GA4-tagconfiguratie in een niet-gepubliceerde GTM-werkruimte voor te bereiden. Zet een enkele native of GA4-conversie alleen anders in als daar afzonderlijk toestemming voor wordt gegeven. [Google over bestaande tagconfiguraties](https://developers.google.com/tag-platform/devguides/existing)
- Verifieer met de beheerder welke Ads-tag of automatische Google-component de ongefilterde URL bepaalt. Test in een niet-gepubliceerde werkruimte de bestaande klik-ID’s en een synthetische extra queryparameter op zowel gelabelde conversieverzoeken als aanvullende meetverzoeken. Controleer of automatische herkenning en de `user_data`-koppeling de geweigerde toestemming in elk relevant pad respecteren. Verander de bestaande consentwaarden pas na afzonderlijke toestemming. [Google over Consent Mode](https://support.google.com/google-ads/answer/13802165?hl=en)
