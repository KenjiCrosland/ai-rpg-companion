import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gotoTool } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';

/**
 * LEAVING A SHEET WHILE EDITING IT (scripts/smoke-evidence/HANDOFF-unsaved-edit-guard-report-2026-12-03.md, test categories 1, 2, 4 and 5).
 * The bug: on the 2024 card, editing one sheet, selecting another and pressing Save wrote the first sheet's edit over
 * the second; on the 2014 card the edit was silently dropped. Storage and behaviour only; no test reads the wording.
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const { withoutNote: tobias } = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-not-statted.json'), 'utf8'));
const REC = path.join(here, '../../src/tools/statblock-generator/reskin/__tests__/fixtures/recordings/gm40-2026-11-25');
const pick = (p) => JSON.parse(fs.readFileSync(path.join(REC, fs.readdirSync(REC).find((f) => f.startsWith(p))), 'utf8')).sheet;
const dragon = pick('17-'); // 2024
const iress = pick('23-'); // 2014
const zolga = pick('28-'); // 2014

const library = (page) => page.evaluate(() => Object.fromEntries(Object.values(JSON.parse(localStorage.getItem('monsters') || '{}')).filter(Array.isArray).flat().map((m) => [m.name, m])));
const hpOf = (m) => (m.sections ? m.hp : m.hit_points);
// the hit point field, and a value for it the sheet does not have
const hpField = (sheet) => (sheet.sections ? 'edit-hp' : 'edit-hp-line');
const newHp = (sheet) => (sheet.sections ? '55' : '55 (10d8 + 10)');

async function openFirst(page, a, b) {
  await page.setViewportSize({ width: 1440, height: 900 });
  await seedStorage(page, 'monsters', { Guard: [a, b] });
  await gotoTool(page, 'statblock-generator', { premium: true });
  await page.getByRole('button', { name: /Guard/ }).click();
  await page.locator('.statblock-row__button', { hasText: a.name }).click();
  return library(page);
}
const select = async (page, sheet) => {
  if (await page.getByTestId('sidebar-check-close').count()) await page.getByTestId('sidebar-check-close').click();
  await page.locator('.statblock-row__button', { hasText: sheet.name }).click();
};
const editing = (page) => page.getByTestId('check-strip');
const dialog = (page) => page.getByTestId('confirm-alt');

test.describe('Statblock Generator — leaving a sheet while editing it', () => {
  for (const [label, a, b] of [['2024 to 2024', tobias, dragon], ['2014 to 2014', iress, zolga], ['2024 to 2014', tobias, iress]]) {
    test(`${label}: Save and continue saves the edited sheet under its own name and leaves the other untouched`, async ({ page }) => {
      const before = await openFirst(page, a, b);
      await page.getByTestId('edit-statblock').click();
      await page.getByTestId(hpField(a)).fill(newHp(a));
      await select(page, b);
      await expect(dialog(page)).toBeVisible();
      await page.getByTestId('confirm-ok').click();
      await expect(editing(page)).toHaveCount(0);
      const after = await library(page);
      expect(Object.keys(after).sort()).toEqual([a.name, b.name].sort());
      expect(String(hpOf(after[a.name])).startsWith('55')).toBe(true);
      expect(after[b.name]).toEqual(before[b.name]);
      await expect(page.locator('.statblock-row--active')).toContainText(b.name);
    });
    test(`${label}: Discard changes leaves both sheets as they were and shows the other`, async ({ page }) => {
      const before = await openFirst(page, a, b);
      await page.getByTestId('edit-statblock').click();
      await page.getByTestId(hpField(a)).fill(newHp(a));
      await select(page, b);
      await page.getByTestId('confirm-alt').click();
      await expect(editing(page)).toHaveCount(0);
      expect(await library(page)).toEqual(before);
      await expect(page.locator('.statblock-row--active')).toContainText(b.name);
    });
    test(`${label}: Keep editing keeps the selection and the edit; a later Save writes the right sheet`, async ({ page }) => {
      const before = await openFirst(page, a, b);
      await page.getByTestId('edit-statblock').click();
      await page.getByTestId(hpField(a)).fill(newHp(a));
      await select(page, b);
      await page.getByTestId('confirm-cancel').click();
      await expect(dialog(page)).toHaveCount(0);
      await expect(editing(page)).toBeVisible();
      await expect(page.getByTestId(hpField(a))).toHaveValue(newHp(a));
      await expect(page.locator('.statblock-row--active')).toContainText(a.name);
      expect(await library(page)).toEqual(before);
      await page.getByTestId('bar-save-edit').click();
      const after = await library(page);
      expect(String(hpOf(after[a.name])).startsWith('55')).toBe(true);
      expect(after[b.name]).toEqual(before[b.name]);
    });
  }

  test('phone: the dialog opens above the library drawer and its buttons can be pressed there', async ({ page }) => {
    await page.setViewportSize({ width: 400, height: 860 });
    await seedStorage(page, 'monsters', { Guard: [tobias, dragon] });
    await gotoTool(page, 'statblock-generator', { premium: true });
    const menu = () => page.getByRole('button', { name: /Menu|Toggle menu/ }).first().evaluate((b) => b.click());
    await menu();
    await page.getByRole('button', { name: /Guard/ }).click();
    await page.locator('.statblock-row__button', { hasText: tobias.name }).click();
    await page.locator('.overlay').first().evaluate((e) => e.click()).catch(() => {});
    await page.getByTestId('edit-statblock').click();
    await page.getByTestId('edit-hp').fill('55');
    await menu();
    await page.locator('.statblock-row__button', { hasText: dragon.name }).click();
    await page.getByTestId('confirm-ok').click(); // a covered button fails this click
    expect((await library(page))[tobias.name].hp).toBe(55);
    await expect(page.locator('.statblock-row--active')).toContainText(dragon.name);
  });

  test('no dialog when nothing changed: it switches, edit mode ends, storage is untouched', async ({ page }) => {
    const before = await openFirst(page, tobias, dragon);
    await page.getByTestId('edit-statblock').click();
    await select(page, dragon);
    await expect(dialog(page)).toHaveCount(0);
    await expect(editing(page)).toHaveCount(0);
    await expect(page.locator('.statblock-row--active')).toContainText(dragon.name);
    expect(await library(page)).toEqual(before);
  });

  test('no dialog after a change that was undone (a CR change and back, a number typed and typed back)', async ({ page }) => {
    await openFirst(page, tobias, dragon);
    await page.getByTestId('edit-statblock').click();
    const pickCr = (cr) => page.getByTestId('edit-cr').evaluate((sel, c) => { sel.value = c; sel.dispatchEvent(new Event('change')); }, cr);
    await pickCr('13');
    await pickCr('5');
    const hp = await page.getByTestId('edit-hp').inputValue();
    await page.getByTestId('edit-hp').fill('12');
    await page.getByTestId('edit-hp').fill(hp);
    await select(page, dragon);
    await expect(dialog(page)).toHaveCount(0);
    await expect(page.locator('.statblock-row--active')).toContainText(dragon.name);
  });

  test('clicking the sheet being edited is not a way out', async ({ page }) => {
    await openFirst(page, tobias, dragon);
    await page.getByTestId('edit-statblock').click();
    await page.getByTestId('edit-hp').fill('55');
    await select(page, tobias);
    await expect(dialog(page)).toHaveCount(0);
    await expect(page.getByTestId('edit-hp')).toHaveValue('55');
  });

  test('every way out is guarded: the edition tab, + New, and Regenerate each ask first, and nothing has changed yet (Delete is hidden while editing)', async ({ page }) => {
    const before = await openFirst(page, tobias, dragon);
    await page.getByRole('button', { name: /Regenerate/ }).first().click(); // the panel, opened in read mode, stays open while editing
    const ways = [
      ['edition tab', () => page.getByTestId('edition-switch').getByText('2014 rules').click()],
      ['+ New', async () => { await page.getByTestId('sidebar-check-close').click(); await page.locator('.statblock-row__new').first().click(); }],
      ['Regenerate', () => page.locator('.regenerate-bar__button').click()],
    ];
    for (const [name, go] of ways) {
      await page.getByTestId('edit-statblock').click();
      await page.getByTestId('edit-hp').fill('55');
      await go();
      await expect(dialog(page), name).toBeVisible();
      await page.getByTestId('confirm-cancel').click();
      await expect(editing(page), name).toBeVisible();
      expect(await library(page), name).toEqual(before);
      await page.getByTestId('edit-hp').fill(String(tobias.hp));
      await page.getByTestId('bar-save-edit').click();
      await expect(editing(page), name).toHaveCount(0);
    }
  });

  for (const [ed, a, b] of [['2024', tobias, dragon], ['2014', iress, zolga]]) {
    test(`the backstop, ${ed} card: with the page's guard bypassed, a new selection ends edit mode and nothing is written`, async ({ page }) => {
      const before = await openFirst(page, a, b);
      await page.getByTestId('edit-statblock').click();
      await page.getByTestId(hpField(a)).fill(newHp(a));
      // a way out the guard does not know about: the page's own selection function, called directly
      await page.evaluate(() => {
        let c = document.querySelector('[data-testid="sheet-bar"]').__vueParentComponent;
        while (c && !c.setupState?.selectMonster) c = c.parent;
        c.setupState.selectMonster('Guard', 1);
      });
      await expect(editing(page)).toHaveCount(0);
      await expect(page.getByTestId('edit-statblock')).toBeVisible();
      expect(await library(page)).toEqual(before);
    });
  }
});
