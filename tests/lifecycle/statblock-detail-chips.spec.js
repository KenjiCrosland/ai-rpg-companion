import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gotoTool } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';

/**
 * CHIPS FOR RESISTANCES AND IMMUNITIES, END TO END (plans/HANDOFF-detail-chips-2026-12-06.md, section 6, tests 8 to 11):
 * an item added by Enter, an item typed and left in the slot when the sheet is saved, a chip removed, and a hidden line
 * opened by its button. What a reload finds stored, on a 2024 sheet and a 2014 sheet. Storage and focus only.
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const PINNED = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-recorded-sheets.json'), 'utf8'));
const pitfiend = PINNED.pitfiend.sheet; // 2024: Resistances "Cold", Immunities "Fire, Poison; Poisoned"
const zolga = PINNED.zolga.sheet; // 2014: Condition immunities "charmed"

async function open(page, sheet) {
  await page.setViewportSize({ width: 1440, height: 900 });
  await seedStorage(page, 'monsters', { Chips: [sheet] });
  await gotoTool(page, 'statblock-generator', { premium: true });
  await page.getByRole('button', { name: /Chips/ }).click();
  await page.locator('.statblock-row__button', { hasText: sheet.name }).click();
  await page.getByTestId('edit-statblock').click();
  await expect(page.getByTestId('sheet-editor')).toBeVisible(); // it loads on demand
}
const stored = (page, name) => page.evaluate((n) => Object.values(JSON.parse(localStorage.getItem('monsters') || '{}')).filter(Array.isArray).flat().find((m) => m.name === n), name);
const without = (m, key) => { const c = JSON.parse(JSON.stringify(m)); delete c[key]; delete c.other_edition; return c; };
const saveAndReload = async (page) => {
  await page.getByTestId('bar-save-edit').click();
  await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
  await page.reload();
};

test.describe('Statblock Generator — chips for resistances and immunities', () => {
  for (const [ed, sheet, key, typed, line] of [
    ['2024', pitfiend, 'immunities', 'Charmed', 'Fire, Poison; Charmed, Poisoned'],
    ['2014', zolga, 'condition_immunities', 'Frightened', 'charmed, frightened'],
  ]) {
    test(`${ed}: an item added with Enter is stored where print puts it, and nothing else changes`, async ({ page }) => {
      await open(page, sheet);
      await page.getByTestId(`edit-${key}`).pressSequentially(typed);
      await page.getByTestId(`edit-${key}`).press('Enter');
      await expect(page.getByTestId('sheet-editor')).toBeVisible(); // Enter in the slot does not save the sheet
      await saveAndReload(page);
      const m = await stored(page, sheet.name);
      expect(m[key]).toBe(line);
      expect(without(m, key)).toEqual(without(sheet, key));
    });
  }

  test('an item typed and not yet added when Save changes is pressed is stored', async ({ page }) => {
    await open(page, pitfiend);
    await page.getByTestId('edit-resistances').pressSequentially('Thunder');
    await saveAndReload(page);
    expect((await stored(page, pitfiend.name)).resistances).toBe('Cold, Thunder');
  });

  test('a chip removed by its ✕ is gone from the stored line; nothing else changes', async ({ page }) => {
    await open(page, pitfiend);
    await page.getByTestId('chips-immunities').locator('[data-chip-remove="Poison"]').click();
    await expect(page.getByTestId('edit-immunities')).toBeFocused();
    await saveAndReload(page);
    const m = await stored(page, pitfiend.name);
    expect(m.immunities).toBe('Fire; Poisoned');
    expect(without(m, 'immunities')).toEqual(without(pitfiend, 'immunities'));
  });

  test('a hidden list line opens as chips with the cursor in its slot, and its first item is stored', async ({ page }) => {
    await open(page, pitfiend);
    await expect(page.getByTestId('chips-vulnerabilities')).toHaveCount(0);
    await page.getByTestId('add-line-vulnerabilities').click();
    await expect(page.getByTestId('chips-vulnerabilities')).toBeVisible();
    await expect(page.getByTestId('edit-vulnerabilities')).toBeFocused();
    await page.keyboard.type('Radiant');
    await page.keyboard.press('Enter');
    await saveAndReload(page);
    expect((await stored(page, pitfiend.name)).vulnerabilities).toBe('Radiant');
  });

  test('a line holding an item off the field\'s list opens as a text box, and is stored as typed (section 10)', async ({ page }) => {
    const line = 'bludgeoning, piercing, and slashing from nonmagical attacks';
    const sheet = { ...zolga, damage_resistances: line };
    await open(page, sheet);
    await expect(page.getByTestId('chips-damage_resistances')).toHaveCount(0);
    await expect(page.getByTestId('edit-damage_resistances')).toHaveValue(line);
    await saveAndReload(page);
    expect((await stored(page, sheet.name)).damage_resistances).toBe(line);
  });
});
