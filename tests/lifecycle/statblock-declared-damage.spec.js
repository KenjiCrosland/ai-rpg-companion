import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gotoTool } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';

/**
 * A ROW THE CHECK CAN'T READ, AND WHAT THE GM SAYS IT COUNTS AS, END TO END (action forms, stage 5; the order's
 * section 10, tests 10 to 15; scripts/smoke-evidence/HANDOFF-declared-damage-report-2026-12-09.md). On the Pit Fiend
 * (2024: its trait Gathered Oaths is not counted) and Captain Iress Vane (2014: a trait typed here). Storage, focus,
 * numbers and what can be pressed; no copy is read.
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const PINNED = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-recorded-sheets.json'), 'utf8'));
const pitfiend = PINNED.pitfiend.sheet;
const iress = PINNED.iress.sheet;

async function pick(page, name, { phone = false } = {}) {
  if (phone) await page.getByRole('button', { name: /Menu|Toggle menu/ }).first().evaluate((b) => b.click());
  await page.getByRole('button', { name: /Declared/ }).click();
  await page.locator('.statblock-row__button', { hasText: name }).click();
  if (phone) await page.locator('.overlay').first().evaluate((e) => e.click()).catch(() => {});
  await page.getByTestId('edit-statblock').click();
  await expect(page.getByTestId('sheet-editor')).toBeVisible(); // it loads on demand
}
async function open(page, sheets, name, { phone = false } = {}) {
  await page.setViewportSize(phone ? { width: 400, height: 860 } : { width: 1440, height: 900 });
  await seedStorage(page, 'monsters', { Declared: sheets });
  await gotoTool(page, 'statblock-generator', { premium: true });
  await pick(page, name, { phone });
}
const stored = (page, name) => page.evaluate((n) => Object.values(JSON.parse(localStorage.getItem('monsters') || '{}')).filter(Array.isArray).flat().find((m) => m.name === n), name);
const traitsOf = (m) => (m.sections ? m.sections.Traits : m.abilities);
const save = async (page) => { await page.getByTestId('bar-save-edit').click(); await expect(page.getByTestId('sheet-editor')).toHaveCount(0); };
const panelDpr = (page) => page.getByTestId('sidebar-check').getByTestId('check-dpr');
const inBox = (page) => page.evaluate(() => !!document.activeElement?.closest('[data-testid="declare-box"]'));

/**
 * The row the test declares: the Pit Fiend's Gathered Oaths (Traits, first); on Captain Iress Vane a trait typed here,
 * third after his two. `name` puts a limit in the name when given.
 */
async function target(page, ed, { name } = {}) {
  if (ed === '2024' && !name) return { sec: 'Traits', i: 0, rowName: 'Gathered Oaths' };
  const i = ed === '2024' ? pitfiend.sections.Traits.length : iress.abilities.length;
  const rowName = name ?? 'Smoke Bombs';
  await page.getByTestId('add-Traits').click();
  await page.getByTestId(`row-name-Traits-${i}`).fill(rowName);
  await page.getByTestId(`row-text-Traits-${i}`).fill('Smoke and shrapnel burst around it: 7 (2d6) Fire damage to each creature that is nearby.');
  return { sec: 'Traits', i, rowName };
}

test.describe('Statblock Generator — say what a row counts as', () => {
  for (const [ed, sheet] of [['2024', pitfiend], ['2014', iress]]) {
    test(`10. ${ed}: the link opens the box; Done waits for a number; an area, Done: the line, and the figure the box showed; save, reload: stored, and shown again`, async ({ page }) => {
      await open(page, [sheet], sheet.name);
      const { sec, i, rowName } = await target(page, ed);
      const before = await panelDpr(page).getAttribute('data-value');
      await page.getByTestId(`declare-${sec}-${i}`).click();
      await expect(page.getByTestId('declare-box')).toBeVisible();
      await expect(page.getByTestId('declare-damage')).toBeFocused();
      await page.getByTestId('declare-damage').fill('');
      await expect(page.getByTestId('declare-done')).toBeDisabled();
      await page.getByTestId('declare-damage').fill('30');
      await page.getByTestId('declare-who-area').check();
      const balance = page.getByTestId('declare-balance');
      await expect(balance).toHaveAttribute('data-before', before);
      const after = await balance.getAttribute('data-after');
      expect(after).not.toBe(before);
      await page.getByTestId('declare-done').click();
      await expect(page.getByTestId('declare-box')).toHaveCount(0);
      await expect(page.getByTestId(`declared-${sec}-${i}`)).toBeVisible();
      await expect(page.getByTestId(`declare-${sec}-${i}`)).toHaveCount(0);
      await expect(page.getByTestId(`declare-change-${sec}-${i}`)).toBeFocused();
      await expect(panelDpr(page)).toHaveAttribute('data-value', after);
      await save(page);
      await page.reload();
      const r = traitsOf(await stored(page, sheet.name)).find((x) => x.name === rowName);
      expect(r.declared).toEqual({ damage: 30, area: true, often: 'round' });
      await pick(page, sheet.name);
      await expect(page.getByTestId(`declared-${sec}-${i}`)).toBeVisible();
      await expect(panelDpr(page)).toHaveAttribute('data-value', after);
    });
  }

  test('11. "Stop counting it": the link is back and damage per round is what it was; save, reload: no declaration on the row', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    const before = await panelDpr(page).getAttribute('data-value');
    await page.getByTestId('declare-Traits-0').click();
    await page.getByTestId('declare-damage').fill('25');
    await page.getByTestId('declare-done').click();
    await expect(panelDpr(page)).not.toHaveAttribute('data-value', before);
    await page.getByTestId('declare-stop-Traits-0').click();
    await expect(page.getByTestId('declare-Traits-0')).toBeVisible();
    await expect(page.getByTestId('declare-Traits-0')).toBeFocused();
    await expect(panelDpr(page)).toHaveAttribute('data-value', before);
    await save(page);
    await page.reload();
    expect('declared' in traitsOf(await stored(page, pitfiend.name)).find((x) => x.name === 'Gathered Oaths')).toBe(false);
  });

  test('12. Cancel and Escape store nothing, and focus returns to the link', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    const before = await panelDpr(page).getAttribute('data-value');
    for (const close of ['cancel', 'escape']) {
      await page.getByTestId('declare-Traits-0').click();
      await page.getByTestId('declare-damage').fill('99');
      if (close === 'cancel') await page.getByTestId('declare-cancel').click(); else await page.keyboard.press('Escape');
      await expect(page.getByTestId('declare-box')).toHaveCount(0);
      await expect(page.getByTestId('declare-Traits-0')).toBeFocused();
      await expect(page.getByTestId('declared-Traits-0')).toHaveCount(0);
      await expect(panelDpr(page)).toHaveAttribute('data-value', before);
    }
    await save(page);
    expect('declared' in traitsOf(await stored(page, pitfiend.name)).find((x) => x.name === 'Gathered Oaths')).toBe(false);
  });

  test('13. a limit in the name shows no How often buttons; without one there are two, and "Once a fight" is stored as once', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    const limited = await target(page, '2024', { name: 'Ember Burst (Recharge 5-6)' });
    await page.getByTestId(`declare-${limited.sec}-${limited.i}`).click();
    await expect(page.getByTestId('declare-gate')).toBeVisible();
    await expect(page.locator('[data-testid^="declare-often-"]')).toHaveCount(0);
    await page.getByTestId('declare-done').click();
    await page.getByTestId('declare-Traits-0').click();
    await expect(page.getByTestId('declare-gate')).toHaveCount(0);
    await expect(page.locator('[data-testid^="declare-often-"]')).toHaveCount(2);
    await page.getByTestId('declare-often-once').check();
    await page.getByTestId('declare-done').click();
    await save(page);
    const traits = traitsOf(await stored(page, pitfiend.name));
    expect(traits.find((x) => x.name === 'Ember Burst (Recharge 5-6)').declared).toEqual({ damage: 7, area: false });
    expect(traits.find((x) => x.name === 'Gathered Oaths').declared.often).toBe('once');
  });

  test('14. the bar\'s Save with the box open: nothing stored and focus kept while the number is cleared; applied and saved once it is good', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await page.getByTestId('declare-Traits-0').click();
    await page.getByTestId('declare-damage').fill('');
    await page.getByTestId('bar-save-edit').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await expect(page.getByTestId('declare-box')).toBeVisible();
    expect(await inBox(page)).toBe(true);
    expect('declared' in traitsOf(await stored(page, pitfiend.name)).find((x) => x.name === 'Gathered Oaths')).toBe(false);
    await page.getByTestId('declare-damage').fill('12');
    await save(page);
    expect(traitsOf(await stored(page, pitfiend.name)).find((x) => x.name === 'Gathered Oaths').declared).toEqual({ damage: 12, area: false, often: 'round' });
  });

  test('15. at 400px wide the box is in view and the page does not scroll sideways', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name, { phone: true });
    await page.getByTestId('declare-Traits-0').click();
    const box = page.getByTestId('declare-box');
    await expect(box).toBeInViewport();
    const r = await box.boundingBox();
    expect(r.x).toBeGreaterThanOrEqual(0);
    expect(r.x + r.width).toBeLessThanOrEqual(400);
    // and nothing in it runs past its edge: the questions stack, the buttons stay inside
    const spill = await box.evaluate((el) => { const edge = el.getBoundingClientRect().right; return [...el.querySelectorAll('label, input, button, p')].filter((x) => x.getBoundingClientRect().right > edge + 0.5).length; });
    expect(spill).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  });
});
