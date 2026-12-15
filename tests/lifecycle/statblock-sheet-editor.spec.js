import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gotoTool } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';

/**
 * THE SHEET EDITOR, END TO END (scripts/smoke-evidence/HANDOFF-sheet-editor-report-2026-12-06.md): edit mode is one
 * column on a 2024 sheet and a 2014 sheet, at a laptop's width and a phone's; and an edit to a top field, a score and
 * a row is what a reload finds stored, with nothing else changed. Layout and storage only.
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const PINNED = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-recorded-sheets.json'), 'utf8'));
const dragon = PINNED.dragon.sheet; // 2024
const iress = PINNED.iress.sheet; // 2014

async function open(page, sheet, { phone = false } = {}) {
  await page.setViewportSize(phone ? { width: 400, height: 860 } : { width: 1440, height: 900 });
  await seedStorage(page, 'monsters', { Editor: [sheet] });
  await gotoTool(page, 'statblock-generator', { premium: true });
  const menu = () => page.getByRole('button', { name: /Menu|Toggle menu/ }).first().evaluate((b) => b.click());
  if (phone) await menu();
  await page.getByRole('button', { name: /Editor/ }).click();
  await page.locator('.statblock-row__button', { hasText: sheet.name }).click();
  if (phone) await page.locator('.overlay').first().evaluate((e) => e.click()).catch(() => {});
  await page.getByTestId('edit-statblock').click();
  await expect(page.getByTestId('sheet-editor')).toBeVisible(); // it loads on demand
}
const stored = (page, name) => page.evaluate((n) => Object.values(JSON.parse(localStorage.getItem('monsters') || '{}')).filter(Array.isArray).flat().find((m) => m.name === n), name);
const clone = (x) => JSON.parse(JSON.stringify(x));

// every line of the form and every section heading: its left edge and its top and bottom, in page order
const lines = (page) => page.evaluate(() => [...document.querySelectorAll('[data-testid="sheet-editor"] [data-edit-line], [data-testid="sheet-editor"] [data-testid^="section-"]')]
  .map((el) => { const b = el.getBoundingClientRect(); return { left: Math.round(b.left), top: b.top, bottom: b.bottom, line: el.hasAttribute('data-edit-line') }; }));

test.describe('Statblock Generator — the sheet editor', () => {
  for (const [ed, sheet] of [['2024', dragon], ['2014', iress]]) {
    for (const phone of [false, true]) {
      test(`${ed}, ${phone ? 'phone' : '1440 wide'}: one column — every line and section heading on one left edge, none beside another; AC, hit points and CR on one line, the speed on its own line under them`, async ({ page }) => {
        await open(page, sheet, { phone });
        const all = await lines(page);
        expect(all.length).toBeGreaterThanOrEqual(10); // header, the AC line, scores, details, and each section with its heading
        expect([...new Set(all.map((x) => x.left))]).toHaveLength(1);
        const rows = all.filter((x) => x.line);
        for (let i = 1; i < rows.length; i += 1) expect(rows[i].top).toBeGreaterThanOrEqual(rows[i - 1].bottom - 1);
        // armor class, hit points and CR: one line at a laptop's width (board 1); the speed has its own line under them
        // (Kenji, 14 December, "as drawn": the board "pick saving throws, skills, senses and speeds")
        const vitals = await page.evaluate(() => [...document.querySelectorAll('[data-testid="sheet-editor"] .sheet-editor__vitals > .par-field')]
          .map((el) => Math.round(el.getBoundingClientRect().top)));
        expect(vitals).toHaveLength(3);
        if (!phone) expect([...new Set(vitals)]).toHaveLength(1);
        const [vitalsBottom, speedTop] = await page.evaluate(() => [
          document.querySelector('[data-testid="sheet-editor"] .sheet-editor__vitals').getBoundingClientRect().bottom,
          document.querySelector('[data-testid="sheet-editor"] [data-testid="pick-speed"]').getBoundingClientRect().top]);
        expect(speedTop).toBeGreaterThan(vitalsBottom);
        if (phone) {
          // on a phone even the pairs stack: every field in the form starts on the same left edge
          const fields = await page.evaluate(() => [...document.querySelectorAll('[data-testid="sheet-editor"] [data-edit-line] > .par-field')]
            .map((el) => Math.round(el.getBoundingClientRect().left)));
          expect([...new Set(fields)]).toHaveLength(1);
        }
        await expect(page.getByTestId('actions-line')).toHaveCount(0); // the readings live in the bar and the panel
      });
    }
  }

  for (const [ed, sheet] of [['2024', dragon], ['2014', iress]]) {
    test(`${ed}: a top field, a score and a row, saved: a reload finds those three edits and nothing else changed`, async ({ page }) => {
      await open(page, sheet);
      const rowText = 'It strikes twice, then steps back.';
      await page.getByTestId('edit-name').fill(`${sheet.name} the Edited`);
      const int = Number(await page.getByTestId('edit-INT').inputValue());
      await page.getByTestId('edit-INT').fill(String(int + 2));
      await page.getByTestId('row-text-Traits-0').fill(rowText); // a trait: an attack row is its sentence, edited in its form
      await page.getByTestId('bar-save-edit').click();
      await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
      await page.reload();

      const m = await stored(page, `${sheet.name} the Edited`);
      expect(m).toBeTruthy();
      const before = clone(sheet);
      const after = clone(m);
      for (const x of [before, after]) { delete x.name; delete x.other_edition; }
      if (ed === '2024') {
        expect(m.stats.INT).toBe(int + 2);
        expect(m.sections.Traits[0].text).toBe(rowText);
        for (const x of [before, after]) { delete x.stats.INT; delete x.saves.INT; x.sections.Traits[0].text = ''; }
      } else {
        expect(m.attributes).toContain(`INT ${int + 2} (`);
        expect(m.abilities[0].description).toBe(rowText);
        for (const x of [before, after]) { delete x.attributes; x.abilities[0].description = ''; }
      }
      expect(after).toEqual(before);
    });
  }

  // THE STYLING PASS (the sheet editor report, section 11)
  for (const [ed, sheet] of [['2024', dragon], ['2014', iress]]) {
    test(`${ed}: every text box, select and number field in the editor has a name a screen reader can read`, async ({ page }) => {
      await open(page, sheet);
      const unnamed = await page.evaluate(() => [...document.querySelectorAll('[data-testid="sheet-editor"] input, [data-testid="sheet-editor"] select, [data-testid="sheet-editor"] textarea')]
        .filter((el) => !el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby') && !(el.labels && el.labels.length))
        .map((el) => el.outerHTML.slice(0, 80)));
      expect(unnamed).toEqual([]);
    });

    test(`${ed}: a hidden line's button shows its field and puts the cursor in it`, async ({ page }) => {
      await open(page, sheet);
      const button = page.locator('[data-testid^="add-line-"]').first();
      const key = (await button.getAttribute('data-testid')).replace('add-line-', '');
      await expect(page.getByTestId(`edit-${key}`)).toHaveCount(0);
      await button.click();
      await expect(page.getByTestId(`edit-${key}`)).toBeFocused();
      await expect(page.getByTestId(`add-line-${key}`)).toHaveCount(0);
    });

    test(`${ed}: at 760 wide nothing on the AC line is cut off`, async ({ page }) => {
      await open(page, sheet);
      await page.getByTestId('sidebar-check-close').click();
      await page.setViewportSize({ width: 1280, height: 900 }); // the library closed, the editor has its full 760
      const width = await page.getByTestId('sheet-editor').evaluate((el) => Math.round(el.getBoundingClientRect().width));
      expect(width).toBe(760);
      const clipped = await page.evaluate(() => [...document.querySelectorAll('[data-testid="sheet-editor"] .sheet-editor__vitals input, [data-testid="sheet-editor"] .sheet-editor__vitals select, [data-testid="sheet-editor"] .sheet-editor__vitals .par-field__hint')]
        .filter((el) => el.scrollWidth > el.clientWidth + 1 || (el.classList.contains('par-field__hint') && el.getBoundingClientRect().height > parseFloat(getComputedStyle(el).lineHeight) * 1.5)) // a field cut off, or a note on two lines
        .map((el) => el.getAttribute('data-testid') || el.className));
      expect(clipped).toEqual([]);
    });
  }
});

// THE NAME WRAPS, AT ONE SIZE (plans/HANDOFF-maker-name-wrap-and-switch-order-2026-12-14.md, Part 1; Kenji, 14 December:
// wrap, never scale). Layout and storage only.
const nameBox = (page) => page.getByTestId('edit-name').evaluate((el) => ({
  height: el.offsetHeight, font: getComputedStyle(el).fontSize, hidden: el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight, value: el.value,
}));

test.describe('Statblock Generator — the sheet\'s name wraps', () => {
  for (const [ed, sheet] of [['2024', dragon], ['2014', iress]]) {
    test(`${ed}: on a 375 px phone a long name grows the box instead of being cut off, at the same size as on a desktop`, async ({ page }) => {
      await open(page, { ...clone(sheet), name: 'Swarm of Venomous Snakes' }, { phone: true });
      await page.setViewportSize({ width: 375, height: 860 });
      await expect.poll(async () => (await nameBox(page)).hidden).toBe(false); // the box refits on the next frame
      const phone = await nameBox(page);
      await page.setViewportSize({ width: 1440, height: 900 });
      await expect.poll(async () => (await nameBox(page)).height).toBeLessThan(phone.height);
      const desktop = await nameBox(page);
      expect(phone.hidden).toBe(false);
      expect(phone.height).toBeGreaterThan(desktop.height);
      expect(phone.font).toBe(desktop.font);
      expect(desktop.hidden).toBe(false);
    });
  }

  test('a short name is one line high on a phone and a desktop, the height it has always had', async ({ page }) => {
    await open(page, { ...clone(dragon), name: 'Ogre' }, { phone: true });
    await page.setViewportSize({ width: 375, height: 860 });
    await expect.poll(async () => (await nameBox(page)).height).toBe(48);
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect.poll(async () => (await nameBox(page)).height).toBe(48);
  });

  test('a name stays one line of text: Enter adds none, and a pasted line break is saved as a space', async ({ page }) => {
    await open(page, { ...clone(dragon), name: 'Ogre' });
    const box = page.getByTestId('edit-name');
    await box.click();
    await page.keyboard.press('End');
    await page.keyboard.press('Enter');
    expect((await nameBox(page)).value).toBe('Ogre');
    await box.selectText();
    await page.keyboard.insertText('Ogre\nBattle Hammer');
    expect((await nameBox(page)).value).toBe('Ogre Battle Hammer');
    await page.getByTestId('bar-save-edit').click();
    await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
    expect((await stored(page, 'Ogre Battle Hammer'))?.name).toBe('Ogre Battle Hammer');
  });
});

// FIX BUTTONS BESIDE A FINDING, IN THE EDITOR (the messy-block order, part 6): a wrong save offers its modifier and its
// modifier plus the proficiency bonus; the one chosen is what Save stores, and the finding goes.
test.describe('Statblock Generator — fixing a finding in the editor', () => {
  test('a wrong save: the proficient fix clears the finding and Save stores it', async ({ page }) => {
    const sheet = { ...clone(dragon), name: 'Fix Test Dragon' };
    const mod = Math.floor((sheet.stats.DEX - 10) / 2);
    sheet.saves = { ...sheet.saves, DEX: mod + 11 };
    await open(page, sheet);
    await expect(page.getByTestId('fix-save-prof-DEX')).toBeVisible();
    await page.getByTestId('fix-save-prof-DEX').click();
    await expect(page.getByTestId('fix-save-prof-DEX')).toHaveCount(0);
    await page.getByTestId('bar-save-edit').click();
    await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
    const m = await stored(page, 'Fix Test Dragon');
    expect(m.saves.DEX).toBe(mod + m.pb);
  });
});

