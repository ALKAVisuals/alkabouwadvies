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
    assert.equal((flow.match(/<svg /g) ?? []).length, 6);
    assert.equal((flow.match(/aria-haspopup="dialog"/g) ?? []).length, 6);
    assert.match(flow, /Bestaande situatie/);
    assert.match(flow, /Voorkeursontwerp/);
    assert.match(html, /<dialog class="tba-plan-dialog" aria-labelledby="tba-plan-dialog-title"/);
    assert.match(flow, /Schematische weergave van beide indelingen/);
    assert.match(flow, /Voorbeeldtekenblad uit een ander project/);
    assert.match(flow, /Vergunningbegeleiding is een aparte dienst/);
    assert.match(flow, /Afstemming met uw aannemer spreken we apart af/);
    assert.match(flow, /href="#aanvraag">Vraag een offerte aan voor uw bouwtekening/);
    assert.match(html, /id="aanvraag"/);
    assert.doesNotMatch(flow, /Ferry|Janssen|\.pdf\b|private-preview/i);
});
