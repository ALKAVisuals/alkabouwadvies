import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('aanbouw en uitbouw has one staged drawing page, distinct from permit assistance', async () => {
    const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');
    const page = await read('_site/bouwtekening-aanbouw-uitbouw.html');
    const header = await read('_site/site-header.js');
    assert.match(page, /Bouwtekening voor uw aanbouw of uitbouw laten maken/);
    assert.ok(page.includes('href="aanbouw-uitbouw.html"'));
    assert.ok(!page.includes('5 werkdagen'));
    assert.ok(page.includes('Vanaf €250 incl. btw'));
    assert.ok(page.includes('plattegrond, gevelaanzichten en een dwarsdoorsnede'));
    assert.ok(page.includes('Constructieberekening en constructieve uitwerking.'));
    assert.ok(page.includes('name="offerteaanvraag"'));
    assert.ok(page.includes('name="diensten" value="bouwtekening"'));
    assert.ok(page.includes('value="aanbouw-uitbouw" selected'));
    assert.ok(page.includes('bouwtekening-aanbouw-uitbouw-landingspagina'));
    assert.ok(header.includes("['bouwtekening-aanbouw-uitbouw.html', 'Aanbouw & uitbouw tekenen'"));
    assert.ok(header.includes("['aanbouw-uitbouw.html', 'Aanbouwvergunning'"));
});
