import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gotoTool } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';

/**
 * THE SPELL BLOCK FORM, END TO END (scripts/smoke-evidence/HANDOFF-spell-block-report-2026-12-07.md, the order's section
 * 8, tests 9 to 15; laid out as board 10, option A, by scripts/smoke-evidence/HANDOFF-spell-block-layout-report-2026-12-08.md, the order's section 5, tests 3 to 6).
 * "+ Add spell block" opens a form in place for a NEW block; after Done the row is edited directly.
 * On the Pit Fiend (2024) and Captain Iress Vane (2014). Storage, focus, numbers and what can be pressed; the one
 * sentence compared is the panel's own head against what it stored.
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const PINNED = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-recorded-sheets.json'), 'utf8'));
const pitfiend = PINNED.pitfiend.sheet;
const iress = PINNED.iress.sheet;
// test 9's 2024 sheet: the Young Black Dragon (61). The Pit Fiend's typed Multiattack reads 113 since stage 6 Part B (11
// December), above any 1/Day spell the form offers, so a spell added there no longer moves the panel's damage line
const dragon = PINNED.dragon.sheet;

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

/** choose how often, type a spell, Enter */
async function add(page, how, name) {
  await page.getByTestId(`spell-how-${how}`).check();
  await page.getByTestId('spell-add').fill(name);
  await page.getByTestId('spell-add').press('Enter');
}

test.describe('Statblock Generator — the spell block form', () => {
  for (const [ed, sheet] of [['2024', dragon], ['2014', iress]]) {
    test(`9. ${ed}: two letters, arrow down, Enter; a 1/Day spell; Done, save, reload: the row has its fields and the sentence the panel showed`, async ({ page }) => {
      await open(page, [sheet], sheet.name);
      await page.getByTestId('add-spell-Actions').click();
      await expect(page.getByTestId('spell-panel')).toBeVisible();
      await expect(page.locator('[role="dialog"]')).toHaveCount(0); // in place, not a dialog
      await expect(page.getByTestId('spell-empty')).toBeVisible();
      await page.getByTestId('spell-add').fill('ic');
      await page.getByTestId('spell-add').press('ArrowDown');
      await page.getByTestId('spell-add').press('Enter');
      await expect(page.getByTestId('spell-chip-0-0')).toBeVisible();
      const balance = page.getByTestId('spell-balance');
      const before = await balance.getAttribute('data-before');
      await add(page, 1, 'Cone of Cold');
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

  test('L3. one step to 1/Day: choose 1/Day, type a spell, Enter: the stored block has one group with uses 1', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await page.getByTestId('add-spell-Actions').click();
    await add(page, 1, 'Fireball');
    await page.getByTestId('spell-save').click();
    await page.getByTestId('bar-save-edit').click();
    await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
    const r = actionsOf(await stored(page, pitfiend.name)).at(-1);
    expect(r.fields.groups).toEqual([{ uses: 1, spells: ['Fireball'] }]);
  });

  test('L4. the choice stays: with 2/Day chosen, two spells one after the other are both 2/Day, and 2/Day is still chosen', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await page.getByTestId('add-spell-Actions').click();
    await add(page, 2, 'Fireball');
    await page.getByTestId('spell-add').fill('Web');
    await page.getByTestId('spell-add').press('Enter');
    await expect(page.getByTestId('spell-how-2')).toBeChecked();
    await expect(page.getByTestId('spell-group-2').locator('[data-testid^="spell-chip-2-"]')).toHaveCount(2);
    await expect(page.getByTestId('spell-group-0')).toHaveCount(0);
  });

  test('L5. a group shows only while it has a spell: removing its last chip removes it, and focus is in the add box', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await page.getByTestId('add-spell-Actions').click();
    await add(page, 0, 'Light');
    await add(page, 3, 'Fireball');
    await expect(page.getByTestId('spell-group-3')).toBeVisible();
    await page.getByTestId('spell-chip-remove-3-0').click();
    await expect(page.getByTestId('spell-group-3')).toHaveCount(0);
    await expect(page.getByTestId('spell-add')).toBeFocused();
    await expect(page.getByTestId('spell-group-0')).toBeVisible();
  });

  test('10. a spell the SRD does not have becomes a chip, and the panel names it as not counted', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await page.getByTestId('add-spell-Actions').click();
    await add(page, 0, 'Shadow Lash');
    await expect(page.getByTestId('spell-chip-0-0')).toBeVisible();
    await expect(page.getByTestId('spell-not-counted')).toHaveAttribute('data-names', 'Shadow Lash');
    // an SRD spell that deals no damage is not named beside it
    await add(page, 0, 'Hold Person');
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
      await add(page, 0, 'Fireball');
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
    await add(page, 0, 'Fireball');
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
    await add(page, 0, 'Fireball');
    await page.getByTestId('sidebar-check-close').click();
    await page.locator('.statblock-row__button', { hasText: iress.name }).click();
    await expect(page.getByTestId('confirm-alt')).toBeVisible();
    await page.getByTestId('confirm-cancel').click(); // keep editing
    await expect(page.getByTestId('spell-chip-0-0')).toBeVisible();
  });

  test('L6. the four buttons are one named radio group that arrow keys move; at 400 wide nothing scrolls sideways, the four sit on one line, and every control has a name', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name, { phone: true });
    await page.getByTestId('add-spell-Actions').click();
    for (const [how, n] of [[0, 'Fireball'], [2, 'Shadow Lash'], [2, 'Hold Person']]) await add(page, how, n);
    await page.getByTestId('spell-add').fill('co'); // the list open
    // one radio group: the four share a name and sit in a fieldset with a legend
    const group = await page.evaluate(() => {
      const r = [...document.querySelectorAll('[data-testid^="spell-how-"]')];
      return { n: r.length, names: [...new Set(r.map((x) => x.name))].length, legend: r[0].closest('fieldset')?.querySelector('legend')?.textContent.trim().length > 0 };
    });
    expect(group).toEqual({ n: 4, names: 1, legend: true });
    await page.getByTestId('spell-how-2').focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByTestId('spell-how-3')).toBeChecked();
    const panel = page.getByTestId('spell-panel');
    const out = await panel.evaluate((el) => {
      const box = el.getBoundingClientRect();
      const controls = [...el.querySelectorAll('input, select, textarea, button')].filter((c) => c.getBoundingClientRect().width > 0 || c.type === 'radio');
      const tops = [...el.querySelectorAll('[data-testid^="spell-how-"]')].map((c) => Math.round(c.closest('label').getBoundingClientRect().top));
      return {
        scrolls: el.scrollWidth > el.clientWidth + 1,
        page: document.documentElement.scrollWidth > window.innerWidth + 1,
        oneLine: new Set(tops).size === 1,
        outside: controls.filter((c) => c.type !== 'radio').filter((c) => { const r = c.getBoundingClientRect(); return r.left < box.left - 1 || r.right > box.right + 1; }).map((c) => c.getAttribute('data-testid') || c.outerHTML.slice(0, 60)),
        unnamed: controls.filter((c) => c.tagName !== 'BUTTON' && !c.getAttribute('aria-label') && !c.getAttribute('aria-labelledby') && !(c.labels && c.labels.length)).map((c) => c.getAttribute('data-testid') || c.outerHTML.slice(0, 60)),
        unnamedButtons: controls.filter((c) => c.tagName === 'BUTTON' && !(c.getAttribute('aria-label') || c.textContent.trim())).length,
      };
    });
    expect(out).toEqual({ scrolls: false, page: false, oneLine: true, outside: [], unnamed: [], unnamedButtons: 0 });
  });

  // THE FILTERS (Kenji, 15 December): a level and a school list every SRD spell that fits, to browse; typing narrows
  // it; the school is the sheet's edition's (Cure Wounds is Abjuration in 2024, Evocation in 2014)
  for (const [ed, sheet, cureSchool] of [['2024', dragon, 'Abjuration'], ['2014', iress, 'Evocation']]) {
    test(`F1. ${ed}: level 3 and Evocation list Fireball with nothing typed; typing narrows; a click adds it; Clear closes the list`, async ({ page }) => {
      await open(page, [sheet], sheet.name);
      await page.getByTestId('add-spell-Actions').click();
      await page.getByTestId('spell-filter-level').selectOption('3');
      await page.getByTestId('spell-filter-school').selectOption('Evocation');
      const list = page.locator('#sp-list');
      await expect(list).toBeVisible();
      await expect(list.getByRole('option', { name: /Fireball/ })).toBeVisible();
      await expect(list.getByRole('option', { name: /Lightning Bolt/ })).toBeVisible();
      await expect(list.getByRole('option', { name: /Counterspell/ })).toHaveCount(0); // an abjuration
      const all = await list.getByRole('option').count();
      await expect(page.getByTestId('spell-filter-count')).toHaveText(`${all} spells`);
      await page.getByTestId('spell-add').fill('fire');
      await expect(list.getByRole('option')).toHaveCount(2); // Fireball, and "Use 'fire' as I typed it"
      await list.getByRole('option', { name: /^Fireball/ }).click();
      await expect(page.getByTestId('spell-chip-0-0')).toContainText('Fireball');
      await page.getByTestId('spell-filter-clear').click();
      await expect(list).toHaveCount(0);
      // the school is the edition's
      await page.getByTestId('spell-filter-level').selectOption('1');
      await page.getByTestId('spell-filter-school').selectOption(cureSchool);
      await expect(list.getByRole('option', { name: /^Cure Wounds/ })).toBeVisible();
    });
  }
});
