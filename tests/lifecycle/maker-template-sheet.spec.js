import { test, expect } from '@playwright/test';
import { gotoTool, showMakerTemplates, switchTool } from '../helpers/page-nav.js';

/**
 * A CREATURE TEMPLATE OPENED IN THE MAKER'S EDITOR, END TO END (plans/HANDOFF-maker-creature-templates-order-2026-12-13.md,
 * section 5). The grappler at CR 5 and the caster at CR 5: the blanks panel and the pickers in the rows, "No second
 * type", a rename following into the Multiattack, the signature slot's figures and its save form, what a save and a
 * reload keep, and that the maker offers nothing that calls a model. No request reaches the AI proxy in any of these.
 */
const library = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('monsters') || '{}'));
const templateSheets = async (page) => Object.values(await library(page)).filter(Array.isArray).flat().filter((m) => m.origin?.kind === 'template');
const dprVerdict = (page) => page.getByTestId('strip-dpr').getAttribute('data-verdict');
const save = async (page) => { await page.getByTestId('bar-save-edit').click(); await expect(page.getByTestId('sheet-editor')).toHaveCount(0); };
const actionText = (page, name) => page.locator(`[data-row-name="${name}"] textarea`).inputValue();

let aiCalls;
test.beforeEach(async ({ page }) => {
  aiCalls = [];
  page.on('request', (r) => { if (r.url().includes('/api/ai/')) aiCalls.push(r.url()); });
  await page.setViewportSize({ width: 1440, height: 900 });
});
test.afterEach(() => { expect(aiCalls).toEqual([]); });

async function openTemplate(page, line, cr = '5') {
  await gotoTool(page, 'statblock-maker'); await showMakerTemplates(page);
  if (cr !== '5') await page.getByTestId('template-cr').locator('select').selectOption(cr);
  await page.getByTestId(`template-open-${line}`).click();
  await expect(page.getByTestId('sheet-editor')).toBeVisible();
}

test.describe('Stat block maker — a creature template in the editor', () => {
  test('a template moved from CR 5 to CR 8 in the editor lists as CR 8, before and after a reload (known-bugs order, item 1)', async ({ page }) => {
    await openTemplate(page, 'brute-grappler');
    await page.getByTestId('edit-name').fill('Moved Brute');
    await page.getByTestId('edit-cr').locator('select').selectOption('8');
    await save(page);
    const listed = async () => (await page.locator('.statblock-row__button', { hasText: 'Moved Brute' }).locator('.statblock-row__cr').innerText()).replace(/\D+/g, ' ').trim();
    expect(await listed()).toBe('8');
    await page.reload();
    await expect(page.locator('.statblock-row__button', { hasText: 'Moved Brute' })).toBeVisible();
    expect(await listed()).toBe('8');
    const m = (await templateSheets(page)).find((x) => x.name === 'Moved Brute');
    expect([m.cr_str, m.challenge_rating.split(' ')[0]]).toEqual(['8', '8']);
  });

  test('the grappler: the blanks fill from the panel and the row, "No second type" leaves one damage, damage stays inside its band', async ({ page }) => {
    await openTemplate(page, 'brute-grappler');
    await expect(page.getByTestId('template-origin')).toHaveText(/From a creature template · Brute, grappler · CR 5/);
    await expect(page.getByTestId('template-blanks-count')).toHaveText('3 blanks left to fill');
    expect(await dprVerdict(page)).toBe('in');
    // "Use for every blank": both places of the main damage type
    await page.getByTestId('template-every-damage_type').locator('select').selectOption('Fire');
    await page.getByTestId('template-every-apply-damage_type').click();
    await expect(page.getByTestId('template-blanks-count')).toHaveText('1 blank left to fill');
    expect(await actionText(page, 'Melee Attack')).toMatch(/\(2d6 \+ 3\) Fire damage plus 7 \(2d6\) \[second damage type\] damage/);
    // "No second type" in the attack's own row: one damage, the panel goes
    const attackRow = page.locator('[data-row-name="Melee Attack"]');
    await attackRow.locator('[data-testid^="row-blank-damage_type_2-"] select').selectOption('none');
    expect(await actionText(page, 'Melee Attack')).toMatch(/^\*Melee Attack Roll:\* \+6, reach 5 ft\. 16 \(3d8 \+ 3\) Fire damage\. .*escape DC 14/);
    await expect(page.getByTestId('template-blanks')).toHaveCount(0);
    expect(await dprVerdict(page)).toBe('in');
  });

  test('the sheet arrives named, with a placeholder tag by the name that goes once the GM names it; the typed name is saved', async ({ page }) => {
    await openTemplate(page, 'brute-grappler');
    const [arrived] = await templateSheets(page);
    expect(arrived.name.trim()).not.toBe('');
    await expect(page.getByTestId('edit-name')).toHaveValue(arrived.name);
    await expect(page.getByTestId('placeholder-name')).toBeVisible();
    await page.getByTestId('edit-name').fill('Bog Maw');
    await expect(page.getByTestId('placeholder-name')).toHaveCount(0);
    await save(page);
    const [m] = await templateSheets(page);
    expect(m.name).toBe('Bog Maw');
  });

  test('at phone width the name box keeps the full width, and the placeholder tag sits under it', async ({ page }) => {
    await page.setViewportSize({ width: 400, height: 860 });
    await openTemplate(page, 'brute-grappler');
    // the name box refits when its font arrives: measure once the bold face is in, and all three boxes in one frame
    await page.waitForFunction(() => document.fonts.status === 'loaded' && document.fonts.check('700 28px "Source Serif 4"'), null, { timeout: 15000 });
    await expect.poll(() => page.evaluate(() => {
      const box = (id) => document.querySelector(`[data-testid="${id}"]`).getBoundingClientRect();
      const name = box('edit-name'); const size = box('edit-size'); const tag = box('placeholder-name');
      return Math.abs(name.width - size.width) < 2 && tag.top >= name.bottom;
    })).toBe(true);
    await expect(page.getByTestId('placeholder-name')).toBeVisible();
  });

  test('between phone and desktop widths the placeholder tag never cuts the name off: it is under the box, or the name fits', async ({ page }) => {
    await openTemplate(page, 'brute-regenerator'); // the longest working name
    for (const width of [500, 820, 880]) {
      await page.setViewportSize({ width, height: 900 });
      const state = await page.evaluate(() => {
        const el = document.querySelector('[data-testid="edit-name"]');
        const input = el.matches('input, textarea') ? el : el.querySelector('input, textarea');
        const box = input.getBoundingClientRect();
        const tag = document.querySelector('[data-testid="placeholder-name"]').getBoundingClientRect();
        return { under: tag.top >= box.bottom, fits: input.scrollWidth <= input.clientWidth };
      });
      expect([width, state.under || state.fits]).toEqual([width, true]);
    }
  });

  test('opened before its font has loaded, the name box settles to one line once the font is in', async ({ page }) => {
    // the font files held back two seconds: the box is first sized with the wider fallback font (the audit of 14 December, 2.3)
    await page.route(/\.(woff2?|ttf|otf)(\?.*)?$/, async (route) => { await new Promise((r) => setTimeout(r, 2000)); await route.continue(); });
    await page.setViewportSize({ width: 400, height: 860 });
    await gotoTool(page, 'statblock-maker'); await showMakerTemplates(page);
    await page.getByTestId('template-open-brute-grappler').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await page.waitForFunction(() => document.fonts.status === 'loaded' && document.fonts.check('700 28px "Source Serif 4"'), null, { timeout: 15000 });
    await expect.poll(() => page.getByTestId('edit-name').evaluate((el) => el.offsetHeight)).toBe(48);
  });

  test('a rename follows into the Multiattack, and the placeholder tag goes', async ({ page }) => {
    await openTemplate(page, 'brute-grappler');
    const row = page.locator('[data-row-name="Melee Attack"]');
    await expect(row.locator('[data-testid^="placeholder-"]')).toBeVisible();
    await row.locator('[data-testid^="row-name-"]').fill('Crushing Jaws');
    await expect(page.locator('[data-row-name="Crushing Jaws"] [data-testid^="placeholder-"]')).toHaveCount(0);
    await page.getByTestId('edit-name').fill('Bog Maw');
    await save(page);
    const [m] = await templateSheets(page);
    expect(m.sections.Actions.find((r) => r.name === 'Multiattack').text).toMatch(/Crushing Jaws/);
  });

  test('the signature slot: its figures are the check\'s; Add save opens on a Recharge; Done adds the row and the slot is gone, for good', async ({ page }) => {
    await openTemplate(page, 'brute-grappler');
    const slot = page.getByTestId('signature-slot');
    await expect(slot).toBeVisible();
    // the three figures, as the page's own check gives them on this sheet (scripts/measure-maker-templates.mjs: 13, 74, 37;
    // 14, 77, 38 before typical was rebuilt by the homebrew order, 27 December)
    await expect(page.getByTestId('fits-every-round')).toHaveText('13');
    await expect(page.getByTestId('fits-recharge')).toHaveText('74');
    await expect(page.getByTestId('fits-area')).toHaveText('37');
    await page.getByTestId('signature-save').click();
    await expect(page.getByTestId('save-often')).toHaveValue('Recharge 5-6');
    await page.getByTestId('save-name').fill('Bog Breath');
    await page.getByTestId('save-dmg-type-0').selectOption('Acid');
    await page.getByTestId('save-save').click();
    await expect(page.getByTestId('signature-slot')).toHaveCount(0);
    expect(await dprVerdict(page)).not.toBe('above');
    await page.getByTestId('edit-name').fill('Bog Maw');
    await save(page);
    await page.reload();
    await page.locator('.statblock-row__button', { hasText: 'Bog Maw' }).click();
    await page.getByTestId('edit-statblock').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await expect(page.getByTestId('signature-slot')).toHaveCount(0);
    const [m] = await templateSheets(page);
    expect(m.origin.slot).toBe('closed');
    expect(m.sections.Actions.some((r) => /^Bog Breath/.test(r.name))).toBe(true);
  });

  test('the note, once dismissed and saved, stays dismissed; the slot is never written into the sheet', async ({ page }) => {
    await openTemplate(page, 'brute-grappler');
    await page.getByTestId('template-note-close').click();
    await expect(page.getByTestId('template-note')).toHaveCount(0);
    await page.getByTestId('edit-name').fill('Bog Maw');
    await save(page);
    const [m] = await templateSheets(page);
    expect(m.origin.note).toBe('closed');
    expect(m.origin.slot).toBe('open');
    expect(JSON.stringify(m.sections)).not.toMatch(/Signature/);
    await page.getByTestId('edit-statblock').click();
    await expect(page.getByTestId('template-note')).toHaveCount(0);
    await expect(page.getByTestId('signature-slot')).toBeVisible();
  });

  test('the maker offers nothing that calls a model: no Re-roll, no Re-roll all or Generate, no Regenerate', async ({ page }) => {
    await openTemplate(page, 'dragon', '17');
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await expect(page.locator('[data-testid^="reroll-"]')).toHaveCount(0);
    await page.getByTestId('edit-name').fill('Ashen Wyrm');
    await save(page);
    await expect(page.getByText('Regenerate')).toHaveCount(0);
    await expect(page.getByTestId('edition-switch')).toHaveCount(0);
  });

  test('the caster: "Choose spells" opens the spell form, and Done writes the row the form writes, where it stood', async ({ page }) => {
    await openTemplate(page, 'caster');
    const row = page.locator('[data-row-name="Spellcasting"]');
    await row.locator('[data-testid^="choose-spells-"]').click();
    await expect(page.getByTestId('spell-form')).toBeVisible();
    await page.getByTestId('spell-how-0').check();
    await page.getByTestId('spell-add').fill('Mage Hand');
    await page.getByTestId('spell-add').press('Enter');
    await page.getByTestId('spell-save').click();
    const names = await page.locator('[data-row-name]').evaluateAll((els) => els.map((e) => e.getAttribute('data-row-name')));
    expect(names.filter((n) => n === 'Spellcasting')).toHaveLength(1);
    const text = await actionText(page, 'Spellcasting');
    expect(text).toMatch(/to hit with spell attacks/);
    expect(text).toMatch(/\*Mage Hand\*/);
    expect(text).not.toMatch(/\[at-will spells\]/);
  });

  test('the generator still offers Re-roll on a generated sheet', async ({ page }) => {
    await gotoTool(page, 'statblock-maker'); await showMakerTemplates(page);
    await page.getByTestId('template-open-brute-grappler').click();
    await page.getByTestId('edit-name').fill('Bog Maw');
    await save(page);
    // the same sheet, opened on the generator page (the shared library): the generator's editor offers Re-roll
    await switchTool(page, 'statblock-generator', { premium: true });
    await page.locator('.statblock-row__button', { hasText: 'Bog Maw' }).click();
    await page.getByTestId('edit-statblock').click();
    await expect(page.locator('[data-testid^="reroll-Actions-"]').first()).toBeVisible();
  });
});
