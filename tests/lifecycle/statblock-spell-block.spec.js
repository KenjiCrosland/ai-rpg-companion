import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gotoTool } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';

/**
 * THE SPELL BLOCK FORM, END TO END (scripts/smoke-evidence/HANDOFF-spell-block-report-2026-12-07.md, the order's section
 * 8, tests 9 to 15). "+ Add spell block" opens a form in place for a NEW block; after Done the row is edited directly.
 * On the Pit Fiend (2024) and Captain Iress Vane (2014). Storage, focus, numbers and what can be pressed; the one
 * sentence compared is the panel's own head against what it stored.
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const PINNED = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-recorded-sheets.json'), 'utf8'));
const pitfiend = PINNED.pitfiend.sheet;
const iress = PINNED.iress.sheet;

async function open(page, sheets, name, { phone = false } = {}) {
  await page.setViewportSize(phone ? { width: 400, height: 860 } : { width: 1440, height: 900 });
  await seedStorage(page, 'monsters', { Spells: sheets });
  await gotoTool(page, 'statblock-generator', { premium: true });
  if (phone) await page.getByRole('button', { name: /Menu|Toggle menu/ }).first().evaluate((b) => b.click());
  await page.getByRole('button', { name: /Spells/ }).click();
  await page.locator('.statblock-row__button', { hasText: name }).click();
  if (phone) await page.locator('.overlay').first().evaluate((e) => e.click()).catch(() => {});
  await page.getByTestId('edit-statblock').click();
  await expect(page.getByTestId('sheet-editor')).toBeVisible(); // it loads on demand
}
const stored = (page, name) => page.evaluate((n) => Object.values(JSON.parse(localStorage.getItem('monsters') || '{}')).filter(Array.isArray).flat().find((m) => m.name === n), name);
const actionsOf = (m) => (m.sections ? m.sections.Actions : m.actions);
const textOf = (r) => r?.text ?? r?.description;
/** the panel head's words, as the page shows a stored block: list marks and italics marks taken out, one line a group */
const asShown = (t) => String(t).replace(/^- /gm, '').replace(/\n\n+/g, '\n').replace(/\*/g, '').trim();
const head = async (page) => (await page.getByTestId('spell-preview').locator('p').innerText()).replace(/^\s*Spellcasting\.\s*/, '').trim();

test.describe('Statblock Generator — the spell block form', () => {
  for (const [ed, sheet] of [['2024', pitfiend], ['2014', iress]]) {
    test(`9. ${ed}: two letters, arrow down, Enter; a second group; Done, save, reload: the row has its fields and the sentence the panel showed`, async ({ page }) => {
      await open(page, [sheet], sheet.name);
      await page.getByTestId('add-spell-Actions').click();
      await expect(page.getByTestId('spell-panel')).toBeVisible();
      await expect(page.locator('[role="dialog"]')).toHaveCount(0); // in place, not a dialog
      await page.getByTestId('spell-add-0').fill('ic');
      await page.getByTestId('spell-add-0').press('ArrowDown');
      await page.getByTestId('spell-add-0').press('Enter');
      await expect(page.getByTestId('spell-chip-0-0')).toBeVisible();
      await page.getByTestId('spell-group-add').click();
      await page.getByTestId('spell-group-uses-1').selectOption('1');
      await page.getByTestId('spell-add-1').fill('Cone of Cold');
      await page.getByTestId('spell-add-1').press('Enter');
      const balance = page.getByTestId('spell-balance');
      const before = await balance.getAttribute('data-before');
      await expect(balance).not.toHaveAttribute('data-after', before); // the panel's damage line moved
      const shown = await head(page);
      await page.getByTestId('spell-save').click();
      await expect(page.getByTestId('spell-panel')).toHaveCount(0);
      await page.getByTestId('bar-save-edit').click();
      await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
      await page.reload();
      const r = actionsOf(await stored(page, sheet.name)).at(-1);
      expect(r.name).toBe('Spellcasting');
      expect(r.fields.kind).toBe('spellcasting');
      expect(r.fields.groups.map((g) => g.uses)).toEqual([0, 1]);
      expect(asShown(textOf(r))).toBe(shown);
    });
  }

  test('10. a spell the SRD does not have becomes a chip, and the panel names it as not counted', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await page.getByTestId('add-spell-Actions').click();
    await page.getByTestId('spell-add-0').fill('Shadow Lash');
    await page.getByTestId('spell-add-0').press('Enter');
    await expect(page.getByTestId('spell-chip-0-0')).toBeVisible();
    await expect(page.getByTestId('spell-not-counted')).toHaveAttribute('data-names', 'Shadow Lash');
    // an SRD spell that deals no damage is not named beside it
    await page.getByTestId('spell-add-0').fill('Hold Person');
    await page.getByTestId('spell-add-0').press('Enter');
    await expect(page.getByTestId('spell-not-counted')).toHaveAttribute('data-names', 'Shadow Lash');
  });

  test('11. a sheet with a Spellcasting row has no "+ Add spell block"', async ({ page }) => {
    const caster = JSON.parse(JSON.stringify(pitfiend));
    caster.sections.Actions.push({ name: 'Spellcasting', text: 'The pit fiend casts one of the following spells, using Charisma as the spellcasting ability (spell save DC 21):\n\n- **At Will:** *Detect Magic*' });
    await open(page, [pitfiend, caster].map((s, i) => ({ ...s, name: i ? 'Caster Fiend' : s.name })), pitfiend.name);
    await expect(page.getByTestId('add-spell-Actions')).toBeVisible();
    await page.getByTestId('cancel-edit').click();
    await page.locator('.statblock-row__button', { hasText: 'Caster Fiend' }).click();
    await page.getByTestId('edit-statblock').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await expect(page.getByTestId('add-spell-Actions')).toHaveCount(0);
  });

  test('12. Cancel and Escape leave no row and give focus back; the sheet\'s Save with an empty block stores nothing and keeps focus', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    const count = actionsOf(pitfiend).length;
    for (const close of ['cancel', 'escape']) {
      await page.getByTestId('add-spell-Actions').click();
      await page.getByTestId('spell-add-0').fill('Fireball');
      await page.getByTestId('spell-add-0').press('Enter');
      if (close === 'cancel') await page.getByTestId('spell-cancel').click(); else await page.keyboard.press('Escape');
      await expect(page.getByTestId('spell-panel')).toHaveCount(0);
      await expect(page.locator('[data-row-name="Spellcasting"]')).toHaveCount(0);
      await expect(page.getByTestId('add-spell-Actions')).toBeFocused();
    }
    await page.getByTestId('add-spell-Actions').click();
    await page.getByTestId('bar-save-edit').click();
    await expect(page.getByTestId('spell-panel')).toBeVisible();
    expect(await page.evaluate(() => !!document.activeElement?.closest('[data-testid="spell-panel"]'))).toBe(true);
    expect(actionsOf(await stored(page, pitfiend.name))).toHaveLength(count);
  });

  test('13. after Done the row is edited directly: a text box, no Re-roll; typing in it stores a row without fields', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await page.getByTestId('add-spell-Actions').click();
    await page.getByTestId('spell-add-0').fill('Fireball');
    await page.getByTestId('spell-add-0').press('Enter');
    await page.getByTestId('spell-save').click();
    const r = page.locator('[data-row-name="Spellcasting"]');
    await expect(r.locator('[data-testid^="row-text-"]')).toBeVisible();
    await expect(r.locator('[data-testid^="reroll-"]')).toHaveCount(0);
    await expect(page.getByTestId('add-spell-Actions')).toHaveCount(0);
    const box = r.locator('[data-testid^="row-text-"]');
    await box.fill(`${await box.inputValue()}\n- **1/Day Each:** *Cone of Cold*`);
    await page.getByTestId('bar-save-edit').click();
    await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
    const s = actionsOf(await stored(page, pitfiend.name)).find((x) => x.name === 'Spellcasting');
    expect(s.fields).toBeUndefined();
    expect(textOf(s)).toContain('*Cone of Cold*');
  });

  test('14. leaving the sheet with a half-built block asks first', async ({ page }) => {
    await open(page, [pitfiend, iress], pitfiend.name);
    await page.getByTestId('add-spell-Actions').click();
    await page.getByTestId('spell-add-0').fill('Fireball');
    await page.getByTestId('spell-add-0').press('Enter');
    await page.getByTestId('sidebar-check-close').click();
    await page.locator('.statblock-row__button', { hasText: iress.name }).click();
    await expect(page.getByTestId('confirm-alt')).toBeVisible();
    await page.getByTestId('confirm-cancel').click(); // keep editing
    await expect(page.getByTestId('spell-chip-0-0')).toBeVisible();
  });

  test('15. at 400 wide the panel has no sideways scroll, every control is inside it and has a name', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name, { phone: true });
    await page.getByTestId('add-spell-Actions').click();
    for (const n of ['Fireball', 'Shadow Lash', 'Hold Person']) { await page.getByTestId('spell-add-0').fill(n); await page.getByTestId('spell-add-0').press('Enter'); }
    await page.getByTestId('spell-group-add').click();
    await page.getByTestId('spell-add-1').fill('co'); // the list open
    const panel = page.getByTestId('spell-panel');
    const out = await panel.evaluate((el) => {
      const box = el.getBoundingClientRect();
      const controls = [...el.querySelectorAll('input, select, textarea, button')].filter((c) => c.getBoundingClientRect().width > 0);
      return {
        scrolls: el.scrollWidth > el.clientWidth + 1,
        page: document.documentElement.scrollWidth > window.innerWidth + 1,
        outside: controls.filter((c) => { const r = c.getBoundingClientRect(); return r.left < box.left - 1 || r.right > box.right + 1; }).map((c) => c.getAttribute('data-testid') || c.outerHTML.slice(0, 60)),
        unnamed: controls.filter((c) => c.tagName !== 'BUTTON' && !c.getAttribute('aria-label') && !c.getAttribute('aria-labelledby') && !(c.labels && c.labels.length)).map((c) => c.getAttribute('data-testid') || c.outerHTML.slice(0, 60)),
        unnamedButtons: controls.filter((c) => c.tagName === 'BUTTON' && !(c.getAttribute('aria-label') || c.textContent.trim())).length,
      };
    });
    expect(out).toEqual({ scrolls: false, page: false, outside: [], unnamed: [], unnamedButtons: 0 });
  });
});
