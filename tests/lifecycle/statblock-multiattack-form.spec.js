import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gotoTool } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';

/**
 * THE MULTIATTACK FORM, END TO END (scripts/smoke-evidence/HANDOFF-action-forms-stage-1-report-2026-12-04.md). Storage, states and
 * numbers only: the one sentence compared is the form's own preview against what it stored.
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const PINNED = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-recorded-sheets.json'), 'utf8'));
const { withoutNote: tobias } = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-not-statted.json'), 'utf8'));
const dragon = PINNED.dragon.sheet; // 2024, "makes three Rend attacks": read
const pitfiend = PINNED.pitfiend.sheet; // 2024, one Bite, two Devilish Claws, one Fiery Mace: read
const zolga = PINNED.zolga.sheet; // 2014, read
const hydra = PINNED.hydra.sheet; // 2014, "as many Bite attacks as it has heads": not read, so it opens by hand
const golddragon = PINNED.golddragon.sheet; // 2014, no name in sentences recorded

async function open(page, sheets, name, { phone = false } = {}) {
  await page.setViewportSize(phone ? { width: 400, height: 860 } : { width: 1440, height: 900 });
  await seedStorage(page, 'monsters', { Forms: sheets });
  await gotoTool(page, 'statblock-generator', { premium: true });
  const menu = () => page.getByRole('button', { name: /Menu|Toggle menu/ }).first().evaluate((b) => b.click());
  if (phone) await menu();
  await page.getByRole('button', { name: /Forms/ }).click();
  await page.locator('.statblock-row__button', { hasText: name }).click();
  if (phone) await page.locator('.overlay').first().evaluate((e) => e.click()).catch(() => {});
  await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
}
const stored = (page, name) => page.evaluate((n) => Object.values(JSON.parse(localStorage.getItem('monsters') || '{}')).filter(Array.isArray).flat().find((m) => m.name === n), name);
const actionsOf = (m) => (m.sections ? m.sections.Actions : m.actions);
const multiOf = (m) => actionsOf(m).find((r) => r.name === 'Multiattack');
const textOf = (r) => r?.text ?? r?.description;
const previewSentence = async (page) => (await page.getByTestId('ma-preview').locator('p').textContent()).replace(/^\s*Multiattack\.\s*/, '').trim();
const saveCard = (page) => page.getByTestId('bar-save-edit').click();
const panelDpr = (page) => page.getByTestId('sidebar-check').getByTestId('check-dpr');

test.describe('Statblock Generator — the Multiattack form', () => {
  for (const [ed, sheet] of [['2024', dragon], ['2014', zolga]]) {
    test(`${ed}: the form writes fields and the sentence it previewed`, async ({ page }) => {
      await open(page, [sheet], sheet.name);
      await expect(page.getByTestId('ma-row')).toHaveAttribute('data-state', 'read');
      await page.getByTestId('ma-edit').click();
      await page.getByTestId('ma-line-count-0').fill('2');
      const sentence = await previewSentence(page);
      await page.getByTestId('ma-save').click();
      await expect(page.getByTestId('ma-form')).toHaveCount(0);
      await expect(page.getByTestId('ma-row')).toHaveAttribute('data-state', 'fields');
      await saveCard(page);
      const row = multiOf(await stored(page, sheet.name));
      expect(row.fields.lines[0].count).toBe(2);
      expect(textOf(row)).toBe(sentence);
    });
  }

  // typed, it read 43 until stage 6 Part B (11 December): the page now prices the fields its reader reads, so the typed
  // routine and the form-made one read the same (scripts/smoke-evidence/HANDOFF-generator-fields-part-b-report-2026-12-11.md)
  test('a mixed routine is priced right on the page: the Pit Fiend reads 113 typed, and 113 after the form', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await expect(panelDpr(page)).toHaveAttribute('data-value', '113');
    await page.getByTestId('ma-edit').click();
    await expect(page.getByTestId('ma-balance')).toHaveAttribute('data-before', '113');
    await expect(page.getByTestId('ma-balance')).toHaveAttribute('data-after', '113');
    await page.getByTestId('ma-save').click();
    await expect(panelDpr(page)).toHaveAttribute('data-value', '113');
  });

  test('every Multiattack is its sentence with Edit: a read one opens on the form, one the page cannot read opens by hand', async ({ page }) => {
    await open(page, [hydra, dragon], hydra.name);
    await expect(page.getByTestId('ma-row')).toHaveAttribute('data-state', 'unread');
    await expect(page.getByTestId('ma-read-note')).toHaveCount(0); // no note on the sheet (the owner, 6 December)
    await page.getByTestId('ma-edit').click();
    await expect(page.getByTestId('ma-hand-text')).toHaveValue(textOf(multiOf(hydra)));
    await page.getByTestId('ma-hand-cancel').click();

    await page.getByTestId('bar-save-edit').click();
    await page.locator('.statblock-row__button', { hasText: dragon.name }).click();
    await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await expect(page.getByTestId('ma-row')).toHaveAttribute('data-state', 'read');
    await page.getByTestId('ma-edit').click();
    await expect(page.getByTestId('ma-form')).toBeVisible();
    await expect(page.getByTestId('ma-hand')).toHaveCount(0);
  });

  test('by hand: saving stores the sentence with no fields; switching sides and cancelling changes nothing', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await page.getByTestId('ma-edit').click();
    await page.getByTestId('ma-save').click(); // fields first, so the by-hand save has some to drop
    await saveCard(page);
    const withFields = multiOf(await stored(page, pitfiend.name));
    expect(withFields.fields).toBeTruthy();

    // switch to by hand: the box holds the sentence the form writes; switch back and cancel: nothing changes
    await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await page.getByTestId('ma-edit').click();
    await page.getByTestId('ma-side').getByRole('tab', { name: /by hand/i }).click();
    await expect(page.getByTestId('ma-hand-text')).toHaveValue(textOf(withFields));
    await page.getByTestId('ma-hand-text').fill('The pit fiend bites, then claws twice.');
    await page.getByTestId('ma-side').getByRole('tab', { name: /form/i }).click();
    await expect(page.getByTestId('ma-form')).toBeVisible();
    await page.getByTestId('ma-cancel').click();
    await expect(page.getByTestId('ma-row')).toHaveAttribute('data-state', 'fields');

    // by hand, saved: the row keeps its id, loses its fields, and prints the sentence typed
    await page.getByTestId('ma-edit').click();
    await page.getByTestId('ma-side').getByRole('tab', { name: /by hand/i }).click();
    await page.getByTestId('ma-hand-text').fill('The pit fiend bites, then claws twice.');
    await expect(page.getByTestId('ma-hand-balance')).toHaveAttribute('data-before', '113');
    await page.getByTestId('ma-hand-save').click();
    await expect(page.getByTestId('ma-row')).toHaveAttribute('data-state', 'unread');
    await saveCard(page);
    const row = multiOf(await stored(page, pitfiend.name));
    expect(row.fields).toBeUndefined();
    expect(row.id).toBe(withFields.id);
    expect(textOf(row)).toBe('The pit fiend bites, then claws twice.');
  });

  test('by hand, then the form: a sentence the page reads fills the form from it', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await page.getByTestId('ma-edit').click();
    await page.getByTestId('ma-side').getByRole('tab', { name: /by hand/i }).click();
    await page.getByTestId('ma-hand-text').fill('The pit fiend makes three Devilish Claw attacks.');
    await page.getByTestId('ma-side').getByRole('tab', { name: /form/i }).click();
    await expect(page.getByTestId('ma-line-count-0')).toHaveValue('3');
    await expect(page.getByTestId('ma-line-1')).toHaveCount(0);
  });

  test('add and remove: "Add multiattack" shows only without one, and saving it makes exactly one', async ({ page }) => {
    await open(page, [dragon], dragon.name);
    await expect(page.getByTestId('ma-add')).toHaveCount(0);
    await page.getByTestId('ma-remove').click();
    await expect(page.getByTestId('ma-row')).toHaveCount(0);
    await page.getByTestId('ma-add').click();
    await page.getByTestId('ma-save').click();
    await expect(page.getByTestId('ma-row')).toHaveAttribute('data-state', 'fields');
    await expect(page.getByTestId('ma-add')).toHaveCount(0);
    await saveCard(page);
    expect(actionsOf(await stored(page, dragon.name)).filter((r) => r.name === 'Multiattack')).toHaveLength(1);
  });

  test('a choice line saves as one line with every attack it allows', async ({ page }) => {
    await open(page, [tobias], tobias.name);
    await page.getByTestId('ma-edit').click();
    await expect(page.getByTestId('ma-line-choice-0')).toBeVisible();
    await page.getByTestId('ma-save').click();
    await saveCard(page);
    const row = multiOf(await stored(page, tobias.name));
    expect(row.fields.lines).toHaveLength(1);
    expect(row.fields.lines[0].rows).toHaveLength(3);
  });

  test('a rename rewrites the sentence; removing an attack the routine uses asks first, and "no" changes nothing', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await page.getByTestId('ma-edit').click();
    await page.getByTestId('ma-save').click();
    await expect(page.getByTestId('ma-row')).toHaveAttribute('data-state', 'fields');
    const entryNamed = async (n) => {
      const all = page.locator('[data-testid^="row-Actions-"]');
      for (let i = 0; i < await all.count(); i += 1) if ((await all.nth(i).locator('[data-testid^="row-name-"]').inputValue()) === n) return all.nth(i);
      return null;
    };
    await (await entryNamed('Devilish Claw')).locator('[data-testid^="row-name-"]').fill('Hellclaw');
    await expect(page.getByTestId('ma-row')).toContainText('Hellclaw');
    await expect(panelDpr(page)).toHaveAttribute('data-value', '113');

    await (await entryNamed('Fiery Mace')).locator('[data-testid^="row-remove-"]').click();
    await page.getByTestId('confirm-cancel').click();
    expect(await entryNamed('Fiery Mace')).not.toBeNull();
    await expect(panelDpr(page)).toHaveAttribute('data-value', '113');

    await (await entryNamed('Fiery Mace')).locator('[data-testid^="row-remove-"]').click();
    await page.getByTestId('confirm-ok').click();
    expect(await entryNamed('Fiery Mace')).toBeNull();
    await expect(page.getByTestId('ma-row')).not.toContainText('Fiery Mace');
    await saveCard(page);
    const s = await stored(page, pitfiend.name);
    expect(actionsOf(s).some((r) => r.name === 'Fiery Mace')).toBe(false);
    expect(multiOf(s).fields.lines).toHaveLength(2);
  });

  test('a sheet with no name for sentences is asked for one, and the answer is saved', async ({ page }) => {
    await open(page, [golddragon], golddragon.name);
    await page.getByTestId('ma-edit').click();
    await expect(page.getByTestId('ma-inline')).toHaveValue('the dragon');
    await page.getByTestId('ma-inline').fill('the wyrm');
    await page.getByTestId('ma-save').click();
    await saveCard(page);
    const s = await stored(page, golddragon.name);
    expect(s.inline).toBe('the wyrm');
    expect(textOf(multiOf(s))).toMatch(/^The wyrm /);
  });

  test('Cancel in the form changes nothing; Cancel on the card after a saved form restores the row; leaving asks first', async ({ page }) => {
    await open(page, [dragon, zolga], dragon.name);
    await page.getByTestId('ma-edit').click();
    await page.getByTestId('ma-line-count-0').fill('1');
    await page.getByTestId('ma-cancel').click();
    await expect(page.getByTestId('ma-row')).toHaveAttribute('data-state', 'read');

    // the card's own Cancel throws the saved form away with the rest of the edit
    await page.getByTestId('ma-edit').click();
    await page.getByTestId('ma-save').click();
    await expect(page.getByTestId('ma-row')).toHaveAttribute('data-state', 'fields');
    await page.getByTestId('cancel-edit').click();
    await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await expect(page.getByTestId('ma-row')).toHaveAttribute('data-state', 'read');
    expect(multiOf(await stored(page, dragon.name)).fields).toBeUndefined();

    await page.getByTestId('ma-edit').click();
    await page.getByTestId('ma-save').click();
    await page.getByTestId('sidebar-check-close').click(); // the full check sits in the library's place while editing
    await page.locator('.statblock-row__button', { hasText: zolga.name }).click();
    await expect(page.getByTestId('confirm-alt')).toBeVisible(); // the unsaved-changes question
    await page.getByTestId('confirm-alt').click(); // discard
    expect(multiOf(await stored(page, dragon.name)).fields).toBeUndefined();
  });

  test('2014: Cancel after taking a row out of a saved routine leaves the saved routine whole', async ({ page }) => {
    await open(page, [zolga], zolga.name);
    await page.getByTestId('ma-edit').click();
    await page.getByTestId('ma-save').click();
    await saveCard(page); // the sheet now carries fields
    await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
    const rows = page.locator('[data-testid^="row-Actions-"]');
    for (let i = 0; i < await rows.count(); i += 1) {
      if ((await rows.nth(i).locator('[data-testid^="row-name-"]').inputValue()) === 'The Cut Deck') { await rows.nth(i).locator('[data-testid^="row-remove-"]').click(); break; }
    }
    await page.getByTestId('confirm-ok').click(); // it is the routine's "replace one attack with"
    await page.getByTestId('cancel-edit').click();
    await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await page.getByTestId('ma-edit').click();
    await expect(page.getByTestId('ma-replace').locator('select')).not.toHaveValue('');
    expect(multiOf(await stored(page, zolga.name)).fields.replace).toBeTruthy();
  });

  for (const width of [1440, 1100]) {
    test(`the two picks sit level at ${width} wide (the owner's screenshot, 6 December)`, async ({ page }) => {
      await open(page, [pitfiend], pitfiend.name);
      await page.setViewportSize({ width, height: 900 });
      await page.getByTestId('ma-edit').click();
      // the dialog loads on demand and animates open: wait for both, then read both tops at once, polled
      for (const id of ['ma-also', 'ma-replace']) await expect(page.getByTestId(id).locator('select')).toBeVisible();
      await expect.poll(() => page.evaluate(() => ['ma-also', 'ma-replace']
        .map((id) => Math.round(document.querySelector(`[data-testid="${id}"] select`).getBoundingClientRect().top))
        .reduce((a, b) => a - b))).toBe(0);
    });
  }

  test('phone: the form opens above the drawer and Save can be pressed', async ({ page }) => {
    await open(page, [dragon], dragon.name, { phone: true });
    await page.getByTestId('ma-edit').click();
    await page.getByTestId('ma-save').click(); // a covered button fails this click
    await expect(page.getByTestId('ma-row')).toHaveAttribute('data-state', 'fields');
  });

  test('entering and leaving edit mode without a change writes no ids and no fields', async ({ page }) => {
    await open(page, [dragon], dragon.name);
    await expect(page.getByTestId('ma-row')).toBeVisible();
    await saveCard(page);
    const s = await stored(page, dragon.name);
    expect(s.row_seq).toBeUndefined();
    expect(Object.values(s.sections).flat().some((r) => r.id || r.fields)).toBe(false);
  });
});

// A SWAP FOR SPELLCASTING NAMES ITS SPELL (the three-notes order, 15 December; Kenji: "usually the multiattack replacement
// is limited to a specific spell"). Print: "It can replace one attack with a use of Spellcasting to cast *Acid Arrow*."
test.describe('Statblock Generator — a Multiattack that casts a spell', () => {
  test('a spell block made in the form; "replace one attack with" Spellcasting, "to cast" one of its spells; save, reload: the sentence names the spell and the form reopens with it picked', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await page.getByTestId('add-spell-Actions').click();
    await page.getByTestId('spell-how-1').check();
    await page.getByTestId('spell-add').fill('Fireball');
    await page.getByTestId('spell-add').press('Enter');
    await page.getByTestId('spell-save').click();
    await expect(page.getByTestId('spell-panel')).toHaveCount(0);
    await page.getByTestId('ma-edit').click();
    await expect(page.getByTestId('ma-replace-cast')).toHaveCount(0); // only once Spellcasting is the row it uses
    const replace = page.getByTestId('ma-replace').locator('select');
    await replace.selectOption(await replace.locator('option', { hasText: /^Spellcasting$/ }).getAttribute('value'));
    const cast = page.getByTestId('ma-replace-cast').locator('select');
    await expect(cast).toHaveValue(''); // any spell, until one is picked
    await cast.selectOption('Fireball');
    expect(await previewSentence(page)).toMatch(/It can replace one attack with a use of Spellcasting to cast Fireball\.$/);
    await page.getByTestId('ma-save').click();
    await saveCard(page);
    await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
    await page.reload();
    const m = multiOf(await stored(page, pitfiend.name));
    expect(textOf(m)).toMatch(/It can replace one attack with a use of Spellcasting to cast \*Fireball\*\.$/);
    expect(m.fields.replaceCast).toBe('Fireball');
    await page.getByRole('button', { name: /Forms/ }).click();
    await page.locator('.statblock-row__button', { hasText: pitfiend.name }).click();
    await page.getByTestId('edit-statblock').click();
    await page.getByTestId('ma-edit').click();
    await expect(page.getByTestId('ma-replace-cast').locator('select')).toHaveValue('Fireball');
  });
});
