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
const hydra = PINNED.hydra.sheet; // 2014, "as many Bite attacks as it has heads": not read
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
  await page.getByTestId('edit-statblock').click();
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

  test('a mixed routine is priced right on the page: the Pit Fiend reads 43 before and 113 after', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await expect(panelDpr(page)).toHaveAttribute('data-value', '43');
    await page.getByTestId('ma-edit').click();
    await expect(page.getByTestId('ma-balance')).toHaveAttribute('data-before', '43');
    await expect(page.getByTestId('ma-balance')).toHaveAttribute('data-after', '113');
    await page.getByTestId('ma-save').click();
    await expect(panelDpr(page)).toHaveAttribute('data-value', '113');
  });

  test('the three row states: read shows the sentence with Edit, an unread row keeps its text box and offers the form, "by hand" brings the box back', async ({ page }) => {
    await open(page, [hydra, dragon], hydra.name);
    await expect(page.getByTestId('ma-row')).toHaveCount(0);
    const build = page.getByTestId('ma-build');
    await expect(build).toBeVisible();
    await expect(page.locator('li', { has: build }).locator('textarea')).toHaveValue(textOf(multiOf(hydra)));

    await page.getByTestId('bar-save-edit').click();
    await page.locator('.statblock-row__button', { hasText: dragon.name }).click();
    await page.getByTestId('edit-statblock').click();
    await expect(page.getByTestId('ma-row')).toHaveAttribute('data-state', 'read');
    await expect(page.getByTestId('ma-build')).toHaveCount(0);
    await page.getByTestId('ma-hand').click();
    await expect(page.getByTestId('ma-row')).toHaveCount(0);
    await expect(page.locator('.sb24-edit__entry', { has: page.getByTestId('ma-build') }).locator('textarea')).toHaveValue(textOf(multiOf(dragon)));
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
      const all = page.locator('.sb24-edit__entry');
      for (let i = 0; i < await all.count(); i += 1) if ((await all.nth(i).locator('input.sb24-edit__input--entry-name').inputValue()) === n) return all.nth(i);
      return null;
    };
    await (await entryNamed('Devilish Claw')).locator('input.sb24-edit__input--entry-name').fill('Hellclaw');
    await expect(page.getByTestId('ma-row')).toContainText('Hellclaw');
    await expect(panelDpr(page)).toHaveAttribute('data-value', '113');

    await (await entryNamed('Fiery Mace')).locator('.sb24-edit__btn--danger').click();
    await page.getByTestId('confirm-cancel').click();
    expect(await entryNamed('Fiery Mace')).not.toBeNull();
    await expect(panelDpr(page)).toHaveAttribute('data-value', '113');

    await (await entryNamed('Fiery Mace')).locator('.sb24-edit__btn--danger').click();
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
    await page.locator('.sb24-footer').getByRole('button', { name: /Cancel/ }).click();
    await page.getByTestId('edit-statblock').click();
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
    await page.getByTestId('edit-statblock').click();
    const cutDeck = page.locator('li', { has: page.locator('input.entry-name') }).filter({ has: page.locator('textarea') });
    for (let i = 0; i < await cutDeck.count(); i += 1) {
      if ((await cutDeck.nth(i).locator('input.entry-name').inputValue()) === 'The Cut Deck') { await cutDeck.nth(i).locator('.entry-btn--danger').click(); break; }
    }
    await page.getByTestId('confirm-ok').click(); // it is the routine's "replace one attack with"
    await page.locator('.card-footer-bar').getByRole('button', { name: /Cancel/ }).click();
    await page.getByTestId('edit-statblock').click();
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
