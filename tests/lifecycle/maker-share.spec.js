import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import { gotoTool } from '../helpers/page-nav.js';

/**
 * THE CHECKER UP FRONT, AND SHARING A CHECK (plans/HANDOFF-checker-front-and-share-order-2026-12-27.md, parts 1, 2 and
 * 4): the first screen opens on the paste card; a paste shows its check before anything is saved; a monster's link opens
 * as a shared monster that is not saved until "Save a copy"; a link written to attack the page shows its text as text.
 * No request reaches the AI proxy, and none carries the link's payload.
 */
const library = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('monsters') || '{}'));
const sheets = async (page) => Object.values(await library(page)).filter(Array.isArray).flat();
const homebrew = (f) => fs.readFileSync(new URL(`../../src/tools/statblock-generator/format-2024/__tests__/fixtures/homebrew/${f}`, import.meta.url), 'utf8');
async function paste(page, text) {
  await page.getByTestId('paste-box').focus();
  await page.getByTestId('paste-box').evaluate((el, t) => { el.value = t; el.dispatchEvent(new Event('input', { bubbles: true })); }, text);
}
/** a link written by hand, as anyone could: the page's own encoding, done in the page */
const handLink = (page, sheet) => page.evaluate(async (s) => {
  const bytes = new TextEncoder().encode(JSON.stringify(s));
  const out = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
  let b = ''; for (const c of out) b += String.fromCharCode(c);
  return `${location.origin}/#m=1.${btoa(b).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')}`;
}, sheet);

let aiCalls; let payloadCalls;
test.beforeEach(async ({ page }) => {
  aiCalls = []; payloadCalls = [];
  page.on('request', (r) => { if (r.url().includes('/api/ai/')) aiCalls.push(r.url()); if (/[?&#]m=1\./.test(r.url())) payloadCalls.push(r.url()); });
  await page.setViewportSize({ width: 1440, height: 900 });
});
test.afterEach(() => { expect(aiCalls).toEqual([]); expect(payloadCalls).toEqual([]); });

test.describe('Stat block maker — the checker up front', () => {
  test('the first screen opens on the paste card, and a paste shows its check before anything is saved', async ({ page }) => {
    await gotoTool(page, 'statblock-maker');
    await expect(page.getByTestId('paste-start')).toBeVisible();
    await expect(page.getByTestId('maker-start-paste')).toHaveAttribute('aria-pressed', 'true');
    await paste(page, homebrew('yellow-emu.md'));
    const check = page.getByTestId('paste-check');
    await expect(check.getByTestId('check-dpr')).toHaveAttribute('data-value', '44');
    await expect(check.getByTestId('damage-left-out')).toContainText('Fiery Rejuvanation and Wing Flap');
    await expect(check.getByTestId('plays-like-overall')).toBeVisible();
    // the stat block itself, as read, before anything is saved (the paste-shows-the-statblock order)
    await expect(page.getByTestId('preview-card')).toContainText('Yellow Emu');
    await expect(page.getByTestId('preview-card')).toContainText('Radiant Flames');
    await expect(page.getByTestId('paste-open')).toHaveText('Save to my library');
    expect(await sheets(page)).toEqual([]);
    await page.getByTestId('paste-open').click();
    await expect(page.locator('#sheet-bar-details')).toBeVisible();
    expect((await sheets(page)).map((s) => s.name)).toEqual(['Yellow Emu']);
  });
  test('a tooltip in the unsaved preview is not cut off by the preview (Kenji, 29 December: the "SRD" tooltip lost its left side)', async ({ page }) => {
    await gotoTool(page, 'statblock-maker');
    await paste(page, homebrew('archfey.md'));
    // the three terms with a tooltip: the two at the panel's left edge ("SRD", "Defense") and "Offense"
    for (const id of ['srd-term', 'defense-leaves-out', 'offense-leaves-out']) {
      const term = page.getByTestId('paste-check').getByTestId(id);
      await term.scrollIntoViewIfNeeded();
      await term.hover();
      // nothing between the tooltip and the page clips it: every ancestor that would reaches as far as the tooltip does
      const cut = await term.evaluate((el) => {
        const tip = el.closest('.par-tooltip-wrapper').querySelector('.par-tooltip').getBoundingClientRect();
        for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
          const cs = getComputedStyle(p);
          if (cs.overflowX === 'visible' && cs.overflowY === 'visible') continue;
          const r = p.getBoundingClientRect();
          if (tip.left < r.left - 1 || tip.right > r.right + 1) return `${p.className}: the tooltip runs ${Math.round(tip.left)}–${Math.round(tip.right)}, the clip ${Math.round(r.left)}–${Math.round(r.right)}`;
        }
        return tip.left < 0 || tip.right > innerWidth ? `off the screen: ${Math.round(tip.left)}–${Math.round(tip.right)}` : null;
      });
      expect([id, cut]).toEqual([id, null]);
    }
  });
  test('"Save and edit" saves the pasted monster and opens the sheet editor on it', async ({ page }) => {
    await gotoTool(page, 'statblock-maker');
    await paste(page, homebrew('yellow-emu.md'));
    await page.getByTestId('paste-edit').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    expect((await sheets(page)).map((s) => s.name)).toEqual(['Yellow Emu']);
  });
  test('a paste with something not read offers "Save and fill it in" first, and it opens the editor', async ({ page }) => {
    await gotoTool(page, 'statblock-maker');
    await paste(page, 'Gloomwing\nMedium beast, unaligned\nArmor Class 13\nSpeed 30 ft.\nActions\nBite. Melee Weapon Attack: +4 to hit, reach 5 ft., one target. Hit: 6 (1d8 + 2) piercing damage.');
    const first = page.locator('.paste__actions button').first();
    await expect(first).toHaveText('Save and fill it in');
    await first.click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    expect((await sheets(page)).map((s) => s.name)).toEqual(['Gloomwing']);
  });
  test('at 400 wide the paste screen with its check does not scroll sideways', async ({ page }) => {
    await page.setViewportSize({ width: 400, height: 860 });
    await gotoTool(page, 'statblock-maker');
    await paste(page, homebrew('archfey.md'));
    await expect(page.getByTestId('paste-check').getByTestId('check-dpr')).toBeVisible();
    await expect(page.getByTestId('preview-card')).toBeVisible(); // the card is on screen too
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
    // and the panel keeps to its own width: the compact table, not readings clipped at the edge
    const panel = page.getByTestId('paste-check').getByTestId('check-details');
    expect(await panel.evaluate((el) => [...el.querySelectorAll('table')].every((t) => t.scrollWidth <= el.clientWidth + 1))).toBe(true);
  });
});

test.describe('Stat block maker — sharing a check', () => {
  test('Copy link carries the monster: opened fresh it shows unsaved, "Save a copy" keeps it, a reload shows the library', async ({ page }) => {
    await gotoTool(page, 'statblock-maker');
    await page.getByTestId('maker-start-srd').click();
    await page.getByTestId('srd-search').fill('owlbear');
    await page.getByTestId('srd-open-owlbear').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible(); // the editor has opened before Save is pressed
    await page.getByTestId('bar-save-edit').click();
    await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
    await page.getByTestId('check-details-toggle').click();
    const damage = await page.locator('#sheet-bar-details').getByTestId('check-dpr').getAttribute('data-value');
    await page.getByTestId('bar-share').click();
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.getByTestId('share-link').click();
    await expect(page.getByTestId('share-link')).toHaveAttribute('data-last-link', /#m=1\.[A-Za-z0-9_-]+$/); // encoded asynchronously
    const link = await page.getByTestId('share-link').getAttribute('data-last-link');
    // a fresh page load: no library, only the link
    await page.evaluate(() => localStorage.removeItem('monsters'));
    await page.goto('about:blank');
    await page.goto(link);
    const shared = page.getByTestId('shared-monster');
    await expect(shared).toBeVisible();
    await expect(shared).toContainText('Owlbear');
    await expect(shared.getByTestId('check-dpr')).toHaveAttribute('data-value', damage);
    expect(await sheets(page)).toEqual([]);
    await shared.getByTestId('shared-save').click();
    await expect(page.getByTestId('shared-monster')).toHaveCount(0);
    expect((await sheets(page)).map((s) => s.name)).toEqual(['Owlbear']);
    expect(await page.evaluate(() => location.hash)).toBe('');
    await expect(page.locator('#sheet-bar-details').getByTestId('check-dpr')).toHaveAttribute('data-value', damage);
    await page.reload();
    await expect(page.getByTestId('shared-monster')).toHaveCount(0);
  });
  test('Copy as text puts the stat block and its check on the clipboard', async ({ page }) => {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await gotoTool(page, 'statblock-maker');
    await page.getByTestId('maker-start-srd').click();
    await page.getByTestId('srd-search').fill('owlbear');
    await page.getByTestId('srd-open-owlbear').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible(); // the editor has opened before Save is pressed
    await page.getByTestId('bar-save-edit').click();
    await page.getByTestId('check-details-toggle').click();
    const damage = await page.locator('#sheet-bar-details').getByTestId('check-dpr').getAttribute('data-value');
    // a visitor's own tracking parameter on the address is not shared, in the text or in the link
    await page.evaluate(() => history.replaceState(null, '', '?fbclid=tracking-marker'));
    await page.getByTestId('bar-share').click();
    await page.getByTestId('share-text').click();
    const text = await page.evaluate(() => navigator.clipboard.readText());
    expect(text).not.toContain('tracking-marker');
    await page.getByTestId('share-link').click(); // the menu stays open after a copy
    await expect(page.getByTestId('share-link')).toHaveAttribute('data-last-link', /#m=1\./);
    expect(await page.getByTestId('share-link').getAttribute('data-last-link')).not.toContain('tracking-marker');
    expect(text).toMatch(/^\*\*Owlbear\*\*/);
    expect(text).toContain('**Rend.** *Melee Attack Roll:*');
    expect(text).toContain(`- Damage per round: ${damage} (typical`);
    expect(text).toMatch(/\nChecked with Kenji's Stat Block Maker: http[^#\s]+$/);
  });
  test('a link opened while a sheet has unsaved edits asks first: "Keep editing" keeps the edit, "Discard" shows the shared monster', async ({ page }) => {
    await gotoTool(page, 'statblock-maker');
    const link = await handLink(page, { name: 'Linked Thing', size: 'Medium', type: 'Beast', alignment: 'Unaligned', ac: 12, hp: 30, cr: 1, cr_str: '1', challenge_rating: '1 (XP 200; PB +2)',
      stats: { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 }, sections: { Actions: [{ name: 'Bite', text: '*Melee Attack Roll:* +3, reach 5 ft. 5 (1d6 + 2) Piercing damage.' }] } });
    await page.getByTestId('maker-start-srd').click();
    await page.getByTestId('srd-search').fill('owlbear');
    await page.getByTestId('srd-open-owlbear').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    // the strip's tooltip says it too, with "CR" still in capitals
    await expect(page.getByTestId('strip-verdict')).toHaveAttribute('title', /· plays (roughly )?like (its CR|CR [\d/]+)$/);
    await page.getByTestId('edit-hp').fill('99');
    await page.evaluate((h) => { location.hash = h; }, new URL(link).hash);
    await expect(page.getByTestId('confirm-alt')).toBeVisible();
    await expect(page.getByTestId('shared-monster')).toHaveCount(0);
    await page.getByTestId('confirm-cancel').click();
    await expect(page.getByTestId('edit-hp')).toHaveValue('99');
    await expect(page.getByTestId('shared-monster')).toHaveCount(0);
    // the same link again (the address has to change for the browser to say so)
    await page.evaluate((h) => { location.hash = ''; location.hash = h; }, new URL(link).hash);
    await page.getByTestId('confirm-alt').click();
    await expect(page.getByTestId('shared-monster')).toContainText('Linked Thing');
    expect((await sheets(page)).map((s) => [s.name, s.hp])).toEqual([['Owlbear', 59]]);
  });
  // both links reach a page already open, as one pasted into the address bar does (only the "#…" changes)
  test('a link written to attack the page shows its text as text, and a link that cannot be read says so', async ({ page }) => {
    await gotoTool(page, 'statblock-maker');
    const bad = '<img src=x onerror="window.__pwned=1">';
    const link = await handLink(page, { name: `Evil ${bad}`, size: 'Medium', type: bad, alignment: 'Unaligned', ac: 12, hp: 30, cr: 1, cr_str: '1', challenge_rating: '1 (XP 200; PB +2)',
      stats: { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 }, sections: { Actions: [{ name: `Bite ${bad}`, text: `*Melee Attack Roll:* +3, reach 5 ft. 5 (1d6 + 2) Piercing damage. ${bad}` }] }, extra: { script: 'x' } });
    await page.goto(link);
    const shared = page.getByTestId('shared-monster');
    await expect(shared).toBeVisible();
    await expect(shared).toContainText('<img src=x');
    expect(await page.locator('img[src="x"]').count()).toBe(0);
    expect(await page.evaluate(() => window.__pwned)).toBeUndefined();
    await page.goto(`${new URL(link).origin}/#m=1.not-a-real-link`);
    await expect(page.getByTestId('shared-unread')).toHaveText('This link could not be read.');
    await expect(page.getByTestId('paste-start')).toBeVisible();
  });
});
