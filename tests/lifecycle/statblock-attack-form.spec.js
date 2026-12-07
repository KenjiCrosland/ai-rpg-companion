import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gotoTool } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';

/**
 * ROW FORMS OPEN IN PLACE, AND THE ATTACK FORM, END TO END. The owner, 6 December, after the build: the form opens only
 * for a NEW attack; an existing attack is edited directly in its name and text boxes. (scripts/smoke-evidence/HANDOFF-attack-form-report-2026-12-06.md). On the Pit Fiend (2024) and Captain Iress Vane (2014). Storage, focus and what can be pressed; the one sentence
 * compared is the panel's own head against what it stored.
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const PINNED = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-recorded-sheets.json'), 'utf8'));
const pitfiend = PINNED.pitfiend.sheet; // Actions: Multiattack, Bite (not read: damage in its free text), Fiery Mace, Devilish Claw, …
const iress = PINNED.iress.sheet; // Actions: Multiattack, Rapier, Pistol, Kick

async function open(page, sheets, name, { phone = false } = {}) {
  await page.setViewportSize(phone ? { width: 400, height: 860 } : { width: 1440, height: 900 });
  await seedStorage(page, 'monsters', { Attacks: sheets });
  await gotoTool(page, 'statblock-generator', { premium: true });
  const menu = () => page.getByRole('button', { name: /Menu|Toggle menu/ }).first().evaluate((b) => b.click());
  if (phone) await menu();
  await page.getByRole('button', { name: /Attacks/ }).click();
  await page.locator('.statblock-row__button', { hasText: name }).click();
  if (phone) await page.locator('.overlay').first().evaluate((e) => e.click()).catch(() => {});
  await page.getByTestId('edit-statblock').click();
  await expect(page.getByTestId('sheet-editor')).toBeVisible(); // it loads on demand
}
const stored = (page, name) => page.evaluate((n) => Object.values(JSON.parse(localStorage.getItem('monsters') || '{}')).filter(Array.isArray).flat().find((m) => m.name === n), name);
const actionsOf = (m) => (m.sections ? m.sections.Actions : m.actions);
const textOf = (r) => r?.text ?? r?.description;
const row = (page, name) => page.locator(`[data-row-name="${name}"]`);
// whether an element can be pressed: nothing around it is inert
const pressable = (loc) => loc.evaluate((el) => !el.closest('[inert]'));
const headSentence = async (page, prefix) => (await page.getByTestId(`${prefix}-preview`).locator('p').textContent()).replace(/^\s*[^.]+\.\s*/, '').trim();
const panelDpr = (page) => page.getByTestId('sidebar-check').getByTestId('check-dpr');

test.describe('Statblock Generator — row forms open in place', () => {
  for (const phone of [false, true]) {
    test(`6. the Multiattack opens in place${phone ? ' on a phone' : ''}: no dialog, the rows after it in view and waiting, pressable again after Done`, async ({ page }) => {
      await open(page, [pitfiend], pitfiend.name, { phone });
      await page.getByTestId('ma-edit').click();
      await expect(page.getByTestId('ma-panel')).toBeVisible();
      await expect(page.locator('[role="dialog"]')).toHaveCount(0);
      const after = row(page, 'Fiery Mace');
      await after.scrollIntoViewIfNeeded();
      await expect(after).toBeVisible();
      expect(await pressable(after)).toBe(false);
      expect(await pressable(page.getByTestId('edit-name'))).toBe(false);
      await page.getByTestId('ma-save').click();
      await expect(page.getByTestId('ma-panel')).toHaveCount(0);
      expect(await pressable(after)).toBe(true);
      await expect(page.getByTestId('ma-edit')).toBeFocused(); // focus goes back to the row's Edit
    });
  }

  test('Escape is Cancel: a new attack half-filled and escaped leaves no row', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await page.getByTestId('add-attack-Actions').click();
    await page.getByTestId('attack-name').fill('Tail Lash');
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('attack-panel')).toHaveCount(0);
    await expect(row(page, 'Tail Lash')).toHaveCount(0);
  });
});

test.describe('Statblock Generator — the Attack form', () => {
  for (const [ed, sheet] of [['2024', pitfiend], ['2014', iress]]) {
    test(`7. ${ed}: a new attack with nine dice, Done, save, reload: it has fields and the sentence the panel showed`, async ({ page }) => {
      await open(page, [sheet], sheet.name);
      await page.getByTestId('add-attack-Actions').click();
      await page.getByTestId('attack-name').fill('Tail Lash');
      await page.getByTestId('attack-dmg-n-0').fill('9');
      await page.getByTestId('attack-dmg-type-0').selectOption('Bludgeoning');
      const shown = await headSentence(page, 'attack');
      await page.getByTestId('attack-save').click();
      // (damage per round need not move: the Multiattack's round is still the best one)
      await page.getByTestId('bar-save-edit').click();
      await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
      await page.reload();
      const r = actionsOf(await stored(page, sheet.name)).find((x) => x.name === 'Tail Lash');
      expect(r.fields.kind).toBe('attack');
      expect(r.fields.damage[0].n).toBe(9);
      expect(textOf(r).replace(/\*/g, '')).toBe(shown); // the panel shows print's italics rendered; storage keeps the marks
    });
  }

  test('8. the bar\'s Save with a new attack open: nothing stored and focus kept while it cannot be written; applied and saved once it can', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await page.getByTestId('add-attack-Actions').click();
    await page.getByTestId('attack-dmg-type-0').selectOption('Fire');
    await page.getByTestId('bar-save-edit').click(); // no name yet
    await expect(page.getByTestId('attack-panel')).toBeVisible();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    expect(actionsOf(await stored(page, pitfiend.name)).some((x) => x.name === 'Flaming Mace')).toBe(false);
    expect(await page.evaluate(() => !!document.activeElement?.closest('[data-testid="attack-panel"]'))).toBe(true);
    await page.getByTestId('attack-name').fill('Flaming Mace');
    await page.getByTestId('bar-save-edit').click();
    await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
    const r = actionsOf(await stored(page, pitfiend.name)).find((x) => x.name === 'Flaming Mace');
    expect(r.fields.kind).toBe('attack');
  });

  for (const [ed, sheet] of [['2024', pitfiend], ['2014', iress]]) {
    test(`9. ${ed}: "+ Add attack" makes one new row with fields; Cancel on a new one leaves no row`, async ({ page }) => {
      await open(page, [sheet], sheet.name);
      const count = actionsOf(sheet).length;
      await page.getByTestId('add-attack-Actions').click();
      await expect(page.getByTestId('attack-panel')).toBeVisible();
      await page.getByTestId('attack-cancel').click();
      await expect(page.getByTestId('attack-panel')).toHaveCount(0);
      await expect(page.getByTestId('add-attack-Actions')).toBeFocused();
      await page.getByTestId('add-attack-Actions').click();
      await expect(page.getByTestId('attack-save')).toBeDisabled(); // a new attack waits for a name and a damage type
      await page.getByTestId('attack-name').fill('Tail Lash');
      await page.getByTestId('attack-dmg-type-0').selectOption('Bludgeoning');
      await page.getByTestId('attack-save').click();
      await page.getByTestId('bar-save-edit').click();
      await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
      const rows = actionsOf(await stored(page, sheet.name));
      expect(rows).toHaveLength(count + 1);
      const added = rows.find((x) => x.name === 'Tail Lash');
      expect(added.fields.damage[0].type).toBe('Bludgeoning');
      expect(added.id).toBeTruthy();
    });
  }

  test('10. an existing attack is edited directly; a form-made attack has no Re-roll, and typing in its text makes it text again', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    // an attack on the sheet: its name and text boxes, no Edit
    await expect(row(page, 'Fiery Mace').locator('[data-testid^="row-text-"]')).toBeVisible();
    await expect(row(page, 'Fiery Mace').locator('[data-testid^="row-edit-"]')).toHaveCount(0);
    // a new attack made in the form: afterwards it is a row like the others, without Re-roll
    await page.getByTestId('add-attack-Actions').click();
    await page.getByTestId('attack-name').fill('Tail Lash');
    await page.getByTestId('attack-dmg-type-0').selectOption('Bludgeoning');
    await page.getByTestId('attack-save').click();
    await expect(row(page, 'Tail Lash')).toHaveAttribute('data-state', 'fields');
    await expect(row(page, 'Tail Lash').locator('[data-testid^="reroll-"]')).toHaveCount(0);
    await row(page, 'Tail Lash').locator('[data-testid^="row-text-"]').fill('*Melee Attack Roll:* +14, reach 10 ft. 20 (3d8 + 7) Bludgeoning damage.');
    await page.getByTestId('bar-save-edit').click();
    await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
    const r = actionsOf(await stored(page, pitfiend.name)).find((x) => x.name === 'Tail Lash');
    expect(r.fields).toBeUndefined();
    expect(textOf(r)).toContain('20 (3d8 + 7)');
  });

  test('11. leaving the sheet with a new attack half-filled asks first', async ({ page }) => {
    await open(page, [pitfiend, iress], pitfiend.name);
    await page.getByTestId('add-attack-Actions').click();
    await page.getByTestId('attack-name').fill('Tail Lash');
    await page.getByTestId('sidebar-check-close').click();
    await page.locator('.statblock-row__button', { hasText: iress.name }).click();
    await expect(page.getByTestId('confirm-alt')).toBeVisible();
    await page.getByTestId('confirm-cancel').click(); // keep editing
    await expect(page.getByTestId('attack-panel')).toBeVisible();
    await expect(page.getByTestId('attack-name')).toHaveValue('Tail Lash');
  });
});
