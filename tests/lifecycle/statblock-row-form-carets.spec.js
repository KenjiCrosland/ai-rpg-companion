import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gotoTool } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';

/**
 * THE DROPDOWN ARROWS IN THE ROW FORMS (the three-notes order, 15 December; Kenji: "carets for the save menu are a little
 * too close to the edge, needs a touch of padding"). Every plain dropdown in the save, use-an-attack, attack, spell and
 * Multiattack forms draws the design system's caret at least 10 px inside its right edge, at 1440 and at 400 wide. Read
 * from the drawn position of the arrow, never a class name.
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const PINNED = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-recorded-sheets.json'), 'utf8'));
const pitfiend = PINNED.pitfiend.sheet;

async function open(page, phone) {
  await page.setViewportSize(phone ? { width: 400, height: 860 } : { width: 1440, height: 900 });
  await seedStorage(page, 'monsters', { Carets: [pitfiend] });
  await gotoTool(page, 'statblock-generator', { premium: true });
  if (phone) await page.getByRole('button', { name: /Menu|Toggle menu/ }).first().evaluate((b) => b.click());
  await page.getByRole('button', { name: /Carets/ }).click();
  await page.locator('.statblock-row__button', { hasText: pitfiend.name }).click();
  if (phone) await page.locator('.overlay').first().evaluate((e) => e.click()).catch(() => {});
  await page.getByTestId('edit-statblock').click();
  await expect(page.getByTestId('sheet-editor')).toBeVisible();
}
/** every visible native dropdown in the form: where its arrow is drawn, in px from the right edge (null: no drawn arrow) */
const arrows = (form) => form.evaluate((root) => [...root.querySelectorAll('select')].filter((s) => s.offsetParent).map((s) => {
  const cs = getComputedStyle(s);
  if (!/svg/.test(cs.backgroundImage) || cs.appearance !== 'none') return { id: s.id || s.getAttribute('aria-label') || s.dataset.testid, inset: null };
  const x = cs.backgroundPositionX;
  const right = /right\s+([\d.]+)px/.exec(x) ?? /calc\(100% - ([\d.]+)px\)/.exec(x);
  const w = parseFloat(cs.backgroundSize) || 10;
  const inset = right ? Number(right[1]) : (/%/.test(x) ? null : s.clientWidth - parseFloat(x) - w);
  return { id: s.id || s.getAttribute('aria-label') || s.dataset.testid, inset };
}));
const expectInset = async (form) => {
  const list = await arrows(form);
  expect(list.length).toBeGreaterThan(0);
  for (const a of list) expect([a.id, a.inset !== null && a.inset >= 10]).toEqual([a.id, true]);
};

for (const phone of [false, true]) {
  test.describe(`Statblock Generator — the row forms' dropdown arrows (${phone ? 400 : 1440} wide)`, () => {
    test('the save form, the attack form and the spell form', async ({ page }) => {
      await open(page, phone);
      await page.getByTestId('add-save-Actions').click();
      await expectInset(page.locator('.sv-form'));
      await page.getByTestId('save-cancel').click();
      await page.getByTestId('add-attack-Actions').click();
      await expectInset(page.locator('.atk-form'));
      await page.getByTestId('attack-cancel').click();
      await page.getByTestId('add-spell-Actions').click();
      await expectInset(page.locator('.sp-form'));
    });
    test('the use-an-attack form and the Multiattack form\'s new attack', async ({ page }) => {
      await open(page, phone);
      await page.getByTestId('add-use-attack-Legendary Actions').click();
      await expectInset(page.locator('.ua-form'));
      await page.getByTestId('use-attack-cancel').click();
      await page.getByTestId('ma-edit').click();
      const line = page.getByTestId('ma-line-attack-0').locator('select');
      await line.selectOption('__new__');
      await expectInset(page.getByTestId('ma-quick-0'));
    });
  });
}
