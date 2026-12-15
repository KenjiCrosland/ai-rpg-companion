import { test, expect } from '@playwright/test';
import { gotoTool } from '../helpers/page-nav.js';

/**
 * PICK IT, DON'T TYPE IT, END TO END (Kenji, 14 December, "as drawn"): on a blank sheet, the speed, skills and senses
 * lines are built by picking and stepping, and the saving throws by the buttons under the scores; what a save and a
 * reload keep. Read from the stored sheet and the controls' state, never from our wording. No request reaches the AI.
 */
const library = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('monsters') || '{}'));
const onlySheet = async (page) => Object.values(await library(page)).filter(Array.isArray).flat()[0];

let aiCalls;
test.beforeEach(async ({ page }) => {
  aiCalls = [];
  page.on('request', (r) => { if (r.url().includes('/api/ai/')) aiCalls.push(r.url()); });
});
test.afterEach(() => { expect(aiCalls).toEqual([]); });

async function startBlank(page, edition, width = 1440) {
  await page.setViewportSize({ width, height: 900 });
  await gotoTool(page, 'statblock-maker');
  await page.getByTestId('maker-start-blank').click();
  const on = (await page.getByTestId('blank-rules').getAttribute('aria-checked')) === 'true';
  if ((edition === '2024') !== on) await page.getByTestId('blank-rules').click();
  await page.getByTestId('blank-open').click();
  await expect(page.getByTestId('sheet-editor')).toBeVisible();
}
async function pick(page, kind, typed) {
  await page.getByTestId(`pick-${kind}-add`).click();
  await page.keyboard.type(typed);
  await page.keyboard.press('Enter');
}
async function saveAndReload(page) {
  await page.getByTestId('bar-save-edit').click();
  await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
  await page.reload();
}

test.describe('Stat block maker — pick skills, saves, senses and speeds', () => {
  test('2024: built by picking and stepping, saved, reloaded', async ({ page }) => {
    await startBlank(page, '2024'); // all scores 10, CR 0, PB +2
    // speed: Fly picked, stepped down once, hover on
    await pick(page, 'speed', 'fl');
    await page.getByTestId('pick-speed-less-1').click();
    await page.getByTestId('speed-hover-1').click();
    // skills: Stealth, then Perception with ↓ past Performance and Persuasion
    await pick(page, 'skills', 'ste');
    await page.getByTestId('pick-skills-add').click();
    await page.keyboard.type('per');
    await expect(page.getByTestId('pick-skills').getByRole('option')).toHaveCount(3);
    await page.keyboard.press('Enter'); // the first: Perception
    await page.getByTestId('skill-expertise-1').click(); // Stealth, twice PB
    // senses: darkvision at 120 in one go, then a step up
    await pick(page, 'senses', 'da 120');
    await page.getByTestId('pick-senses-more-0').click();
    // saves: DEX pressed, then WIS pressed and let go
    await page.getByTestId('save-prof-DEX').click();
    await page.getByTestId('save-prof-WIS').click();
    await page.getByTestId('save-prof-WIS').click();
    await expect(page.getByTestId('save-prof-DEX')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByTestId('save-prof-WIS')).toHaveAttribute('aria-pressed', 'false');
    await saveAndReload(page);
    const m = await onlySheet(page);
    expect([m.speed, m.skills, m.senses, m.saves.DEX, m.saves.WIS]).toEqual(
      ['30 ft., Fly 70 ft. (hover)', 'Perception +2, Stealth +4', 'darkvision 150 ft.; Passive Perception 12', 2, 0]);
  });

  test('2024: a typed-over skill is kept and marked; removing chips takes them off the line', async ({ page }) => {
    await startBlank(page, '2024');
    await pick(page, 'skills', 'ath');
    await pick(page, 'skills', 'ste');
    await page.getByTestId('pick-skills-value-0').fill('+9');
    await page.getByTestId('pick-skills-value-0').press('Enter');
    await expect(page.getByTestId('pick-skills-chip-0')).toHaveAttribute('data-level', 'off');
    await expect(page.getByTestId('pick-skills-off')).toBeVisible();
    await page.getByTestId('pick-skills-remove-1').click();
    await pick(page, 'speed', 'sw');
    await page.getByTestId('pick-speed-remove-1').click();
    await saveAndReload(page);
    const m = await onlySheet(page);
    expect([m.skills, m.speed]).toEqual(['Athletics +9', '30 ft.']);
  });

  test('2014: the save buttons write the Saving Throws line; skills and senses in 2014\'s words', async ({ page }) => {
    await startBlank(page, '2014');
    await page.getByTestId('save-prof-CON').click();
    await page.getByTestId('save-prof-DEX').click();
    await pick(page, 'skills', 'arc');
    await pick(page, 'senses', 'bl');
    await pick(page, 'speed', 'cl');
    await saveAndReload(page);
    const m = await onlySheet(page);
    expect([m.saving_throws, m.skills, m.senses, m.speed]).toEqual(['DEX +2, CON +2', 'Arcana +2', 'blindsight 60 ft., passive Perception 10', '30 ft., climb 30 ft.']);
  });

  test('at 400 wide: nothing scrolls sideways, no chip runs past its box, every button on a chip or a save is at least 36 px tall', async ({ page }) => {
    await startBlank(page, '2024', 400);
    await pick(page, 'speed', 'fly');
    await pick(page, 'skills', 'ste');
    await pick(page, 'senses', 'da 120');
    const measure = await page.evaluate(() => ({
      sideways: document.documentElement.scrollWidth > window.innerWidth,
      past: [...document.querySelectorAll('[data-testid^="pick-"][data-testid*="-chip-"]')].filter((c) => c.getBoundingClientRect().right > c.parentElement.getBoundingClientRect().right + 1).length,
      small: [...document.querySelectorAll('[data-testid^="pick-"] button, [data-testid^="skill-expertise"], [data-testid^="speed-hover"], [data-testid^="save-prof-"]')]
        .filter((b) => b.offsetParent && b.getBoundingClientRect().height < 36).map((b) => b.dataset.testid),
    }));
    expect(measure).toEqual({ sideways: false, past: 0, small: [] });
  });
});
