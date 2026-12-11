import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gotoTool } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';

/**
 * THE SAVE FORM, END TO END (scripts/smoke-evidence/HANDOFF-save-form-report-2026-12-06.md, the order's section 7, tests 7 to 14). "+ Add save" opens a
 * form in place for a NEW save; after Done the row is edited directly. On the Pit Fiend (2024) and Captain Iress Vane
 * (2014). Storage, focus, numbers and what can be pressed; the one sentence compared is the panel's own head against
 * what it stored.
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const PINNED = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-recorded-sheets.json'), 'utf8'));
const pitfiend = PINNED.pitfiend.sheet;
const iress = PINNED.iress.sheet;

async function open(page, sheets, name, { phone = false } = {}) {
  await page.setViewportSize(phone ? { width: 400, height: 860 } : { width: 1440, height: 900 });
  await seedStorage(page, 'monsters', { Saves: sheets });
  await gotoTool(page, 'statblock-generator', { premium: true });
  const menu = () => page.getByRole('button', { name: /Menu|Toggle menu/ }).first().evaluate((b) => b.click());
  if (phone) await menu();
  await page.getByRole('button', { name: /Saves/ }).click();
  await page.locator('.statblock-row__button', { hasText: name }).click();
  if (phone) await page.locator('.overlay').first().evaluate((e) => e.click()).catch(() => {});
  await page.getByTestId('edit-statblock').click();
  await expect(page.getByTestId('sheet-editor')).toBeVisible(); // it loads on demand
}
const stored = (page, name) => page.evaluate((n) => Object.values(JSON.parse(localStorage.getItem('monsters') || '{}')).filter(Array.isArray).flat().find((m) => m.name === n), name);
const actionsOf = (m) => (m.sections ? m.sections.Actions : m.actions);
const textOf = (r) => r?.text ?? r?.description;
const row = (page, name) => page.locator(`[data-row-name="${name}"]`);
const headSentence = async (page) => (await page.getByTestId('save-preview').locator('p').textContent()).replace(/^\s*[^.]+\.\s*/, '').trim();
const stripMarks = (t) => String(t).replace(/\*/g, '');

/** a cone of poison that restrains, as board 4 draws it */
async function fillWebSpit(page) {
  await page.getByTestId('save-name').fill('Web Spit');
  await page.getByTestId('save-often').selectOption('Recharge 5-6');
  await page.getByTestId('save-size').fill('30');
  await page.getByTestId('save-dmg-n-0').fill('6');
  await page.getByTestId('save-dmg-type-0').selectOption('Poison');
  await page.getByTestId('save-condition').selectOption('Restrained');
}

test.describe('Statblock Generator — the Save form', () => {
  for (const [ed, sheet] of [['2024', pitfiend], ['2014', iress]]) {
    test(`7. ${ed}: "+ Add save", filled, Done, save, reload: the row has save fields, its gate in the name, and the sentence the panel showed`, async ({ page }) => {
      await open(page, [sheet], sheet.name);
      const count = actionsOf(sheet).length;
      await page.getByTestId('add-save-Actions').click();
      await expect(page.getByTestId('save-panel')).toBeVisible();
      await expect(page.locator('[role="dialog"]')).toHaveCount(0); // in place, not a dialog
      await fillWebSpit(page);
      const shown = await headSentence(page);
      await page.getByTestId('save-save').click();
      await expect(page.getByTestId('save-panel')).toHaveCount(0);
      await page.getByTestId('bar-save-edit').click();
      await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
      await page.reload();
      const rows = actionsOf(await stored(page, sheet.name));
      expect(rows).toHaveLength(count + 1);
      const r = rows.at(-1);
      expect(r.name).toBe('Web Spit (Recharge 5-6)');
      expect(r.id).toBeTruthy();
      expect(r.fields.kind).toBe('save');
      expect(r.fields.damage[0]).toMatchObject({ n: 6, die: 6, type: 'Poison' });
      expect(r.fields.condition.name).toBe('Restrained');
      expect(stripMarks(textOf(r))).toBe(shown); // the panel shows print's italics rendered; storage keeps the marks
    });
  }

  test('7b. the balance lines: a save usable every round moves damage per round; the DC line is the form\'s own DC', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await page.getByTestId('add-save-Actions').click();
    await page.getByTestId('save-name').fill('Gout');
    await page.getByTestId('save-size').fill('60');
    await page.getByTestId('save-dmg-n-0').fill('30');
    await page.getByTestId('save-dmg-type-0').selectOption('Fire');
    const balance = page.getByTestId('save-balance');
    await expect(balance).toHaveAttribute('data-after', '210'); // three rounds of a 30d6 cone, two targets
    await page.getByTestId('save-often').selectOption('Recharge 5-6');
    // (stage 6 Part B, 11 December: the Pit Fiend's typed Multiattack reads 113 where it read 43, so its figures here are 70 higher;
    // scripts/smoke-evidence/HANDOFF-generator-fields-part-b-report-2026-12-11.md)
    await expect(balance).toHaveAttribute('data-after', '145'); // (210 + 113 + 113) / 3
    await page.getByTestId('save-dc-on').selectOption('value');
    await page.getByTestId('save-dc-value').fill('19');
    await expect(page.getByTestId('save-dc-line')).toHaveAttribute('data-value', '19');
  });

  test('7c. a bonus-action save with no limit: the panel\'s damage line moves as the damage is filled in, and the saved sheet reads the same (the unlimited-saves order, test 7)', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await page.getByTestId('add-save-Bonus Actions').click();
    await page.getByTestId('save-name').fill('Flare');
    await page.getByTestId('save-size').fill('60');
    await page.getByTestId('save-dmg-type-0').selectOption('Fire');
    const balance = page.getByTestId('save-balance');
    // (stage 6 Part B, 11 December: the Pit Fiend's typed Multiattack reads 113 where it read 43, so its figures here are 70 higher;
    // scripts/smoke-evidence/HANDOFF-generator-fields-part-b-report-2026-12-11.md)
    await expect(balance).toHaveAttribute('data-before', '113');
    await expect(balance).toHaveAttribute('data-after', '127'); // 113 + 2d6 twice (two targets), every round
    await page.getByTestId('save-dmg-n-0').fill('40');
    await expect(balance).toHaveAttribute('data-after', '393'); // 113 + 40d6 twice
    await page.getByTestId('save-save').click();
    await page.getByTestId('bar-save-edit').click();
    await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
    await page.reload();
    await page.getByRole('button', { name: /Saves/ }).click();
    await page.locator('.statblock-row__button', { hasText: pitfiend.name }).click();
    await page.getByTestId('check-details-toggle').click();
    await expect(page.getByTestId('check-dpr')).toHaveAttribute('data-value', '393');
  });

  test('8. the bar\'s Save with a half-filled form: nothing stored and focus kept; applied and saved once it can be written', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await page.getByTestId('add-save-Actions').click();
    await page.getByTestId('save-dmg-type-0').selectOption('Fire');
    await page.getByTestId('bar-save-edit').click(); // no name yet
    await expect(page.getByTestId('save-panel')).toBeVisible();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    expect(actionsOf(await stored(page, pitfiend.name)).some((x) => x.name === 'Gout')).toBe(false);
    expect(await page.evaluate(() => !!document.activeElement?.closest('[data-testid="save-panel"]'))).toBe(true);
    await page.getByTestId('save-name').fill('Gout');
    await page.getByTestId('bar-save-edit').click();
    await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
    expect(actionsOf(await stored(page, pitfiend.name)).find((x) => x.name === 'Gout').fields.kind).toBe('save');
  });

  test('9. Cancel and Escape leave no row and give focus back to "+ Add save"', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    for (const close of ['cancel', 'escape']) {
      await page.getByTestId('add-save-Actions').click();
      await page.getByTestId('save-name').fill('Gout');
      await page.getByTestId('save-dmg-type-0').selectOption('Fire');
      if (close === 'cancel') await page.getByTestId('save-cancel').click(); else await page.keyboard.press('Escape');
      await expect(page.getByTestId('save-panel')).toHaveCount(0);
      await expect(row(page, 'Gout')).toHaveCount(0);
      await expect(page.getByTestId('add-save-Actions')).toBeFocused();
    }
  });

  test('10. after Done the row is edited directly: a text box, no Re-roll; typing in it stores a row without fields', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await page.getByTestId('add-save-Actions').click();
    await fillWebSpit(page);
    await page.getByTestId('save-save').click();
    const r = row(page, 'Web Spit (Recharge 5-6)');
    await expect(r.locator('[data-testid^="row-text-"]')).toBeVisible();
    await expect(r.locator('[data-testid^="reroll-"]')).toHaveCount(0);
    await r.locator('[data-testid^="row-text-"]').fill('*Dexterity Saving Throw*: DC 21, each creature in a 30-foot Cone. *Failure:* The target is stuck.');
    await page.getByTestId('bar-save-edit').click();
    await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
    const s = actionsOf(await stored(page, pitfiend.name)).find((x) => x.name === 'Web Spit (Recharge 5-6)');
    expect(s.fields).toBeUndefined();
    expect(textOf(s)).toContain('The target is stuck.');
  });

  test('11. a form-made save built on Constitution follows the score: raising it raises the stored DC', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await page.getByTestId('add-save-Actions').click();
    await fillWebSpit(page);
    await page.getByTestId('save-dc-on').selectOption('CON');
    await page.getByTestId('save-save').click();
    const dcIn = async () => Number(/DC (\d+)/.exec(textOf(actionsOf(await stored(page, pitfiend.name)).find((x) => x.name === 'Web Spit (Recharge 5-6)')))[1]);
    await page.getByTestId('edit-CON').fill(String(pitfiend.stats.CON + 2)); // 24 → 26: +7 → +8
    await page.getByTestId('bar-save-edit').click();
    await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
    const pb = 6; // CR 20
    expect(await dcIn()).toBe(8 + pb + Math.floor((pitfiend.stats.CON + 2 - 10) / 2));
  });

  test('12. leaving the sheet with a half-filled form asks first', async ({ page }) => {
    await open(page, [pitfiend, iress], pitfiend.name);
    await page.getByTestId('add-save-Actions').click();
    await page.getByTestId('save-name').fill('Gout');
    await page.getByTestId('sidebar-check-close').click();
    await page.locator('.statblock-row__button', { hasText: iress.name }).click();
    await expect(page.getByTestId('confirm-alt')).toBeVisible();
    await page.getByTestId('confirm-cancel').click(); // keep editing
    await expect(page.getByTestId('save-panel')).toBeVisible();
    await expect(page.getByTestId('save-name')).toHaveValue('Gout');
  });

  test('13. at 400 wide the panel has no sideways scroll and every control is inside it', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name, { phone: true });
    await page.getByTestId('add-save-Actions').click();
    await fillWebSpit(page);
    await page.getByTestId('save-who-one').check();
    const panel = page.getByTestId('save-panel');
    const out = await panel.evaluate((el) => {
      const box = el.getBoundingClientRect();
      const outside = [...el.querySelectorAll('input, select, textarea, button')]
        .filter((c) => c.getBoundingClientRect().width > 0)
        .filter((c) => { const r = c.getBoundingClientRect(); return r.left < box.left - 1 || r.right > box.right + 1; })
        .map((c) => c.getAttribute('data-testid') || c.outerHTML.slice(0, 60));
      return { scrolls: el.scrollWidth > el.clientWidth + 1, page: document.documentElement.scrollWidth > window.innerWidth + 1, outside };
    });
    expect(out).toEqual({ scrolls: false, page: false, outside: [] });
  });

  for (const [ed, sheet] of [['2024', pitfiend], ['2014', iress]]) {
    test(`14. ${ed}: every control in the form has a name a screen reader can read`, async ({ page }) => {
      await open(page, [sheet], sheet.name);
      await page.getByTestId('add-save-Actions').click();
      // show every control the form can show: a line, a sphere, a typed DC, a timed condition, then Grappled where it is offered
      await page.getByTestId('save-shape').selectOption('Line');
      await page.getByTestId('save-dc-on').selectOption('value');
      await page.getByTestId('save-condition').selectOption('Frightened');
      const unnamed = () => page.evaluate(() => [...document.querySelectorAll('[data-testid="save-panel"] input, [data-testid="save-panel"] select, [data-testid="save-panel"] textarea')]
        .filter((el) => !el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby') && !(el.labels && el.labels.length))
        .map((el) => el.getAttribute('data-testid') || el.outerHTML.slice(0, 80)));
      expect(await unnamed()).toEqual([]);
      await page.getByTestId('save-shape').selectOption('Sphere');
      if (ed === '2024') await page.getByTestId('save-condition').selectOption('Grappled');
      expect(await unnamed()).toEqual([]);
      await expect(page.getByTestId('save-ends')).toHaveCount(ed === '2024' ? 0 : 1);
    });
  }
});
