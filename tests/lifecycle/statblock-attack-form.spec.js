import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gotoTool } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';

/**
 * ROW FORMS OPEN IN PLACE, AND THE ATTACK FORM, END TO END (plans/HANDOFF-attack-form-2026-12-06.md, section 6, tests 6
 * to 11). On the Pit Fiend (2024) and Captain Iress Vane (2014). Storage, focus and what can be pressed; the one sentence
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

  test('Escape is Cancel, and the row is as it was', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    const before = await row(page, 'Fiery Mace').locator('[data-row-sentence]').textContent();
    await row(page, 'Fiery Mace').locator('[data-testid^="row-edit-"]').click();
    await page.getByTestId('attack-dmg-n-0').fill('9');
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('attack-panel')).toHaveCount(0);
    await expect(row(page, 'Fiery Mace').locator('[data-row-sentence]')).toHaveText(before);
  });
});

test.describe('Statblock Generator — the Attack form', () => {
  for (const [ed, sheet, name] of [['2024', pitfiend, 'Fiery Mace'], ['2014', iress, 'Rapier']]) {
    test(`7. ${ed}: new dice for ${name}, Done, save, reload: the row has fields and the sentence the panel showed, and the damage moved`, async ({ page }) => {
      await open(page, [sheet], sheet.name);
      const dprBefore = await panelDpr(page).getAttribute('data-value');
      await row(page, name).locator('[data-testid^="row-edit-"]').click();
      await page.getByTestId('attack-dmg-n-0').fill('9');
      const shown = await headSentence(page, 'attack');
      await page.getByTestId('attack-save').click();
      await expect(panelDpr(page)).not.toHaveAttribute('data-value', dprBefore);
      await page.getByTestId('bar-save-edit').click();
      await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
      await page.reload();
      const r = actionsOf(await stored(page, sheet.name)).find((x) => x.name === name);
      expect(r.fields.kind).toBe('attack');
      expect(r.fields.damage[0].n).toBe(9);
      expect(textOf(r).replace(/\*/g, '')).toBe(shown); // the panel shows print's italics rendered; storage keeps the marks
    });
  }

  test('8. the bar\'s Save with a form open: applied and saved when it can be written; nothing stored and focus kept when it cannot', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await row(page, 'Fiery Mace').locator('[data-testid^="row-edit-"]').click();
    await page.getByTestId('attack-name').fill('');
    await page.getByTestId('bar-save-edit').click();
    await expect(page.getByTestId('attack-panel')).toBeVisible();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    expect(actionsOf(await stored(page, pitfiend.name)).some((x) => x.fields)).toBe(false);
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

  test('10. an attack the page cannot read opens by hand; an ordinary row keeps its text box', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await expect(row(page, 'Bite')).toHaveAttribute('data-state', 'unread');
    await row(page, 'Bite').locator('[data-testid^="row-edit-"]').click();
    await expect(page.getByTestId('attack-hand-text')).toHaveValue(textOf(actionsOf(pitfiend).find((x) => x.name === 'Bite')));
    await page.getByTestId('attack-hand-cancel').click();
    await expect(page.getByTestId('row-text-Traits-0')).toBeVisible();
  });

  test('11. leaving the sheet with a changed form open asks first', async ({ page }) => {
    await open(page, [pitfiend, iress], pitfiend.name);
    await row(page, 'Fiery Mace').locator('[data-testid^="row-edit-"]').click();
    await page.getByTestId('attack-dmg-n-0').fill('9');
    await page.getByTestId('sidebar-check-close').click();
    await page.locator('.statblock-row__button', { hasText: iress.name }).click();
    await expect(page.getByTestId('confirm-alt')).toBeVisible();
    await page.getByTestId('confirm-cancel').click(); // keep editing
    await expect(page.getByTestId('attack-panel')).toBeVisible();
    await expect(page.getByTestId('attack-dmg-n-0')).toHaveValue('9');
  });
});
