import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gotoTool } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';

/**
 * NEW LEGENDARY ACTIONS BY FORM, END TO END (the legendary actions order; scripts/smoke-evidence/
 * HANDOFF-legendary-actions-report-2026-12-08.md, the order's section 7, tests 8 to 15). "+ Use an attack" and "+ Add
 * save" in Legendary Actions open a form in place for a NEW row; after Done it is edited directly. On the Pit Fiend
 * (2024) and Captain Iress Vane (2014). Storage, focus, numbers and what can be pressed.
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const PINNED = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-recorded-sheets.json'), 'utf8'));
const pitfiend = PINNED.pitfiend.sheet;
const iress = PINNED.iress.sheet;
const LEG = 'Legendary Actions';

async function open(page, sheets, name, { phone = false } = {}) {
  await page.setViewportSize(phone ? { width: 400, height: 860 } : { width: 1440, height: 900 });
  await seedStorage(page, 'monsters', { Legends: sheets });
  await gotoTool(page, 'statblock-generator', { premium: true });
  if (phone) await page.getByRole('button', { name: /Menu|Toggle menu/ }).first().evaluate((b) => b.click());
  await page.getByRole('button', { name: /Legends/ }).click();
  await page.locator('.statblock-row__button', { hasText: name }).click();
  if (phone) await page.locator('.overlay').first().evaluate((e) => e.click()).catch(() => {});
  await page.getByTestId('edit-statblock').click();
  await expect(page.getByTestId('sheet-editor')).toBeVisible(); // it loads on demand
}
const stored = (page, name) => page.evaluate((n) => Object.values(JSON.parse(localStorage.getItem('monsters') || '{}')).filter(Array.isArray).flat().find((m) => m.name === n), name);
const actionsOf = (m) => (m.sections ? m.sections.Actions : m.actions);
const legOf = (m) => (m.sections ? m.sections[LEG] ?? [] : m.legendary_actions ?? []);
const textOf = (r) => r?.text ?? r?.description;
const head = async (page, prefix) => (await page.getByTestId(`${prefix}-preview`).locator('p').textContent()).replace(/^\s*[^.]+\.\s*/, '').trim();
const optionFor = (page, name) => page.getByTestId('use-attack-row').locator('option', { hasText: name }).getAttribute('value');
async function useAttack(page, attack, name, { before = '' } = {}) {
  await page.getByTestId(`add-use-attack-${LEG}`).click();
  await page.getByTestId('use-attack-row').selectOption(await optionFor(page, attack));
  await page.getByTestId('use-attack-name').fill(name);
  if (before) await page.getByTestId('use-attack-before').fill(before);
}
const save = async (page) => { await page.getByTestId('bar-save-edit').click(); await expect(page.getByTestId('sheet-editor')).toHaveCount(0); };
const rowNamed = (page, sec, n) => page.locator(`[data-testid^="row-${sec}-"][data-row-name="${n}"]`);

test.describe('Statblock Generator — new legendary actions', () => {
  for (const [ed, sheet, attack] of [['2024', pitfiend, 'Fiery Mace'], ['2014', iress, 'Rapier']]) {
    test(`8. ${ed}: "+ Use an attack", an attack, a name, words before it; Done, save, reload: the row points at that attack and has the sentence the panel showed`, async ({ page }) => {
      await open(page, [sheet], sheet.name);
      await useAttack(page, attack, 'Lunge', { before: 'moves up to half its Speed, and it' });
      await expect(page.getByTestId('use-attack-panel')).toBeVisible();
      await expect(page.locator('[role="dialog"]')).toHaveCount(0); // in place, not a dialog
      const balance = page.getByTestId('use-attack-balance');
      await expect(balance).not.toHaveAttribute('data-after', await balance.getAttribute('data-before'));
      const shown = await head(page, 'use-attack');
      await page.getByTestId('use-attack-save').click();
      await save(page);
      await page.reload();
      const s = await stored(page, sheet.name);
      const r = legOf(s).at(-1);
      expect(r.name).toBe('Lunge');
      expect(r.fields.kind).toBe('use-attack');
      expect(r.fields.row).toBe(actionsOf(s).find((x) => x.name === attack).id);
      expect(textOf(r).replace(/\*/g, '')).toBe(shown);
    });
  }

  test('9. 2024: Once a round lowers the panel\'s damage line and the stored sentence carries it; 2014: Costs 2 lowers it and the name carries the cost', async ({ page }) => {
    await open(page, [pitfiend, iress], pitfiend.name);
    await useAttack(page, 'Fiery Mace', 'Lunge');
    const balance = page.getByTestId('use-attack-balance');
    // (stage 6 Part B, 11 December: the Pit Fiend's typed Multiattack reads 113 where it read 43, so its figures here are 70 higher;
    // scripts/smoke-evidence/HANDOFF-generator-fields-part-b-report-2026-12-11.md)
    await expect(balance).toHaveAttribute('data-after', '242');
    await expect(page.getByTestId('use-attack-cost')).toHaveCount(0); // 2024 has no cost
    await page.getByTestId('use-attack-once').check();
    await expect(balance).toHaveAttribute('data-after', '156');
    await page.getByTestId('use-attack-save').click();
    await save(page);
    const p = legOf(await stored(page, pitfiend.name)).at(-1);
    expect(p.once).toBe(true);
    expect(textOf(p)).toMatch(/can't take this action again until the start of its next turn\.$/);

    await page.locator('.statblock-row__button', { hasText: iress.name }).click();
    await page.getByTestId('edit-statblock').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await useAttack(page, 'Rapier', 'Lunge');
    await expect(page.getByTestId('use-attack-once')).toHaveCount(0); // 2014 has no "once a round"
    await expect(balance).toHaveAttribute('data-after', '126');
    await page.getByTestId('use-attack-cost').selectOption('2');
    await expect(balance).toHaveAttribute('data-after', '84');
    await page.getByTestId('use-attack-save').click();
    await save(page);
    expect(legOf(await stored(page, iress.name)).at(-1).name).toBe('Lunge (Costs 2 Actions)');
  });

  for (const [ed, sheet] of [['2024', pitfiend], ['2014', iress]]) {
    test(`10. ${ed}: "+ Add save" in Legendary Actions lands a save row there, and the form shows the edition's limit, not How often`, async ({ page }) => {
      await open(page, [sheet], sheet.name);
      await page.getByTestId(`add-save-${LEG}`).click();
      await expect(page.getByTestId('save-often')).toHaveCount(0);
      await expect(page.getByTestId(ed === '2024' ? 'save-once' : 'save-cost')).toBeVisible();
      await expect(page.getByTestId(ed === '2024' ? 'save-cost' : 'save-once')).toHaveCount(0);
      await page.getByTestId('save-name').fill('Gust');
      await page.getByTestId('save-dmg-type-0').selectOption('Fire');
      await page.getByTestId('save-save').click();
      await save(page);
      const r = legOf(await stored(page, sheet.name)).at(-1);
      expect(r.name).toBe('Gust');
      expect(r.fields.kind).toBe('save');
    });
  }

  test('11. a sheet with no attack has no "+ Use an attack"', async ({ page }) => {
    const none = JSON.parse(JSON.stringify(pitfiend));
    none.name = 'Harmless Fiend';
    none.sections.Actions = none.sections.Actions.filter((r) => !/Attack Roll/.test(r.text ?? '') && r.name !== 'Multiattack');
    await open(page, [none], none.name);
    await expect(page.getByTestId(`add-save-${LEG}`)).toBeVisible();
    await expect(page.getByTestId(`add-use-attack-${LEG}`)).toHaveCount(0);
  });

  test('12. renaming the attack in the editor rewrites the legendary action\'s stored sentence', async ({ page }) => {
    await open(page, [iress], iress.name);
    await useAttack(page, 'Rapier', 'Lunge');
    await page.getByTestId('use-attack-save').click();
    await rowNamed(page, 'Actions', 'Rapier').locator('[data-testid^="row-name-"]').fill('Sabre');
    await save(page);
    expect(textOf(legOf(await stored(page, iress.name)).at(-1))).toBe('Iress makes a sabre attack.');
  });

  test('13. removing the attack asks first; "no" changes nothing; "yes" removes both', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await useAttack(page, 'Devilish Claw', 'Lunge');
    await page.getByTestId('use-attack-save').click();
    await rowNamed(page, 'Actions', 'Devilish Claw').locator('[data-testid^="row-remove-"]').click();
    await page.getByTestId('confirm-cancel').click();
    await expect(rowNamed(page, 'Actions', 'Devilish Claw')).toHaveCount(1);
    await expect(rowNamed(page, LEG, 'Lunge')).toHaveCount(1);
    await rowNamed(page, 'Actions', 'Devilish Claw').locator('[data-testid^="row-remove-"]').click();
    await page.getByTestId('confirm-ok').click();
    await expect(rowNamed(page, 'Actions', 'Devilish Claw')).toHaveCount(0);
    await expect(rowNamed(page, LEG, 'Lunge')).toHaveCount(0);
    await save(page);
    const s = await stored(page, pitfiend.name);
    expect(actionsOf(s).some((r) => r.name === 'Devilish Claw')).toBe(false);
    expect(legOf(s).some((r) => r.name === 'Lunge')).toBe(false);
  });

  test('14. edited directly after Done; Cancel and Escape leave no row; the sheet\'s Save stops on an unfinished form; leaving asks first', async ({ page }) => {
    await open(page, [pitfiend, iress], pitfiend.name);
    for (const close of ['cancel', 'escape']) {
      await useAttack(page, 'Bite', 'Lunge');
      if (close === 'cancel') await page.getByTestId('use-attack-cancel').click(); else await page.keyboard.press('Escape');
      await expect(page.getByTestId('use-attack-panel')).toHaveCount(0);
      await expect(rowNamed(page, LEG, 'Lunge')).toHaveCount(0);
      await expect(page.getByTestId(`add-use-attack-${LEG}`)).toBeFocused();
    }
    await page.getByTestId(`add-use-attack-${LEG}`).click();
    await page.getByTestId('bar-save-edit').click(); // no name yet
    await expect(page.getByTestId('use-attack-panel')).toBeVisible();
    expect(await page.evaluate(() => !!document.activeElement?.closest('[data-testid="use-attack-panel"]'))).toBe(true);
    await page.getByTestId('use-attack-name').fill('Lunge');
    await page.getByTestId('sidebar-check-close').click();
    await page.locator('.statblock-row__button', { hasText: iress.name }).click();
    await expect(page.getByTestId('confirm-alt')).toBeVisible();
    await page.getByTestId('confirm-cancel').click();
    await page.getByTestId('use-attack-save').click();
    const r = rowNamed(page, LEG, 'Lunge');
    await expect(r.locator('[data-testid^="reroll-"]')).toHaveCount(0);
    await r.locator('[data-testid^="row-text-"]').fill('The pit fiend makes one Bite attack and roars.');
    await save(page);
    const s = legOf(await stored(page, pitfiend.name)).find((x) => x.name === 'Lunge');
    expect(s.fields).toBeUndefined();
    expect(textOf(s)).toContain('roars');
  });

  test('15. at 400 wide the panel has no sideways scroll, every control is inside it and has a name', async ({ page }) => {
    await open(page, [iress], iress.name, { phone: true });
    await useAttack(page, 'Rapier', 'Lunge', { before: 'moves up to half its Speed, and it' });
    const out = await page.getByTestId('use-attack-panel').evaluate((el) => {
      const box = el.getBoundingClientRect();
      const controls = [...el.querySelectorAll('input, select, textarea, button')].filter((c) => c.getBoundingClientRect().width > 0);
      return {
        scrolls: el.scrollWidth > el.clientWidth + 1,
        page: document.documentElement.scrollWidth > window.innerWidth + 1,
        outside: controls.filter((c) => { const r = c.getBoundingClientRect(); return r.left < box.left - 1 || r.right > box.right + 1; }).map((c) => c.getAttribute('data-testid') || c.outerHTML.slice(0, 60)),
        unnamed: controls.filter((c) => c.tagName !== 'BUTTON' && !c.getAttribute('aria-label') && !c.getAttribute('aria-labelledby') && !(c.labels && c.labels.length)).map((c) => c.getAttribute('data-testid') || c.outerHTML.slice(0, 60)),
      };
    });
    expect(out).toEqual({ scrolls: false, page: false, outside: [], unnamed: [] });
  });
});

// A LEGENDARY ACTION MAY TAKE THE NAME OF THE ATTACK IT USES (the three-notes order, 15 December; Kenji: "if I want to
// use 'sabre' I can't name it sabre?"). Print 2014 does it 4 times in 93 (the Lich's Paralyzing Touch).
test.describe('Statblock Generator — a legendary action named after its attack', () => {
  test('"+ Use an attack", the Fiery Mace, named "Fiery Mace"; Done, save, reload: both rows there, the Multiattack unchanged', async ({ page }) => {
    await open(page, [pitfiend], pitfiend.name);
    await useAttack(page, 'Fiery Mace', 'Fiery Mace');
    await expect(page.getByTestId('use-attack-save')).toBeEnabled();
    await page.getByTestId('use-attack-save').click();
    await save(page);
    await page.reload();
    const s = await stored(page, pitfiend.name);
    expect(legOf(s).at(-1).name).toBe('Fiery Mace');
    expect(legOf(s).at(-1).fields.row).toBe(actionsOf(s).find((r) => r.name === 'Fiery Mace').id);
    expect(textOf(actionsOf(s).find((r) => r.name === 'Multiattack'))).toBe(textOf(actionsOf(pitfiend).find((r) => r.name === 'Multiattack')));
  });
});
