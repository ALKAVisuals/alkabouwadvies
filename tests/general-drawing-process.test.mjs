import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('general drawing landing page offers four accessible process cards before the unchanged quote form', async () => {
    const html = await readFile(new URL('../_site/bouwtekening-laten-maken.html', import.meta.url), 'utf8');
    const flow = html.match(/<section[^>]*data-general-process>[\s\S]*?<\/section>/)?.[0];
    assert.ok(flow);
    const ids = ['ontwerp', 'tekenwerk', 'vergunning', 'aannemer'];
    for (const id of ids) {
        assert.match(flow, new RegExp('href="#werkwijze-' + id + '"'));
        assert.match(flow, new RegExp('id="werkwijze-' + id + '" class="process-step"'));
    }
    assert.equal((flow.match(/data-process-step>/g) ?? []).length, 4);
    assert.equal((flow.match(/<img [^>]+projectvoorbeelden\/keuken-/g) ?? []).length, 6);
    assert.equal((flow.match(/aria-haspopup="dialog"/g) ?? []).length, 6);
    assert.match(flow, /Bestaande situatie/);
    assert.match(flow, /Voorkeursontwerp/);
    assert.match(html, /<dialog class="tba-plan-dialog" aria-labelledby="tba-plan-dialog-title"/);
    assert.match(flow, /Uitsneden uit een echt ontwerptraject/);
    assert.match(flow, /<strong>Plattegronden<\/strong>[\s\S]*<strong>Gevelaanzichten<\/strong>[\s\S]*<strong>Doorsnede<\/strong>/);
    assert.doesNotMatch(flow, /complete-tekening-presentatie/);
    assert.match(flow, /Vergunningbegeleiding is een aparte dienst/);
    assert.match(flow, /Afstemming met uw aannemer spreken we apart af/);
    assert.match(flow, /href="#aanvraag">Vraag een offerte aan voor uw bouwtekening/);
    assert.match(html, /id="aanvraag"/);
    assert.doesNotMatch(flow, /Ferry|Janssen|\.pdf\b|private-preview/i);
});

test('header quote links on both drawing pages lead to their own request section', async () => {
    const source = await readFile(new URL('../_site/site-header.js', import.meta.url), 'utf8');
    assert.match(source, /hasDrawingRequest\s*=\s*\(filename === 'bouwtekening-laten-maken.html' \|\| filename === 'bouwtekening-aanbouw-uitbouw.html'\)\s*&& document.getElementById\('aanvraag'\)/);
    assert.match(source, /link.href = hasDrawingRequest \? '#aanvraag' : contactHref/);
    for (const file of ['bouwtekening-laten-maken.html', 'bouwtekening-aanbouw-uitbouw.html']) {
        const html = await readFile(new URL('../_site/' + file, import.meta.url), 'utf8');
        assert.match(html, /id="aanvraag"/);
        assert.match(html, /href="#aanvraag" class="tba-nav-cta"/);
        assert.match(html, /href="#aanvraag" class="tba-mobile-cta"/);
    }
});

test('all three drawing pages have identical headers and footers with distinct drawing and permit links', async () => {
    const records = await Promise.all(['bouwtekening-laten-maken.html', 'bouwtekening-dakkapel.html', 'bouwtekening-aanbouw-uitbouw.html'].map(async file => {
        const html = await readFile(new URL('../_site/' + file, import.meta.url), 'utf8');
        return {
            header: html.match(/<header\b[^>]*class="tba-site-header[^"]*"[\s\S]*?<\/header>/)?.[0],
            footer: html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0],
        };
    }));
    assert.ok(records[0].header && records[0].footer);
    assert.deepEqual(records[1], records[0]);
    assert.deepEqual(records[2], records[0]);
    for (const [file, label] of [
        ['bouwtekening-laten-maken.html', 'Bouwtekeningen laten maken'],
        ['bouwtekening-dakkapel.html', 'Dakkapel tekenen'],
        ['bouwtekening-aanbouw-uitbouw.html', 'Aanbouw &amp; uitbouw tekenen'],
        ['dakkapel.html', 'Dakkapelvergunning'],
        ['aanbouw-uitbouw.html', 'Aanbouwvergunning'],
    ]) assert.ok(records[0].footer.includes(`href="${file}">${label}</a>`));
});

test('drawing page intros keep the price, delivery conditions and quote action specific to the service', async () => {
    const read = async file => readFile(new URL('../_site/' + file, import.meta.url), 'utf8');
    const capture = html => html.match(/<section class="landing-hero"[\s\S]*?<\/section>/)?.[0];
    const [general, dormer, extension] = (await Promise.all([
        read('bouwtekening-laten-maken.html'), read('bouwtekening-dakkapel.html'), read('bouwtekening-aanbouw-uitbouw.html'),
    ])).map(capture);
    for (const hero of [general, dormer, extension]) {
        assert.match(hero, /Vanaf €250 incl\. btw/);
        assert.match(hero, /class="gold-button" href="#aanvraag"/);
    }
    assert.match(general, /Bouwtekening laten maken voor uw verbouwing/);
    const reviews = JSON.parse(await read('aanbouw-uitbouw-reviews.json'));
    const featuredReview = reviews.find(review => review.name === 'Eren G.');
    assert.ok(general.includes('‘' + featuredReview.text.split('. ')[0] + '.’'));
    assert.match(dormer, /Gebruikelijke levertijd: 5 werkdagen voor het tekenwerk/);
    assert.doesNotMatch(extension, /5 werkdagen/);
    assert.match(extension, /Constructieberekening en vergunningaanvraag zijn aparte diensten/);
});

test('general drawing FAQ answers six questions immediately before the quote form without a fixed delivery promise', async () => {
    const html = await readFile(new URL('../_site/bouwtekening-laten-maken.html', import.meta.url), 'utf8');
    const faq = html.match(/<section class="drawing-faq"[^>]*>[\s\S]*?<\/section>\s*<section class="form-section" id="aanvraag"/)?.[0];
    assert.ok(faq);
    assert.equal((faq.match(/<details>/g) ?? []).length, 6);
    assert.equal((faq.match(/<summary>/g) ?? []).length, 6);
    assert.match(faq, /vanaf €250/);
    assert.match(faq, /niet automatisch een werktekening/);
    assert.match(faq, /vergunningaanvraag indienen[\s\S]*?Ja, als aparte dienst/);
    assert.match(faq, /constructieberekening bij de bouwtekeningen[\s\S]*?Nee/);
    assert.doesNotMatch(faq, /(?:vijf|5) werkdagen/i);
});

test('general drawing quote sends the same Netlify service field as the specialized drawing forms', async () => {
    const read = file => readFile(new URL('../_site/' + file, import.meta.url), 'utf8');
    const pages = await Promise.all(['bouwtekening-laten-maken.html', 'bouwtekening-dakkapel.html', 'bouwtekening-aanbouw-uitbouw.html'].map(read));
    for (const html of pages) {
        const form = html.match(/<form\b[^>]*name="offerteaanvraag"[\s\S]*?<\/form>/)?.[0];
        assert.ok(form);
        assert.match(form, /name="diensten" value="bouwtekening"/);
        assert.doesNotMatch(form, /name="diensten\[\]"/);
    }
});

test('all drawing landing pages use the same local review controls and genuine initial excerpts', async () => {
    const source = JSON.parse(await readFile(new URL('../aanbouw-uitbouw-reviews.json', import.meta.url), 'utf8'));
    for (const file of ['bouwtekening-laten-maken.html', 'bouwtekening-dakkapel.html', 'bouwtekening-aanbouw-uitbouw.html']) {
        const html = await readFile(new URL('../_site/' + file, import.meta.url), 'utf8');
        assert.match(html, /src="drawing-reviews\.js" defer/);
        const block = html.match(/<div class="dormer-reviews-grid"[\s\S]*?<\/div>/)?.[0];
        assert.ok(block);
        const cards = [...block.matchAll(/<blockquote><p>“([^”]+)”<\/p><\/blockquote>\s*<figcaption>([^<]+)</g)];
        assert.equal(cards.length, 3);
        assert.equal(new Set(cards.map(card => card[2].trim())).size, 3);
        for (const [, quote, name] of cards) assert.ok(source.find(item => item.name === name.trim())?.text.includes(quote));
    }
});

test('the three landing pages use their approved project excerpts without mixing examples', async () => {
    const read = name => readFile(new URL('../_site/bouwtekening-' + name + '.html', import.meta.url), 'utf8');
    const [general, dormer, extension] = await Promise.all(['laten-maken','dakkapel','aanbouw-uitbouw'].map(read));
    assert.equal((general.match(/<img[^>]+src="[^"]*complete-tekening-presentatie/g) ?? []).length, 1);
    const assets = ['keuken-bestaande-plattegrond','keuken-voorkeursontwerp','keuken-variant-1','keuken-variant-2','keuken-variant-3','keuken-variant-4','dakkapel-gevel-bestaand','dakkapel-gevel-ontwerp'];
    for (const asset of assets) {
        const assetName = `images/website-2026/projectvoorbeelden/${asset}.webp`;
        assert.ok((asset.startsWith('keuken-') ? general : dormer).includes(assetName));
        const image = await readFile(new URL('../_site/' + assetName, import.meta.url));
        assert.equal(image.toString('ascii', 0, 4), 'RIFF');
        assert.equal(image.toString('ascii', 8, 12), 'WEBP');
        assert.ok(image.length < 105000);
        assert.doesNotMatch(image.toString('ascii'), /EXIF|XMP /);
    }
    const comparison = extension.match(/<div class="dormer-comparison">([\s\S]*?)<\/div>/)?.[1];
    const intake = extension.match(/<li id="werkwijze-aanvraag"([\s\S]*?)<li id="werkwijze-offerte"/)?.[1];
    const delivery = extension.match(/<li id="werkwijze-uitwerking"([\s\S]*?)<\/ol>/)?.[1];
    assert.match(comparison, /keuken-bestaande-plattegrond\.webp[\s\S]*keuken-voorkeursontwerp\.webp/);
    assert.match(intake, /keuken-bestaande-plattegrond\.webp/);
    assert.match(delivery, /complete-tekening-presentatie-768\.webp[\s\S]*Afzonderlijk voorbeeld, niet van de uitbouw hierboven/);
    assert.doesNotMatch(comparison + intake, /complete-tekening-presentatie/);
    assert.doesNotMatch(extension, /Schematisch tekenvoorbeeld/);
    assert.doesNotMatch(extension, /uitbouw-blad-titel/);
});

test('the general drawing page links from the project text to both dedicated drawing pages', async () => {
    const html = await readFile(new URL('../_site/bouwtekening-laten-maken.html', import.meta.url), 'utf8');
    const copy = html.match(/<p class="project-drawing-links">[\s\S]*?<\/p>/)?.[0];
    assert.ok(copy);
    assert.match(copy, /href="\/bouwtekening-dakkapel\.html">bouwtekening voor een dakkapel<\/a>/);
    assert.match(copy, /href="\/bouwtekening-aanbouw-uitbouw\.html">bouwtekening voor een aanbouw of uitbouw<\/a>/);
});

test('the mobile quick-navigation group has a named landmark instead of a label on a generic div', async () => {
    const script = await readFile(new URL('../_site/site-header.js', import.meta.url), 'utf8');
    assert.match(script, /actions\.setAttribute\('role', 'navigation'\);\s*actions\.setAttribute\('aria-label', 'Snelle paginanavigatie'\);/);
});
