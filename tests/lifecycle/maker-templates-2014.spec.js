import { test, expect } from '@playwright/test';
import { gotoTool, showMakerTemplates } from '../helpers/page-nav.js';

/**
 * A CREATURE TEMPLATE IN 2014 RULES, END TO END (the 2014 templates order, 15 December 2026). The catalog's rules switch
 * on 2014, a card opened: a 2014 sheet in the editor, its blanks filled in 2014 prose, saved and reloaded. The cards show
 * the 2014 sheet's own numbers. No request reaches the AI proxy.
 */
const library = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('monsters') || '{}'));
const templateSheets = async (page) => Object.values(await library(page)).filter(Array.isArray).flat().filter((m) => m.origin?.kind === 'template');
const save = async (page) => { await page.getByTestId('bar-save-edit').click(); await expect(page.getByTestId('sheet-editor')).toHaveCount(0); };

let aiCalls;
test.beforeEach(async ({ page }) => {
  aiCalls = [];
  page.on('request', (r) => { if (r.url().includes('/api/ai/')) aiCalls.push(r.url()); });
  await page.setViewportSize({ width: 1440, height: 900 });
});
test.afterEach(() => { expect(aiCalls).toEqual([]); });

test.describe('Stat block maker — a creature template in 2014 rules', () => {
  test('the rules switch on 2014: a card shows the 2014 numbers; opened, filled, saved and reloaded it is a 2014 sheet in 2014 prose', async ({ page }) => {
    await gotoTool(page, 'statblock-maker'); await showMakerTemplates(page);
    const nums = page.getByTestId('template-nums-brute-grappler');
    const at2024 = await nums.innerText();
    await page.getByTestId('template-rules').click();
    await expect(page.getByTestId('template-rules')).toHaveAttribute('aria-checked', 'false');
    await expect(nums).not.toHaveText(at2024); // the 2014 sheet's own AC and hit points
    await page.getByTestId('template-open-brute-grappler').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    // every blank of the main damage type, from the panel
    await page.getByTestId('template-every-damage_type').locator('select').selectOption('Fire');
    await page.getByTestId('template-every-apply-damage_type').click();
    await page.getByTestId('edit-name').fill('Bog Strangler');
    await save(page);
    await page.reload();
    await expect(page.locator('.statblock-row__button', { hasText: 'Bog Strangler' })).toBeVisible();
    const m = (await templateSheets(page)).find((x) => x.name === 'Bog Strangler');
    expect([m.format, !!m.sections, m.origin.edition]).toEqual(['2014', false, '2014']);
    const text = [...m.abilities, ...m.actions].map((r) => r.description).join('\n');
    expect(text).toMatch(/Melee Weapon Attack: \+\d+ to hit/);
    expect(text).toMatch(/fire damage/);
    expect(text).not.toMatch(/Fire damage|Attack Roll:|has the \w+ condition/);
    expect(text).not.toContain('[damage type]');
  });
});
