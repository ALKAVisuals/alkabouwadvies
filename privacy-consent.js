(function () {
    'use strict';

    const CONSENT_KEY = 'tbaConsent';
    const CONSENT_VERSION = '2026-10-02';
    const CONSENT_MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000;
    const MEASUREMENT_ID = 'G-3LX2KFD76S';
    const CONTENTSQUARE_TAG_ID = '75e1b0df2acc7';
    const tagManagerContainer = document.currentScript?.dataset.gtmContainer;
    const PRODUCTION_HOSTS = new Set(['technischbouwadvies.nl', 'www.technischbouwadvies.nl']);
    const ALLOWED_FORMS = new Set(['contact', 'contactaanvraag', 'offerteaanvraag']);
    const ALLOWED_CLICK_IDS = new Set(['gclid', 'gbraid', 'wbraid']);
    const CLICK_ID_PATTERN = /^[A-Za-z0-9_-]{10,200}$/;
    let measurementLoaded = false;
    let contentsquareLoaded = false;
    let tagManagerLoaded = false;

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        wait_for_update: 500
    });

    function readConsent() {
        try {
            const parsed = JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null');
            if (!parsed || parsed.version !== CONSENT_VERSION) return null;
            if (parsed.analytics !== 'granted' && parsed.analytics !== 'denied') return null;
            if (parsed.ads !== 'granted' && parsed.ads !== 'denied') return null;
            const age = Date.now() - Date.parse(parsed.updatedAt);
            if (!Number.isFinite(age) || age < 0 || age > CONSENT_MAX_AGE_MS) return null;
            return parsed;
        } catch (error) {
            return null;
        }
    }

    function writeConsent(choice) {
        const consent = {
            analytics: choice === 'denied' ? 'denied' : 'granted',
            ads: choice === 'ads' ? 'granted' : 'denied',
            version: CONSENT_VERSION,
            updatedAt: new Date().toISOString()
        };
        try {
            localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
            localStorage.removeItem('cookieConsent');
        } catch (error) {
            // De keuze blijft voor deze pagina actief wanneer browseropslag niet beschikbaar is.
        }
        return consent;
    }

    function cleanPath() {
        return window.location.pathname || '/';
    }

    function measurementPageLocation(includeClickIds) {
        const measuredUrl = new URL(`${window.location.origin}${cleanPath()}`);
        if (!includeClickIds) return measuredUrl.toString();
        const currentUrl = new URL(window.location.href);
        ALLOWED_CLICK_IDS.forEach((parameter) => {
            const value = currentUrl.searchParams.get(parameter);
            if (value && CLICK_ID_PATTERN.test(value)) measuredUrl.searchParams.set(parameter, value);
        });
        return measuredUrl.toString();
    }

    function mayLoadAnalytics(consent) {
        return consent?.analytics === 'granted' && PRODUCTION_HOSTS.has(window.location.hostname);
    }

    function loadContentsquare(consent) {
        if (!mayLoadAnalytics(consent) || contentsquareLoaded) return;
        contentsquareLoaded = true;
        window._uxa = window._uxa || [];

        const script = document.createElement('script');
        script.async = true;
        script.crossOrigin = 'anonymous';
        script.src = `https://t.contentsquare.net/uxa/${CONTENTSQUARE_TAG_ID}.js`;
        script.dataset.tbaContentsquare = 'true';
        document.head.appendChild(script);
    }

    function mayTrackLead(consent) {
        return mayLoadAnalytics(consent) && consent?.ads === 'granted';
    }

    function loadTagManager() {
        if (!tagManagerContainer || tagManagerLoaded) return;
        tagManagerLoaded = true;
        const script = document.createElement('script');
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(tagManagerContainer)}`;
        document.head.appendChild(script);
    }

    function loadMeasurement(consent) {
        if (!mayLoadAnalytics(consent)) return;
        loadContentsquare(consent);
        if (!measurementLoaded && document.referrer) {
            const referrer = new URL(document.referrer);
            if (referrer.protocol === 'https:' || referrer.protocol === 'http:') {
                window.gtag('set', { page_referrer: referrer.origin + referrer.pathname });
            }
        }
        const adsConsent = consent.ads === 'granted' ? 'granted' : 'denied';
        // Redact before a withdrawal and restore click IDs only after the grant is queued.
        if (adsConsent === 'denied') {
            window.gtag('set', { ads_data_redaction: true, page_location: measurementPageLocation(false) });
        }
        window.gtag('consent', 'update', {
            analytics_storage: 'granted',
            ad_storage: adsConsent,
            // Conversion consent does not include enhanced conversions or customer data.
            ad_user_data: 'denied',
            ad_personalization: 'denied'
        });
        if (adsConsent === 'granted') {
            window.gtag('set', { ads_data_redaction: false, page_location: measurementPageLocation(true) });
        }
        if (!measurementLoaded) {
            window.gtag('js', new Date());
            measurementLoaded = true;
            window.gtag('config', MEASUREMENT_ID, {
                page_path: cleanPath(),
                allow_google_signals: false,
                allow_ad_personalization_signals: false,
                send_page_view: true
            });

            const script = document.createElement('script');
            script.async = true;
            script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(MEASUREMENT_ID)}`;
            script.dataset.tbaAnalytics = 'true';
            document.head.appendChild(script);
        }
        if (adsConsent === 'granted') loadTagManager();
    }

    function removeGoogleCookies(includeAnalytics) {
        const cookiePattern = includeAnalytics
            ? /^(?:_ga(?:_|$)|_gcl_)/
            : /^_gcl_/;
        document.cookie.split(';').forEach((cookie) => {
            const name = cookie.split('=')[0].trim();
            if (!cookiePattern.test(name)) return;
            document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
            document.cookie = `${name}=; Max-Age=0; path=/; domain=.technischbouwadvies.nl; SameSite=Lax`;
        });
    }

    function removeContentsquareCookies() {
        document.cookie.split(';').forEach((cookie) => {
            const name = cookie.split('=')[0].trim();
            if (!name.startsWith('_cs_')) return;
            document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
            document.cookie = `${name}=; Max-Age=0; path=/; domain=.technischbouwadvies.nl; SameSite=Lax`;
        });
    }

    function revokeMeasurement() {
        if (typeof window.gtag === 'function') {
            window.gtag('set', { ads_data_redaction: true, page_location: measurementPageLocation(false) });
            window.gtag('consent', 'update', {
                analytics_storage: 'denied',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied'
            });
        }
        window._uxa = window._uxa || [];
        window._uxa.push(['optout']);
        removeGoogleCookies(true);
        removeContentsquareCookies();
        if (measurementLoaded || contentsquareLoaded) {
            window.setTimeout(() => window.location.reload(), 0);
        }
    }

    function policyHref() {
        return window.location.pathname.includes('/blog/') ? '../cookiebeleid.html' : 'cookiebeleid.html';
    }

    function createBanner() {
        document.querySelectorAll('#cookie-consent, .cookie-consent').forEach((oldBanner) => oldBanner.remove());
        const existingBanner = document.getElementById('tba-consent');
        if (existingBanner) return existingBanner;

        const banner = document.createElement('section');
        banner.className = 'tba-consent';
        banner.id = 'tba-consent';
        banner.hidden = true;
        banner.setAttribute('role', 'dialog');
        banner.setAttribute('aria-modal', 'false');
        banner.setAttribute('aria-labelledby', 'tba-consent-title');
        banner.setAttribute('aria-describedby', 'tba-consent-description');
        banner.innerHTML = `
            <div class="tba-consent__inner">
                <div class="tba-consent__copy">
                    <strong id="tba-consent-title" tabindex="-1">Uw keuze voor analyse en conversiemeting</strong>
                    <p id="tba-consent-description">Kies voor websiteanalyse met Google Analytics en Contentsquare, of ook voor Google Ads-conversiemeting. Bij Alleen analyse kan Google een beperkt meetsignaal naar de gekoppelde Ads-bestemming sturen. U kunt uw keuze later wijzigen via Cookie-instellingen. <a href="${policyHref()}">Cookiebeleid</a></p>
                </div>
                <div class="tba-consent__actions">
                    <button class="tba-consent__button" type="button" data-consent-choice="denied">Weigeren</button>
                    <button class="tba-consent__button" type="button" data-consent-choice="analytics">Alleen analyse</button>
                    <button class="tba-consent__button" type="button" data-consent-choice="ads">Analyse + conversiemeting</button>
                </div>
            </div>`;
        document.body.appendChild(banner);
        return banner;
    }

    function ensureSettingsLinks() {
        document.querySelectorAll('.footer-legal').forEach((footer) => {
            if (footer.querySelector('[data-cookie-settings]')) return;
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'tba-cookie-settings';
            button.dataset.cookieSettings = '';
            button.textContent = 'Cookie-instellingen';
            footer.appendChild(button);
        });
    }

    function ensureAsset(type, href) {
        const selector = type === 'style'
            ? `link[rel="stylesheet"][href$="${href}"]`
            : `script[src$="${href}"]`;
        if (document.querySelector(selector)) return;
        const asset = document.createElement(type === 'style' ? 'link' : 'script');
        if (type === 'style') {
            asset.rel = 'stylesheet';
            asset.href = href;
            document.head.appendChild(asset);
            return;
        }
        asset.src = href;
        asset.defer = true;
        document.body.appendChild(asset);
    }

    function initialiseConsent() {
        ensureSettingsLinks();

        const banner = createBanner();
        const title = banner.querySelector('#tba-consent-title');
        const initialTitle = title.textContent;
        const settings = document.createElement('div');
        settings.className = 'tba-consent__settings';
        settings.hidden = true;
        const currentChoice = document.createElement('span');
        const closeButton = document.createElement('button');
        closeButton.type = 'button';
        closeButton.className = 'tba-cookie-settings';
        closeButton.textContent = 'Sluiten';
        settings.append(currentChoice, closeButton);
        banner.querySelector('.tba-consent__copy').appendChild(settings);
        let settingsTrigger = null;
        let consent = readConsent();

        function setBannerVisible(visible) {
            if (banner.hidden === !visible) return;
            banner.hidden = !visible;
            document.dispatchEvent(new Event('tba:consent-visibility'));
        }

        function closeSettings() {
            setBannerVisible(!consent);
            title.textContent = initialTitle;
            settings.hidden = true;
            settingsTrigger?.focus({ preventScroll: true });
            settingsTrigger = null;
        }

        function applyChoice() {
            closeSettings();
            if (consent?.analytics !== 'granted') {
                revokeMeasurement();
                return;
            }
            loadMeasurement(consent);
            if (consent.ads !== 'granted') {
                removeGoogleCookies(false);
                // Reload without the Ads container after withdrawing Ads consent.
                if (tagManagerLoaded) window.setTimeout(() => window.location.reload(), 0);
            }
        }

        new ResizeObserver(() => {
            document.documentElement.style.setProperty('--tba-consent-space', `${banner.offsetHeight}px`);
        }).observe(banner);

        setBannerVisible(!consent);
        if (consent) loadMeasurement(consent);

        banner.addEventListener('click', (event) => {
            const choice = event.target.closest('[data-consent-choice]')?.dataset.consentChoice;
            if (!['denied', 'analytics', 'ads'].includes(choice)) return;
            consent = writeConsent(choice);
            applyChoice();
        });

        window.addEventListener('storage', (event) => {
            if (event.key !== CONSENT_KEY && event.key !== null) return;
            const updated = readConsent();
            const analyticsWithdrawn = consent?.analytics === 'granted' && updated?.analytics !== 'granted';
            const adsWithdrawn = consent?.ads === 'granted' && updated?.ads !== 'granted';
            if (!analyticsWithdrawn && !adsWithdrawn) return;
            consent = updated;
            applyChoice();
        });

        closeButton.addEventListener('click', closeSettings);
        banner.addEventListener('keydown', (event) => {
            if (event.key !== 'Escape' || !settingsTrigger) return;
            event.preventDefault();
            closeSettings();
        });

        document.addEventListener('click', (event) => {
            const trigger = event.target.closest('[data-cookie-settings]');
            if (!trigger) return;
            settingsTrigger = trigger;
            title.textContent = 'Cookievoorkeuren';
            const choice = consent?.analytics === 'granted'
                ? (consent.ads === 'granted' ? 'ads' : 'analytics')
                : 'denied';
            const label = consent ? banner.querySelector(`[data-consent-choice="${choice}"]`).textContent : 'Nog geen keuze';
            currentChoice.textContent = consent ? `Huidige keuze · ${label}` : label;
            settings.hidden = false;
            setBannerVisible(true);
            title.focus({ preventScroll: true });
        });
    }

    window.tbaTrackLead = function (formType) {
        if (!ALLOWED_FORMS.has(formType) || !mayTrackLead(readConsent()) || typeof window.gtag !== 'function') return false;
        window.gtag('event', 'generate_lead', { form_type: formType });
        return true;
    };

    ensureAsset('style', window.location.pathname.includes('/blog/') ? '../privacy-consent.css' : 'privacy-consent.css');

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialiseConsent);
    else initialiseConsent();
}());
