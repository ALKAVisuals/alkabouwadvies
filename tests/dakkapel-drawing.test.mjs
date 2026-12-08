import { readFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { test } from 'node:test';

const page = () => readFile(new URL('../_site/bouwtekening-dakkapel.html', import.meta.url), 'utf8');
test('the drawing landing page uses its own URL and keeps the original Netlify lead route', async () => {
    const html = await page();
    assert.match(html, /rel="canonical" href="https:\/\/technischbouwadvies\.nl\/bouwtekening-dakkapel\.html"/);
    assert.match(html, /name="form-name" value="offerteaanvraag"/);
    assert.match(html, /name="bron" value="bouwtekening-dakkapel-landingspagina"/);
    assert.match(html, /<option value="dakkapel" selected>Dakkapel<\/option>/);
    assert.match(html, /landing-hero[\s\S]*?class="gold-button" href="#aanvraag"/);
    assert.match(html, /await fetch\('\/', \{ method: 'POST'[\s\S]*?if \(!response\.ok\)[\s\S]*?tbaTrackLead\('offerteaanvraag'\)/);
    assert.doesNotMatch(html, /<form[^>]*data-netlify=/);
});
test('existing and new elevations precede the workflow and quote form', async () => {
    const html = await page();
    for (const id of ['example-title', 'steps-title', 'form-title']) assert.match(html, new RegExp(`id="${id}"`));
    assert.match(html, /id="example-title"[\s\S]*?id="gevel-bestaand"[\s\S]*?id="gevel-ontwerp"[\s\S]*?id="steps-title"[\s\S]*?id="form-title"/);
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1);
    assert.doesNotMatch(html, /Wietse|Kruisstraat/);
});
test('shared navigation separates drawings from permits for desktop and mobile', async () => {
    const js = await readFile(new URL('../_site/site-header.js', import.meta.url), 'utf8');
    assert.match(js, /label: 'Bouwtekeningen'[\s\S]*?\['bouwtekening-dakkapel\.html', 'Dakkapel tekenen'/);
    assert.match(js, /label: 'Vergunningen'[\s\S]*?\['dakkapel\.html', 'Dakkapelvergunning'/);
    assert.match(js, /function prepareMobileServicesMenu\(\)[\s\S]*?desktopServiceGroups\.forEach/);
    const permits = await readFile(new URL('../_site/dakkapel.html', import.meta.url), 'utf8');
    assert.match(permits, /<h1[^>]*>Hulp nodig bij uw dakkapelvergunning\?<\/h1>/);
});


test('the first workflow card separates required context from optional examples', async () => {
    const html = await page();
    const card = html.match(/<article class="step-card step-card--intake process-copy">([\s\S]*?)<\/article>/)?.[1];
    assert.ok(card);
    assert.match(card, /Vertel wat u wilt aanpassen[\s\S]*?Een korte omschrijving[\s\S]*?Voeg toe wat u al heeft[\s\S]*?Optioneel/);
    assert.match(html, /Archief(?:<wbr>)?tekening[\s\S]*?Schets[\s\S]*?Foto/);
    const upload = html.match(/<input[^>]*name="schets-foto"[^>]*>/)?.[0];
    assert.ok(upload);
    assert.doesNotMatch(upload, /\brequired\b/);
});


test('the workflow uses three ordered pairs with anchors and reduced-motion protection', async () => {
    const html = await page();
    assert.equal((html.match(/<li id="werkwijze-[^"]+" class="process-step"/g) || []).length, 3);
    assert.equal((html.match(/class="process-visual process-visual--/g) || []).length, 3);
    assert.match(html, /aria-label="Stappen van onze werkwijze"[\s\S]*?href="#werkwijze-aanvraag"[\s\S]*?href="#werkwijze-offerte"[\s\S]*?href="#werkwijze-uitwerking"/);
    assert.match(html, /@media \(min-width: 1024px\) and \(min-height: 640px\) and \(prefers-reduced-motion: no-preference\)\s*\{\s*\.process-step \{ position: sticky/);
    assert.match(html, /class="steps-section dormer-process"[\s\S]*?id="aanvraag"/);
});


test('the first visual card uses illustrative reference sheets without extra controls', async () => {
    const html = await page();
    const card = html.match(/<div class="process-visual process-visual--intake">([\s\S]*?)<\/figure>/)?.[1];
    assert.ok(card);
    assert.match(card, /intake-montage__sheet--archive[\s\S]*?Archieftekening/);
    assert.match(card, /intake-montage__sheet--sketch[\s\S]*?Schets/);
    assert.match(card, /intake-montage__sheet--photo[\s\S]*?loading="lazy"[\s\S]*?>Foto<\//);
    assert.doesNotMatch(card, /<(?:button|input|a)\b/);
});

test('the desktop stack uses equal rows and changes progress at the sticky anchor', async () => {
    const html = await page();
    assert.match(html, /\.process-steps\s*\{\s*grid-auto-rows: 1fr/);
    assert.match(html, /stacks \? scrollY \+ 1 >= destinations\[i\]/);
    assert.match(html, /translateX\(-2\.75rem\)/);
    assert.match(html, /clip-path: inset\(0 0 0 100%\)/);
    assert.match(html, /translateY\(1\.5rem\)/);
});

test('deep links, focus and live motion preferences share the same step positions', async () => {
    const html = await page();
    assert.match(html, /function goToLinkedStep\(\)[\s\S]*?destinations\[index\]/);
    assert.match(html, /addEventListener\('hashchange', goToLinkedStep\)/);
    assert.match(html, /addEventListener\('focusin',[\s\S]*?destinations\[index\]/);
    assert.match(html, /reduced\.addEventListener\?\.\('change',[\s\S]*?configureMotion\(\)/);
    assert.match(html, /enters-without-transition[\s\S]*?transition: none/);
});

test('the source ALKA step easing and interruptible navigation drive the TBA rail', async () => {
    const html = await page();
    assert.match(html, /Math\.min\(1800, Math\.max\(700, Math\.abs\(distance\) \* 0\.55\)\)/);
    assert.match(html, /animateToStep\(destinations\[index\]\)/);
    assert.match(html, /addEventListener\("wheel", stopNavigation/);
    assert.match(html, /scaleY\(var\(--process-progress, 0\)\)/);
});

test('the workflow connects contractor input to the technical drawing without a new requirement', async () => {
    const html = await page();
    assert.match(html, /Stuur gerust een schetsontwerp, archieftekening, foto of een voorstel/);
    assert.match(html, /Informatie van uw aannemer[\s\S]*?Bijvoorbeeld een voorstel voor de dakkapel/);
    assert.match(html, /technische bouwtekening van de bestaande en de nieuwe situatie[\s\S]*?stemmen we die eerst met u af/);
    assert.match(html, /Technische bouwtekening<\/p>[\s\S]*?Hetzelfde gevelaanzicht op dezelfde schaal/);
});

test('the true project example compares the original dormer with the first widening proposal', async () => {
    const html = await page();
    const before = html.match(/<img id="gevel-bestaand"[^>]+>/)?.[0];
    const after = html.match(/<img id="gevel-ontwerp"[^>]+>/)?.[0];
    assert.match(before, /dakkapel-gevel-bestaand\.webp.*width="458" height="373".*bestaande dakkapel.*grondlijn/);
    assert.match(after, /dakkapel-gevel-ontwerp\.webp.*width="458" height="373".*eerste ontwerp.*bredere dakkapel/);
    assert.match(html, /eerste voorstel om de bestaande dakkapel te verbreden/);
});

test('the three ad-landing steps keep the promise and offer clear without dimensions', async () => {
    const html = await page();
    const flow = html.match(/id="steps-title">Van uw plan naar een dakkapeltekening[\s\S]*?<\/section>/)?.[0];
    assert.ok(flow);
    assert.match(flow, /vrijblijvende offerte voor uw dakkapeltekening/);
    assert.match(flow, /welke tekeningen u krijgt, wat het kost/);
    assert.match(flow, /bestaande en de nieuwe situatie[\s\S]*?tekeningen als PDF/);
    const copy = [...flow.matchAll(/<article class="step-card[^"]* process-copy">([\s\S]*?)<\/article>/g)];
    assert.equal(copy.length,3);
    for (const card of copy) assert.doesNotMatch(card[1],/\bmaten\b|\bafmetingen\b|\d+(?:[.,]\d+)?\s*(?:mm|cm|m)\b/);
});

test('quote and output each show a labeled document without prices or client data', async () => {
    const html = await page();
    assert.match(html, /process-sheet process-quote-sheet[\s\S]*?Voorbeeld[\s\S]*?Tekenwerk[\s\S]*?Oplevering[\s\S]*?Prijs vooraf/);
    const pair = html.match(/<div class="process-drawing-pair">([\s\S]*?)<\/div>/)?.[1];
    assert.ok(pair);
    assert.match(pair, /<figcaption>Bestaand<\/figcaption>[\s\S]*?<figcaption>Nieuw<\/figcaption>/);
    assert.match(pair, /dakkapel-gevel-bestaand\.webp[\s\S]*dakkapel-gevel-ontwerp\.webp/);
});

test('the full ad landing page offers the drawing preview and answers cost and scope questions', async () => {
    const html = await page();
    assert.match(html, /Bouwtekening voor uw dakkapel laten maken/);
    assert.match(html, /class="hero-example-link" href="#example-title"/);
    assert.match(html, /id="price-title"[\s\S]*?id="example-title"[\s\S]*?id="steps-title"[\s\S]*?id="aanvraag"[\s\S]*?id="dormer-faq-title"/);
    assert.match(html, /Wat kost een bouwtekening voor een dakkapel\?/);
    const faq = html.slice(html.indexOf('id="dormer-faq-title"'), html.indexOf('</main>'));
    assert.equal((faq.match(/<summary>/g) ?? []).length, 13);
    for (const title of ['Prijs en levertijd', 'Wat u al heeft', 'Tekeningen en vergunning']) {
        assert.match(faq, new RegExp('<h3[^>]+>' + title + '</h3>'));
    }
    assert.match(faq, /Kan ik een aanvraag doen zonder oude bouwtekeningen\?/);
    assert.match(faq, /<strong>5 werkdagen<\/strong>/);
    assert.match(faq, /Kunnen jullie ook de vergunningsaanvraag indienen\?<\/summary>\s*<p>Ja\.[^<]+Dit is een extra dienst[^<]+<a href="dakkapel.html">vergunningbegeleiding<\/a>/);
});

test('the review section displays genuine excerpts with project context and a public source', async () => {
    const html = await page();
    const source = JSON.parse(await readFile(new URL('../aanbouw-uitbouw-reviews.json', import.meta.url), 'utf8'));
    const reviews = html.match(/<section class="dormer-reviews"[\s\S]*?<\/section>/)?.[0];
    assert.ok(reviews);
    assert.ok(html.indexOf('id="dormer-reviews-title"') < html.indexOf('id="aanvraag"'));
    const cards = [...reviews.matchAll(/<figure class="dormer-review">([\s\S]*?)<\/figure>/g)];
    assert.equal(cards.length, 3);
    for (const [_, card] of cards) {
        const name = card.match(/<figcaption>([^<]+)/)?.[1].trim();
        const excerpt = card.match(/<blockquote><p>“([^”]+)”/)?.[1];
        const entry = source.find(r => r.name === name);
        assert.ok(entry?.rating === 5 && excerpt && entry.text.includes(excerpt));
        assert.match(card, /Google-review, fragment/);
    }
    assert.match(reviews, /https:\/\/www\.google\.com\/maps\//);
});

test('additional rotating cards are distinct excerpts from the same existing review source', async () => {
    const html = await page();
    const source = JSON.parse(await readFile(new URL('../aanbouw-uitbouw-reviews.json', import.meta.url), 'utf8'));
    const cards = [...html.matchAll(/<figure class="dormer-review">([\s\S]*?)<\/figure>/g)];
    assert.equal(cards.length, 8);
    const names = new Set();
    for (const [_, card] of cards) {
        const name = card.match(/<figcaption>([^<]+)/)?.[1].trim();
        const excerpt = card.match(/<blockquote><p>“([^”]+)”/)?.[1];
        assert.ok(!names.has(name));
        names.add(name);
        assert.ok(excerpt && source.find(r => r.name === name)?.text.includes(excerpt));
    }
    assert.match(html, /data-dormer-review-toggle/);
    assert.match(html, /src="drawing-reviews\.js" defer/);
    const reviewScript = await readFile(new URL('../drawing-reviews.js', import.meta.url), 'utf8');
    assert.match(reviewScript, /current\.replaceChildren\(\.\.\.card\.children\)/);
    assert.match(reviewScript, /let paused = motion\.matches/);
});

test('review transitions fade only the content and respect reduced motion', async () => {
    const html = await page();
    assert.match(html, /is-review-leaving > \* \{ animation: dormer-review-out/);
    assert.match(html, /is-review-new > \* \{ animation: dormer-review-in/);
    assert.match(html, /transform: translateY\(9px\)/);
    const reviewScript = await readFile(new URL('../drawing-reviews.js', import.meta.url), 'utf8');
    assert.match(reviewScript, /if \(motion.matches\) \{\s*replaceContent\(\);/);
});

test('the preview aligns the starting price and separates permit drawings from filing', async () => {
    const html = await page();
    assert.match(html, /class="hero-price">Vanaf €250 incl\. btw/);
    assert.match(html, /id="price-title"[\s\S]*?class="price-amount">Vanaf €250 incl\. btw[\s\S]*?uiteindelijke prijs hangt af/);
    assert.match(html, /id="permit-drawing-title">Tekening nodig voor uw vergunningsaanvraag\?[\s\S]*?href="dakkapel\.html"[\s\S]*?is een aparte dienst/);
    const flow = html.match(/id="steps-title"[\s\S]*?<\/section>/)?.[0];
    assert.doesNotMatch(flow, /€250|[0-9]+ (?:mm|cm|m)\b/);
});
