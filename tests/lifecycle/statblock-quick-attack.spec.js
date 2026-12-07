import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gotoTool } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';

/**
 * A QUICK ATTACK INSIDE THE MULTIATTACK FORM, END TO END (scripts/smoke-evidence/HANDOFF-quick-attack-report-2026-12-06.md,
 * section 8, tests 6 to 8). Storage and numbers only.
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const PINNED = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-recorded-sheets.json'), 'utf8'));
const pitfiend = PINNED.pitfiend.sheet;
// the Pit Fiend with no Multiattack and no attack rows: only Oathburn and its spellcasting are left in Actions
const unarmed = { ...pitfiend, name: 'Unarmed Fiend', sections: { ...pitfiend.sections, Actions: pitfiend.sections.Actions.filter((r) => /Oathburn|Spellcasting/.test(r.name)) } };

async function open(page, sheet) {
  await page.setViewportSize({ width: 1440, height: 900 });
  await seedStorage(page, 'monsters', { Quick: [sheet] });
  await gotoTool(page, 'statblock-generator', { premium: true });
  await page.getByRole('button', { name: /Quick/ }).click();
  await page.locator('.statblock-row__button', { hasText: sheet.name }).click();
  await page.getByTestId('edit-statblock').click();
  await expect(page.getByTestId('sheet-editor')).toBeVisible(); // it loads on demand
}
const stored = (page, name) => page.evaluate((n) => Object.values(JSON.parse(localStorage.getItem('monsters') || '{}')).filter(Array.isArray).flat().find((m) => m.name === n), name);
const saveAndReload = async (page) => {
  await page.getByTestId('bar-save-edit').click();
  await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
  await page.reload();
};
async function makeQuick(page, i, name, type) {
  await page.getByTestId(`ma-quick-name-${i}`).fill(name);
  await page.getByTestId(`ma-quick-type-${i}`).selectOption(type);
  await page.getByTestId(`ma-quick-add-${i}`).click();
}

test.describe('Statblock Generator — a quick attack in the Multiattack form', () => {
  test('6. "New attack…", filled and added: the balance line moves; Done and save store the attack and the routine points at it', async ({ page }) => {
    await open(page, pitfiend);
    await page.getByTestId('ma-edit').click();
    await page.getByTestId('ma-line-attack-0').locator('select').selectOption('__new__');
    await expect(page.getByTestId('ma-quick-0')).toBeVisible();
    await expect(page.getByTestId('ma-quick-add-0')).toBeDisabled(); // a name and a type first
    // while the line is on "New attack…" it counts nothing: no sentence and no balance line yet, and Done waits
    await expect(page.getByTestId('ma-balance')).toHaveCount(0);
    await expect(page.getByTestId('ma-save')).toBeDisabled();
    await makeQuick(page, 0, 'Tail Lash', 'Bludgeoning');
    await expect(page.getByTestId('ma-quick-0')).toHaveCount(0);
    await expect(page.getByTestId('ma-balance')).toHaveAttribute('data-after', /\d/);
    await expect(page.getByTestId('ma-preview')).toContainText('Tail Lash');
    await page.getByTestId('ma-save').click();
    await saveAndReload(page);
    const m = await stored(page, pitfiend.name);
    const tail = m.sections.Actions.find((r) => r.name === 'Tail Lash');
    expect(tail.fields.kind).toBe('attack');
    expect(tail.fields.damage[0].type).toBe('Bludgeoning');
    const ma = m.sections.Actions.find((r) => r.name === 'Multiattack');
    expect(ma.fields.lines.flatMap((l) => l.rows)).toContain(tail.id);
  });

  test('7. a quick attack added and then Cancel: nothing stored, no new row', async ({ page }) => {
    await open(page, pitfiend);
    await page.getByTestId('ma-edit').click();
    await page.getByTestId('ma-line-attack-0').locator('select').selectOption('__new__');
    await makeQuick(page, 0, 'Tail Lash', 'Bludgeoning');
    await page.getByTestId('ma-cancel').click();
    await expect(page.locator('[data-row-name="Tail Lash"]')).toHaveCount(0);
    await saveAndReload(page);
    expect((await stored(page, pitfiend.name)).sections.Actions.some((r) => r.name === 'Tail Lash')).toBe(false);
  });

  test('8. a sheet with no attacks opens the Multiattack form on a quick attack; Done leaves a Multiattack and one attack', async ({ page }) => {
    await open(page, unarmed);
    await page.getByTestId('ma-add').click();
    await expect(page.getByTestId('ma-quick-0')).toBeVisible();
    await makeQuick(page, 0, 'Claw', 'Slashing');
    await page.getByTestId('ma-line-count-0').fill('2');
    await page.getByTestId('ma-save').click();
    await saveAndReload(page);
    const actions = (await stored(page, unarmed.name)).sections.Actions;
    expect(actions.filter((r) => r.name === 'Multiattack')).toHaveLength(1);
    expect(actions.filter((r) => r.fields?.kind === 'attack').map((r) => r.name)).toEqual(['Claw']);
    expect(actions.find((r) => r.name === 'Multiattack').fields.lines).toEqual([{ count: 2, rows: [actions.find((r) => r.name === 'Claw').id] }]);
  });
});
