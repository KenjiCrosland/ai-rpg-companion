import { expect } from '@playwright/test';
import { gotoTool } from '../helpers/page-nav.js';

/**
 * THE MAKER'S RELEASE GATE, SHARED STEPS (plans/HANDOFF-maker-release-gate-order-2026-12-14.md, section 2). Each
 * journey reads the stored library and the controls' state, and computes the rules numbers itself; no step reads a
 * sentence we wrote.
 */
export const GATE = { tag: '@gate' };
export const library = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('monsters') || '{}'));
export const sheetsOf = (lib) => Object.values(lib).filter(Array.isArray).flat();
export const quotaOf = (lib) => Object.fromEntries(Object.entries(lib).filter(([, v]) => !Array.isArray(v)));
export const stored = async (page, name) => sheetsOf(await library(page)).find((m) => m.name === name);

// the rules
export const mod = (score) => Math.floor((score - 10) / 2);
const PB = [[4, 2], [8, 3], [12, 4], [16, 5], [20, 6], [24, 7], [28, 8], [30, 9]];
const crValue = (cr) => (String(cr).includes('/') ? Number(String(cr).split('/')[0]) / Number(String(cr).split('/')[1]) : Number(cr));
export const pbAt = (cr) => PB.find(([top]) => crValue(cr) <= top)[1];
export const signed = (n) => (n < 0 ? `${n}` : `+${n}`);
const XP = { 0: 10, '1/8': 25, '1/4': 50, '1/2': 100, 1: 200, 2: 450, 3: 700, 4: 1100, 5: 1800, 6: 2300, 7: 2900, 8: 3900, 9: 5000, 10: 5900, 11: 7200, 12: 8400, 13: 10000 };
export const xpAt = (cr) => XP[cr];

/** every request to the AI proxy, and the daily count before the journey: a gate journey makes neither move */
export function noAi(test) {
  let calls; let before;
  test.beforeEach(async ({ page }) => {
    calls = [];
    page.on('request', (r) => { if (r.url().includes('/api/ai/')) calls.push(r.url()); });
  });
  test.afterEach(async ({ page }) => {
    expect(calls).toEqual([]);
    if (before) expect(quotaOf(await library(page))).toEqual(before);
  });
  return { markQuota: async (page) => { before = quotaOf(await library(page)); } };
}

export async function openMaker(page, width = 1440, { premium = false } = {}) {
  await page.setViewportSize({ width, height: 900 });
  await gotoTool(page, 'statblock-maker', { premium });
}
export async function startBlank(page, edition) {
  await page.getByTestId('maker-start-blank').click();
  const on = (await page.getByTestId('blank-rules').getAttribute('aria-checked')) === 'true';
  if ((edition === '2024') !== on) await page.getByTestId('blank-rules').click();
  await page.getByTestId('blank-open').click();
  await expect(page.getByTestId('sheet-editor')).toBeVisible();
}
export async function saveEdit(page) {
  await page.getByTestId('bar-save-edit').click();
  await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
}
export async function openEditor(page) {
  await page.getByTestId('edit-statblock').click();
  await expect(page.getByTestId('sheet-editor')).toBeVisible();
}
/** the sheet named, selected in the library (on a phone the library is a drawer, opened and closed around it) */
export async function selectSheet(page, name, { phone = false } = {}) {
  if (phone) await page.getByRole('button', { name: /Menu|Toggle menu/ }).first().evaluate((b) => b.click());
  await page.locator('.statblock-row__button', { hasText: name }).first().click();
  if (phone) await page.locator('.overlay').first().evaluate((e) => e.click()).catch(() => {});
}
/** the number a library row lists as the sheet's CR */
export async function listedCr(page, name) {
  const t = await page.locator('.statblock-row__button', { hasText: name }).first().locator('.statblock-row__cr').innerText();
  return t.replace(/^\s*CR\s*/, '').trim();
}
export async function setScore(page, stat, value) {
  await page.getByTestId(`edit-${stat}`).fill(String(value));
  await page.getByTestId(`edit-${stat}`).blur();
}
export async function setCr(page, value) {
  await page.getByTestId('edit-cr').locator('select').selectOption(String(value));
}
/** a picked line: what is typed, then Enter (a listed name is picked; anything else is added as written) */
export async function pick(page, kind, typed) {
  await page.getByTestId(`pick-${kind}-add`).click();
  await page.keyboard.type(typed);
  await page.keyboard.press('Enter');
}

/** an attack through the attack form */
export async function addAttack(page, { section = 'Actions', name, kind = 'melee', ability, n = 1, die = 6, type = 'Slashing', reach, range }) {
  await page.getByTestId(`add-attack-${section}`).click();
  await expect(page.getByTestId('attack-form')).toBeVisible();
  await page.getByTestId('attack-name').fill(name);
  await page.getByTestId(`attack-kind-${kind}`).check();
  if (ability) await page.getByTestId('attack-ability').selectOption(ability);
  await page.getByTestId('attack-dmg-n-0').fill(String(n));
  await page.getByTestId('attack-dmg-die-0').selectOption(String(die));
  await page.getByTestId('attack-dmg-type-0').selectOption(type);
  if (reach != null) await page.getByTestId('attack-reach').fill(String(reach));
  if (range != null) await page.getByTestId('attack-range').fill(String(range));
  await page.getByTestId('attack-save').click();
  await expect(page.getByTestId('attack-form')).toHaveCount(0);
}
/** a saving throw action through the save form */
export async function addSaveAction(page, { section = 'Actions', name, often = '', ability = 'DEX', dcOn, n = 2, die = 6, type = 'Fire', size }) {
  await page.getByTestId(`add-save-${section}`).click();
  await expect(page.getByTestId('save-form')).toBeVisible();
  await page.getByTestId('save-name').fill(name);
  if (often) await page.getByTestId('save-often').selectOption(often);
  await page.getByTestId('save-ability').selectOption(ability);
  if (dcOn) await page.getByTestId('save-dc-on').selectOption(dcOn);
  if (size != null) await page.getByTestId('save-size').fill(String(size));
  await page.getByTestId('save-dmg-n-0').fill(String(n));
  await page.getByTestId('save-dmg-die-0').selectOption(String(die));
  await page.getByTestId('save-dmg-type-0').selectOption(type);
  await page.getByTestId('save-save').click();
  await expect(page.getByTestId('save-form')).toHaveCount(0);
}
/** a plain row: added, then its name and text typed */
export async function addRow(page, section, name, text) {
  const rows = page.locator(`[data-testid^="row-name-${section}-"]`);
  const before = await rows.count();
  await page.getByTestId(`add-${section}`).click();
  await expect(rows).toHaveCount(before + 1);
  const i = before;
  await page.getByTestId(`row-name-${section}-${i}`).fill(name);
  await page.getByTestId(`row-text-${section}-${i}`).fill(text);
}
/** the rows of a stored section, by name (2024 `sections`, 2014 arrays) */
export const rowsIn = (m, section) => (m.sections ? (m.sections[section] ?? []) : (m[{ Traits: 'abilities', Actions: 'actions', 'Legendary Actions': 'legendary_actions', Reactions: 'reactions' }[section]] ?? []));
export const rowNamed = (m, section, name) => rowsIn(m, section).find((r) => r.name === name);
export const textOf = (r) => r?.text ?? r?.description ?? '';
/** the attack bonus a row's sentence states ("+5" after "Attack Roll:" or "Weapon Attack:"), and its save DC */
export const toHitIn = (r) => Number(/(?:Attack Roll|Weapon Attack|Spell Attack)[^+\-−]*([+\-−]\d+)/.exec(textOf(r))?.[1].replace('−', '-'));
export const dcIn = (r) => Number(/DC (\d+)/.exec(textOf(r))?.[1]);

/** a row in the editor, by its name: its name box, its text box, its ✕ */
export const editorRow = (page, section, name) => page.locator(`[data-testid^="row-${section}-"][data-row-name="${name}"]`);
export async function renameRow(page, section, from, to) {
  await editorRow(page, section, from).locator(`[data-testid^="row-name-${section}-"]`).fill(to);
}
export async function editRowText(page, section, name, change) {
  const box = editorRow(page, section, name).locator(`[data-testid^="row-text-${section}-"]`);
  await box.fill(change(await box.inputValue()));
}
export async function removeRow(page, section, name) {
  await editorRow(page, section, name).locator(`[data-testid^="row-remove-${section}-"]`).click();
}
/** a Multiattack through its form: each line is [attack name, how many] */
export async function addMultiattack(page, lines) {
  await page.getByTestId('ma-add').click();
  for (const [i, [attack, count]] of lines.entries()) {
    if (i > 0) await page.getByTestId('ma-add-line').click();
    const select = page.getByTestId(`ma-line-attack-${i}`).locator('select');
    // an option reads "Maw · 12 damage": picked by the attack's name
    const value = await select.evaluate((el, name) => [...el.options].find((o) => o.label.split(' · ')[0] === name)?.value, attack);
    expect(value, `an option for ${attack}`).toBeTruthy();
    await select.selectOption(value);
    await page.getByTestId(`ma-line-count-${i}`).fill(String(count));
  }
  await page.getByTestId('ma-save').click();
  await expect(page.getByTestId('ma-form')).toHaveCount(0);
}
/** an item added through a chip line (resistances, immunities) */
export async function addChip(page, field, item) {
  if (await page.getByTestId(`add-line-${field}`).count()) await page.getByTestId(`add-line-${field}`).click();
  await page.getByTestId(`edit-${field}`).fill(item);
  await page.getByTestId(`edit-${field}`).press('Enter');
}
/** what an export puts on the clipboard */
export async function exported(page, key) {
  if (!(await page.getByTestId(`export-${key}`).isVisible().catch(() => false))) await page.getByTestId('bar-export').click();
  await page.getByTestId(`export-${key}`).click();
  return page.evaluate(() => navigator.clipboard.readText());
}
/** the balance check opened on the view-mode sheet: its overall level, and each stat's verdict */
export async function balanceState(page) {
  if (!(await page.getByTestId('check-details').isVisible().catch(() => false))) await page.getByTestId('check-details-toggle').click();
  await expect(page.getByTestId('check-details')).toBeVisible();
  // a CR 0 sheet has no comparison: the check says so in its own note instead of badges
  if (await page.getByTestId('check-cr0').isVisible().catch(() => false)) return { level: 'cr0', verdicts: ['cr0'] };
  const level = await page.getByTestId('badge-overall').getAttribute('data-level');
  const verdicts = await page.getByTestId('check-details').locator('[data-verdict]').evaluateAll((els) => els.map((e) => e.dataset.verdict));
  return { level, verdicts };
}
/** a balance check that read the sheet: an overall level, and a verdict on each stat */
export async function expectBalanceRead(page) {
  const b = await balanceState(page);
  expect(b.level).not.toBe('unknown');
  expect(b.verdicts.length).toBeGreaterThan(0);
  return b;
}
export async function moveToNewFolder(page, folder) {
  await page.getByRole('button', { name: /Move to folder/ }).click();
  await page.locator('.folder-mover select').selectOption('__new__');
  await page.locator('.folder-mover input').fill(folder);
  await page.locator('.folder-mover__move').click();
}
export async function deleteSelected(page) {
  await page.getByTestId('delete-statblock').click();
  await page.getByRole('button', { name: 'Delete statblock' }).click();
}

/** a block pasted as a real paste event (a plain copy only), then opened */
export async function pasteBlock(page, text) {
  await page.getByTestId('maker-start-paste').click();
  await page.getByTestId('paste-box').focus();
  await page.getByTestId('paste-box').evaluate((el, t) => {
    const data = new DataTransfer();
    data.setData('text/plain', t);
    el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }));
    el.value = t;
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }, text);
}
/** a spell typed into the spell form under a use (0 at will, 1 to 3 times a day), then Enter */
export async function addSpell(page, uses, name) {
  await page.getByTestId(`spell-how-${uses}`).check();
  await page.getByTestId('spell-add').fill(name);
  await page.getByTestId('spell-add').press('Enter');
}

/** a legendary action that uses an attack ("+ Use an attack"): the attack picked by its name */
export async function useAttackAsLegendary(page, attack, name) {
  await page.getByTestId('add-use-attack-Legendary Actions').click();
  const select = page.getByTestId('use-attack-row');
  const value = await select.evaluate((el, n) => [...el.options].find((o) => o.label.startsWith(n))?.value, attack);
  expect(value, `an option for ${attack}`).toBeTruthy();
  await select.selectOption(value);
  await page.getByTestId('use-attack-name').fill(name);
  await page.getByTestId('use-attack-save').click();
  await expect(page.getByTestId('use-attack-form')).toHaveCount(0);
}

/** the page as a phone sees it: nothing scrolls sideways, and every control in the editor has a name */
export async function phoneSound(page) {
  const r = await page.evaluate(() => {
    const ed = document.querySelector('[data-testid="sheet-editor"]');
    const controls = ed ? [...ed.querySelectorAll('button, input, select, textarea')].filter((e) => e.offsetParent && e.type !== 'hidden') : [];
    const named = (e) => (e.getAttribute('aria-label') || e.labels?.[0]?.textContent || e.getAttribute('aria-labelledby') || e.textContent || e.getAttribute('title') || e.getAttribute('placeholder') || '').trim();
    return { sideways: document.documentElement.scrollWidth > window.innerWidth, unnamed: controls.filter((e) => !named(e)).map((e) => e.dataset.testid || e.className || e.tagName) };
  });
  expect(r).toEqual({ sideways: false, unnamed: [] });
}
