import { test, expect } from '@playwright/test';
import { gotoTool } from '../helpers/page-nav.js';

/**
 * THE MAKER'S BLANK SHEET START, END TO END (plans/HANDOFF-maker-blank-sheet-order-2026-12-14.md): a blank sheet in the
 * rules picked, saved, selected and open in the editor; a second in one folder takes another name; an attack added
 * through the form and a name are what a reload finds. No request reaches the AI proxy, and the daily count does not move.
 */
const library = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('monsters') || '{}'));
const sheets = (lib) => Object.values(lib).filter(Array.isArray).flat();
const quotaOf = (lib) => Object.fromEntries(Object.entries(lib).filter(([, v]) => !Array.isArray(v)));

let aiCalls;
test.beforeEach(async ({ page }) => {
  aiCalls = [];
  page.on('request', (r) => { if (r.url().includes('/api/ai/')) aiCalls.push(r.url()); });
  await page.setViewportSize({ width: 1440, height: 900 });
  await gotoTool(page, 'statblock-maker');
  await page.getByTestId('maker-start-blank').click();
  await expect(page.getByTestId('blank-start')).toBeVisible();
});
test.afterEach(() => { expect(aiCalls).toEqual([]); });

async function startBlank(page, edition) {
  const on = (await page.getByTestId('blank-rules').getAttribute('aria-checked')) === 'true';
  if ((edition === '2024') !== on) await page.getByTestId('blank-rules').click();
  await page.getByTestId('blank-open').click();
  await expect(page.getByTestId('sheet-editor')).toBeVisible();
}

test.describe('Stat block maker — start from a blank sheet', () => {
  test('2024: saved, selected and open in the editor; no abilities, CR 0, nothing flagged; none of the template pieces', async ({ page }) => {
    const before = quotaOf(await library(page));
    await startBlank(page, '2024');
    const [m] = sheets(await library(page));
    expect([m.format, m.cr, Object.values(m.sections ?? {}).flat().length, m.origin]).toEqual(['2024', 0, 0, { kind: 'blank' }]);
    await expect(page.getByTestId('sheet-bar')).toContainText('not flagged');
    for (const id of ['template-blanks', 'signature-slot', 'placeholder-name']) await expect(page.getByTestId(id)).toHaveCount(0);
    await expect(page.getByRole('button', { name: /Re-roll/ })).toHaveCount(0);
    expect(quotaOf(await library(page))).toEqual(before);
  });

  test('2024: the library row lists CR 0 at once, before any reload (known-bugs order, item 1)', async ({ page }) => {
    await startBlank(page, '2024');
    await page.getByRole('button', { name: 'Back to library' }).click();
    const cr = page.locator('.statblock-row__button', { hasText: 'Unnamed Monster' }).locator('.statblock-row__cr');
    await expect(cr).toHaveText(/\d/);
    expect((await cr.innerText()).replace(/\D+/g, ' ').trim()).toBe('0');
  });

  test('2014: stored in the 2014 shape', async ({ page }) => {
    await startBlank(page, '2014');
    const [m] = sheets(await library(page));
    expect([m.format, Array.isArray(m.actions), m.sections]).toEqual(['2014', true, undefined]);
  });

  test('two blank starts in one folder save two sheets with two names', async ({ page }) => {
    await startBlank(page, '2024');
    await page.getByRole('button', { name: 'Back to library' }).click();
    await page.locator('.sidebar-footer').getByRole('button', { name: '+ New statblock' }).click();
    await page.getByTestId('maker-start-blank').click();
    await startBlank(page, '2024');
    const names = sheets(await library(page)).map((m) => m.name);
    expect(names).toHaveLength(2);
    expect(new Set(names).size).toBe(2);
  });

  test('an attack added through the form and a name, saved: a reload finds both', async ({ page }) => {
    await startBlank(page, '2024');
    await page.getByTestId('edit-name').fill('Mire Stalker');
    await page.getByTestId('add-attack-Actions').click();
    await page.getByTestId('attack-name').fill('Claw');
    await page.getByTestId('attack-dmg-n-0').fill('2');
    await page.getByTestId('attack-dmg-type-0').selectOption('Slashing');
    await page.getByTestId('attack-save').click();
    await page.getByTestId('bar-save-edit').click();
    await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
    await page.reload();
    const m = sheets(await library(page)).find((x) => x.name === 'Mire Stalker');
    expect(m.sections.Actions.map((e) => e.name)).toContain('Claw');
  });
});
