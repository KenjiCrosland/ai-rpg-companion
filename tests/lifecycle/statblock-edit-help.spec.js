import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gotoTool } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';

/**
 * EDIT MODE HELPS, END TO END (plans/HANDOFF-check-badges-and-edit-help-2026-12-02.md, test category 8): on a 2024
 * sheet and on a 2014 sheet, fix hit points with one click, raise an ability score so a linked attack follows it, and
 * change an attack's ability in its Attack form (the attack form order); then save and read what was stored. No test reads the page's wording.
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const { withoutNote: tobias } = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-not-statted.json'), 'utf8'));
// PINNED (3 December): the sheets these tests read, as committed before the generator order's re-record
const PINNED = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-recorded-sheets.json'), 'utf8'));
const iress = PINNED.iress.sheet;

// a dice formula's average, as print floors it: the stored hit points must equal it
const average = (formula) => {
  const m = /^(\d+)d(\d+)(?:\s*([+-])\s*(\d+))?$/.exec(String(formula).trim());
  return Math.floor((Number(m[1]) * (Number(m[2]) + 1)) / 2) + (m[3] === '-' ? -1 : 1) * Number(m[4] ?? 0);
};
const stored = (page, name) => page.evaluate((n) => Object.values(JSON.parse(localStorage.getItem('monsters') || '{}')).flat().find((m) => m.name === n), name);

async function openForEdit(page, sheet) {
  await seedStorage(page, 'monsters', { 'Edit Help': [sheet] });
  await gotoTool(page, 'statblock-generator', { premium: true });
  await page.getByRole('button', { name: /Edit Help/ }).click();
  await page.locator('.statblock-row__button', { hasText: sheet.name }).click();
  await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
  await expect(page.getByTestId('save-edit')).toBeVisible();
}

test.describe('Statblock Generator — edit mode helps', () => {
  test('2024: hit point fix, an attack following its score, and an attack moved to another ability', async ({ page }) => {
    await openForEdit(page, tobias);
    await page.getByLabel('Hit Points').fill('50');
    await page.getByTestId('fix-hp-dice').click();
    await expect(page.getByTestId('hp-finding')).toHaveCount(0);

    // an attack row is its sentence with Edit; its ability is a field of the Attack form (the attack form order)
    await page.getByTestId('row-edit-Actions-1').click();
    await expect(page.getByTestId('attack-ability')).toHaveValue('DEX'); // Shortsword: every attack is built on DEX
    await page.getByTestId('attack-cancel').click();
    await page.getByTestId('edit-DEX').fill('18');
    await expect(page.getByTestId('row-Actions-1').locator('[data-row-sentence]')).toContainText('+7'); // it follows its score
    await page.getByTestId('row-edit-Actions-2').click(); // Hand Crossbow
    await page.getByTestId('attack-ability').selectOption('STR');
    await page.getByTestId('attack-save').click();
    await page.getByTestId('edit-INT').fill('-2');
    await page.getByTestId('edit-INT').blur();
    await expect(page.getByTestId('edit-INT')).toHaveValue('1'); // no negative ability score
    await page.getByTestId('save-edit').click();

    const m = await stored(page, tobias.name);
    expect(m.hp).not.toBe(tobias.hp);
    expect(m.hp).toBe(average(m.hp_formula));
    expect(m.stats.INT).toBe(1);
    const [sword, crossbow] = m.sections.Actions.filter((e) => /Attack Roll/.test(e.text));
    expect(sword.text).toContain('+7'); // DEX 18: +4 and proficiency +3
    expect(sword.text).toContain('(3d8 + 4)');
    expect(sword.ability).toBeUndefined(); // an inferred link is not written
    expect(sword.fields).toBeUndefined(); // nor fields, on a row the form did not save
    expect(crossbow.text).toContain('+5'); // STR 15: +2 and proficiency +3
    expect(crossbow.text).toContain('(4d6 + 2)');
    expect(crossbow.fields.ability).toBe('STR'); // the user's choice is kept, as a field
  });

  test('a stat beyond the books: hit points under a third of typical read unbalanced, and saving still works', async ({ page }) => {
    await openForEdit(page, tobias); // CR 5: typical 105 hit points; 30% is 31.5
    await page.getByLabel('Hit Points').fill('30');
    await page.getByTestId('save-edit').click();
    expect((await stored(page, tobias.name)).hp).toBe(30);
    await page.getByTestId('check-details-toggle').click();
    await expect(page.getByTestId('badge-overall')).toHaveAttribute('data-level', 'unbalanced');
    await expect(page.getByTestId('badge-defense')).toHaveAttribute('data-level', 'far-under');
    await expect(page.getByTestId('check-hp').locator('[data-verdict]')).toHaveAttribute('data-verdict', 'far-below');
  });

  test('2014: hit point fix, an attack following its score, and an attack moved to another ability', async ({ page }) => {
    await openForEdit(page, iress);
    await page.getByTestId('edit-hp-line').fill('50 (15d8 + 45)');
    await page.getByTestId('fix-hp-dice').click();
    await expect(page.getByTestId('hp-finding')).toHaveCount(0);

    for (const [i, ability] of [[1, 'STR'], [2, 'DEX']]) { // Rapier, Pistol: a mixed sheet, row by row
      await page.getByTestId(`row-edit-Actions-${i}`).click();
      await expect(page.getByTestId('attack-ability')).toHaveValue(ability);
      await page.getByTestId('attack-cancel').click();
    }
    await page.getByTestId('edit-STR').fill('18');
    await expect(page.getByTestId('row-Actions-1').locator('[data-row-sentence]')).toContainText('+8 to hit'); // it follows its score
    await page.getByTestId('row-edit-Actions-2').click();
    await page.getByTestId('attack-ability').selectOption('WIS');
    await page.getByTestId('attack-save').click();
    await page.getByTestId('edit-CHA').fill('-3');
    await page.getByTestId('edit-CHA').blur();
    await expect(page.getByTestId('edit-CHA')).toHaveValue('1'); // no negative ability score
    await page.getByTestId('save-edit').click();

    const m = await stored(page, iress.name);
    expect(m.attributes).toContain('CHA 1 (-5)');
    const [hp, formula] = /^(\d+) \(([^)]+)\)$/.exec(m.hit_points).slice(1);
    expect(Number(hp)).not.toBe(110);
    expect(Number(hp)).toBe(average(formula));
    const row = (n) => m.actions.find((e) => e.name === n);
    expect(row('Rapier').description).toContain('+8 to hit'); // STR 18: +4 and proficiency +4
    expect(row('Rapier').description).toContain('22 (4d8 + 4)');
    expect(row('Kick').description).toContain('+8 to hit');
    expect(row('Pistol').description).toContain('+9 to hit'); // WIS 20: +5 and proficiency +4
    expect(row('Pistol').description).toContain('(2d10 + 5)');
    expect(row('Pistol').fields.ability).toBe('WIS');
    expect(row('Rapier').ability).toBeUndefined();
    expect(row('Rapier').fields).toBeUndefined();
  });
});
