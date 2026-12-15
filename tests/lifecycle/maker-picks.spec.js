import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gotoTool } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';

const SRD = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '../../src/data/srd52-monsters.json'), 'utf8'));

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
    await expect(page.getByTestId('save-prof-DEX').getByRole('checkbox')).toBeChecked();
    await expect(page.getByTestId('save-prof-WIS').getByRole('checkbox')).not.toBeChecked();
    await saveAndReload(page);
    const m = await onlySheet(page);
    expect([m.speed, m.skills, m.senses, m.saves.DEX, m.saves.WIS]).toEqual(
      ['30 ft., Fly 70 ft. (hover)', 'Perception +2, Stealth +4', 'darkvision 150 ft.; Passive Perception 12', 2, 0]);
  });

  test('2024: a typed-over skill is kept and marked by its dashed box, with no note under the line; removing chips takes them off the line', async ({ page }) => {
    await startBlank(page, '2024');
    await pick(page, 'skills', 'ath');
    await pick(page, 'skills', 'ste');
    await page.getByTestId('pick-skills-value-0').fill('+9');
    await page.getByTestId('pick-skills-value-0').press('Enter');
    await expect(page.getByTestId('pick-skills-chip-0')).toHaveAttribute('data-level', 'off');
    await expect(page.getByTestId('pick-skills-off')).toHaveCount(0); // the dashed box is the only mark (Kenji, 14 December)
    // why, on focus (a tap on a phone): a tooltip on the off-rule number, none on a rules number
    await page.getByTestId('pick-skills-value-0').focus();
    await expect(page.getByTestId('pick-skills-chip-0').getByRole('tooltip')).toBeVisible();
    await expect(page.getByTestId('pick-skills-value-0')).toHaveAttribute('aria-description', /\+2/);
    await page.getByTestId('pick-skills-value-1').focus();
    await expect(page.getByTestId('pick-skills-chip-1').getByRole('tooltip')).toHaveCount(0);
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

  test('text no list has is added as written, with Enter or by leaving the box; print\'s Werewolf speed can be built (fix order, item 1)', async ({ page }) => {
    await startBlank(page, '2024');
    // Enter adds it at once, while the box still has focus (no leaving involved)
    for (const [kind, text] of [['skills', "Thieves' Tools +5"], ['senses', "Devil's Sight 120 ft."], ['speed', '40 ft. (wolf form only)']]) {
      await pick(page, kind, text);
      await expect(page.getByTestId(`pick-${kind}-add`)).toBeFocused();
      await expect(page.getByTestId(`pick-${kind}-add`)).toHaveValue('');
    }
    await page.getByTestId('pick-skills-add').click();
    await page.keyboard.type('Arcana +4');
    await page.keyboard.press('Tab'); // the box left with text in it
    await expect(page.getByTestId('pick-skills-add')).toHaveValue('');
    await saveAndReload(page);
    const m = await onlySheet(page);
    expect([m.skills, m.senses, m.speed]).toEqual(["Thieves' Tools +5, Arcana +4", "Devil's Sight 120 ft.; Passive Perception 10", '30 ft., 40 ft. (wolf form only)']);
  });

  test('a number box shows what the sheet holds after "abc" or an emptied box (fix order, item 2)', async ({ page }) => {
    await startBlank(page, '2024');
    await pick(page, 'senses', 'da');
    await pick(page, 'skills', 'ste');
    for (const [id, junk] of [['pick-senses-value-0', 'abc'], ['pick-senses-value-0', ''], ['pick-skills-value-0', ''], ['pick-speed-value-0', 'abc']]) {
      const box = page.getByTestId(id);
      const was = await box.inputValue();
      await box.fill(junk);
      await box.press('Enter');
      await expect(box).toHaveValue(was);
    }
  });

  test('a save checkbox is named with its ability, then "save"; expertise with its skill', async ({ page }) => {
    await startBlank(page, '2024');
    await page.getByTestId('save-prof-DEX').click();
    await expect(page.getByRole('checkbox', { name: 'DEX save +2', exact: true })).toBeChecked();
    await expect(page.getByRole('checkbox', { name: 'STR save +0', exact: true })).not.toBeChecked();
    await pick(page, 'skills', 'ste');
    await page.getByRole('checkbox', { name: 'expertise in Stealth', exact: true }).check();
    await expect(page.getByTestId('pick-skills-chip-0')).toHaveAttribute('data-level', '2');
  });

  for (const width of [1440, 400]) {
    test(`a long kept text is shown whole, at ${width} wide (print's Swarm of Insects; the gate order, 1.1)`, async ({ page }) => {
      const swarm = SRD.find((m) => m.name === 'Swarm of Insects');
      await page.setViewportSize({ width, height: 900 });
      await seedStorage(page, 'monsters', { Uncategorized: [swarm] });
      await gotoTool(page, 'statblock-maker');
      if (width < 600) await page.getByRole('button', { name: /Menu|Toggle menu/ }).first().evaluate((b) => b.click());
      await page.locator('.statblock-row__button', { hasText: swarm.name }).click();
      if (width < 600) await page.locator('.overlay').first().evaluate((e) => e.click()).catch(() => {});
      await page.getByTestId('edit-statblock').click();
      await expect(page.getByTestId('sheet-editor')).toBeVisible();
      const kept = page.getByTestId('pick-speed').locator('.pick-line__text');
      await expect(kept).toHaveValue(/Climb or Fly/);
      const fit = await kept.evaluate((e) => ({ cut: e.scrollWidth > e.clientWidth + 1, sideways: document.documentElement.scrollWidth > window.innerWidth, tall: e.getBoundingClientRect().height }));
      expect([fit.cut, fit.sideways]).toEqual([false, false]);
      if (width < 600) expect(fit.tall).toBeGreaterThanOrEqual(36);
    });
  }

  test('at 400 wide: nothing scrolls sideways, no chip runs past its box, every button or checkbox on a chip or a save is at least 36 px tall', async ({ page }) => {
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
