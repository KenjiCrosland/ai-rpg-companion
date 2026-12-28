import { test, expect } from '@playwright/test';
import { gotoTool, showMakerTemplates } from '../helpers/page-nav.js';

/**
 * THE MAKER'S CREATURE TEMPLATE START, END TO END (plans/HANDOFF-maker-creature-templates-order-2026-12-13.md, section
 * 4). Pick a template at a CR, open it, and it is a saved sheet in the shared library with the numbers its card showed,
 * open in the editor. No request reaches the AI proxy in any of these, and the daily generation count does not move.
 */
const library = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('monsters') || '{}'));
const sheets = (lib) => Object.values(lib).filter(Array.isArray).flat();
const quotaOf = (lib) => Object.fromEntries(Object.entries(lib).filter(([, v]) => !Array.isArray(v)));
const numsOf = async (page, id) => {
  const t = await page.getByTestId(`template-nums-${id}`).innerText();
  const m = /AC (\d+)[\s\S]*?(\d+) hit points[\s\S]*?(\d+) damage a round/.exec(t);
  return { ac: Number(m[1]), hp: Number(m[2]), dpr: Number(m[3]) };
};

let aiCalls;
test.beforeEach(async ({ page }) => {
  aiCalls = [];
  page.on('request', (r) => { if (r.url().includes('/api/ai/')) aiCalls.push(r.url()); });
  await page.setViewportSize({ width: 1440, height: 900 });
  await gotoTool(page, 'statblock-maker'); await showMakerTemplates(page);
  await expect(page.getByTestId('template-catalog')).toBeVisible();
});
test.afterEach(() => { expect(aiCalls).toEqual([]); });

test.describe('Stat block maker — start from a creature template', () => {
  test('the catalog shows 24 templates; a family chip, a job chip and a search narrow it', async ({ page }) => {
    await expect(page.locator('[data-testid^="template-card-"]')).toHaveCount(24);
    await page.getByTestId('template-chip-brute').click();
    await expect(page.locator('[data-testid^="template-card-"]')).toHaveCount(5);
    await page.getByTestId('template-chip-controller').click();
    await expect(page.locator('[data-testid^="template-card-"]')).toHaveCount(5);
    await expect(page.getByTestId('template-card-brute-grappler')).toBeVisible();
    await page.getByTestId('template-chip-all').click();
    await page.getByTestId('template-search').fill('grapples');
    await expect(page.getByTestId('template-card-brute-grappler')).toBeVisible();
    await expect(page.getByTestId('template-card-caster')).toHaveCount(0);
  });

  test('changing the CR rebuilds the cards; opening one saves the sheet the card showed and opens it in the editor', async ({ page }) => {
    const at5 = await numsOf(page, 'brute-grappler');
    expect(at5).toEqual({ ac: 14, hp: 97, dpr: 34 });
    await page.getByTestId('template-cr').locator('select').selectOption('10');
    await expect.poll(() => numsOf(page, 'brute-grappler')).not.toEqual(at5);
    const at10 = await numsOf(page, 'brute-grappler');
    const before = quotaOf(await library(page));
    await page.getByTestId('template-open-brute-grappler').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await expect(page.getByTestId('sidebar-check')).toBeVisible();
    const lib = await library(page);
    const saved = sheets(lib).filter((m) => m.origin?.kind === 'template');
    expect(saved).toHaveLength(1);
    expect([saved[0].ac, saved[0].hp, saved[0].cr]).toEqual([at10.ac, at10.hp, 10]);
    expect(saved[0].origin).toMatchObject({ line: 'brute-grappler', scaled_cr: 10 });
    expect(quotaOf(lib)).toEqual(before);
  });

  test('the opened sheet is still there after a reload', async ({ page }) => {
    await page.getByTestId('template-open-brute-grappler').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await page.reload();
    const saved = sheets(await library(page)).filter((m) => m.origin?.kind === 'template');
    expect(saved).toHaveLength(1);
    expect([saved[0].ac, saved[0].hp]).toEqual([14, 97]);
    expect(saved[0].name.trim()).not.toBe('');
    await expect(page.locator('.statblock-row__name')).toHaveText([saved[0].name]);
  });

  test('the same template opened twice in one folder saves two sheets with two different names', async ({ page }) => {
    await page.getByTestId('template-open-brute-grappler').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await page.getByRole('button', { name: 'Back to library' }).click();
    await page.locator('.sidebar-footer').getByRole('button', { name: '+ New statblock' }).click();
    await expect(page.getByTestId('template-catalog')).toBeVisible();
    await page.getByTestId('template-open-brute-grappler').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    const lib = await library(page);
    const saved = sheets(lib).filter((m) => m.origin?.line === 'brute-grappler');
    expect(saved).toHaveLength(2);
    expect(saved.every((m) => m.name.trim() !== '')).toBe(true);
    expect(new Set(saved.map((m) => m.name)).size).toBe(2);
  });
});
