import { test, expect } from '@playwright/test';
import { gotoTool } from '../helpers/page-nav.js';

/**
 * PICK A PUBLISHED MONSTER, END TO END (plans/HANDOFF-maker-published-monster-order-2026-12-15.md): the fourth start, a
 * name typed with a typo, a type chip, a CR; a copy opened, renamed, one damage type changed, saved and reloaded; the same
 * in 2014; a second copy takes the next free name; at 400 wide nothing scrolls sideways. No request reaches the AI proxy.
 */
const library = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('monsters') || '{}'));
const sheets = async (page) => Object.values(await library(page)).filter(Array.isArray).flat();
const save = async (page) => { await page.getByTestId('bar-save-edit').click(); await expect(page.getByTestId('sheet-editor')).toHaveCount(0); };
const rowBox = (page, name) => page.locator(`[data-row-name="${name}"] textarea`);

let aiCalls;
test.beforeEach(async ({ page }) => {
  aiCalls = [];
  page.on('request', (r) => { if (r.url().includes('/api/ai/')) aiCalls.push(r.url()); });
  await page.setViewportSize({ width: 1440, height: 900 });
});
test.afterEach(() => { expect(aiCalls).toEqual([]); });

async function openPicker(page) {
  await gotoTool(page, 'statblock-maker');
  await page.getByTestId('maker-start-srd').click();
  await expect(page.getByTestId('srd-picker')).toBeVisible();
}

test.describe('Stat block maker — a published monster', () => {
  test('2024: found by a typo, a chip and a CR; opened, renamed, a damage type changed, saved, reloaded', async ({ page }) => {
    await openPicker(page);
    await page.getByTestId('srd-search').fill('owlbaer');
    await expect(page.getByTestId('srd-row-owlbear')).toBeVisible();
    await page.getByTestId('srd-search').fill('');
    await page.getByTestId('srd-type-Monstrosity').click();
    await page.getByTestId('srd-cr').locator('select').selectOption('3');
    await expect(page.getByTestId('srd-row-owlbear')).toBeVisible();
    await expect(page.locator('[data-testid^="srd-row-"]').filter({ hasText: 'Dragon' })).toHaveCount(0);
    await page.getByTestId('srd-open-owlbear').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await page.getByTestId('edit-name').fill('Moss Owlbear');
    const rend = rowBox(page, 'Rend');
    await rend.fill((await rend.inputValue()).replace('Slashing', 'Poison'));
    await save(page);
    await page.reload();
    await expect(page.locator('.statblock-row__button', { hasText: 'Moss Owlbear' })).toBeVisible();
    const m = (await sheets(page)).find((x) => x.name === 'Moss Owlbear');
    expect(m.origin).toEqual({ kind: 'srd', edition: '2024', name: 'Owlbear' });
    expect(m.sections.Actions.find((r) => r.name === 'Rend').text).toMatch(/Poison damage/);
  });

  test('2014: the rules switch, a copy opened and saved as a 2014 sheet; a second copy takes the next free name', async ({ page }) => {
    await openPicker(page);
    await page.getByTestId('srd-rules').click();
    await expect(page.getByTestId('srd-rules')).toHaveAttribute('aria-checked', 'false');
    await page.getByTestId('srd-search').fill('knight');
    await page.getByTestId('srd-open-knight').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await save(page);
    await page.getByRole('button', { name: /New statblock/ }).first().click();
    await page.getByTestId('maker-start-srd').click();
    await page.getByTestId('srd-rules').click();
    await page.getByTestId('srd-search').fill('knight');
    await page.getByTestId('srd-open-knight').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await save(page);
    await page.reload();
    const knights = (await sheets(page)).filter((x) => x.origin?.kind === 'srd');
    expect(knights.map((x) => x.name).sort()).toEqual(['Knight', 'Knight 2']);
    for (const k of knights) expect([k.format, !!k.sections, k.origin.edition, 'generation' in k]).toEqual(['2014', false, '2014', false]);
    expect(knights[0].abilities.map((r) => r.name)).toContain('Parry (Reaction)');
  });

  test('at 400 wide: the picker and an opened copy do not scroll sideways', async ({ page }) => {
    await page.setViewportSize({ width: 400, height: 860 });
    await openPicker(page);
    await page.getByTestId('srd-type-Dragon').click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
    await page.getByTestId('srd-type-all').click();
    await page.getByTestId('srd-search').fill('owlbear');
    await page.getByTestId('srd-open-owlbear').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
  });
});
