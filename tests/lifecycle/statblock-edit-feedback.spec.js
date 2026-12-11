import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gotoTool } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';

/**
 * BALANCE FEEDBACK WHERE THE GM EDITS, END TO END (plans/HANDOFF-edit-mode-feedback-2026-12-03.md, test category 5):
 * while editing, the strip, the line beside the field and the full check beside the sheet read one live result, not
 * the saved sheet; each offset jumps to its field; on a phone the full check is a layer that gives focus back. Verdicts
 * and levels only: no test reads the page's wording.
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const { withoutNote: tobias } = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-not-statted.json'), 'utf8'));
// PINNED (3 December): the sheets these tests read, as committed before the generator order's re-record
const PINNED = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-recorded-sheets.json'), 'utf8'));
const iress = PINNED.iress.sheet;

async function open(page, sheet, { phone = false } = {}) {
  await seedStorage(page, 'monsters', { Feedback: [sheet] });
  await gotoTool(page, 'statblock-generator', { premium: true });
  if (phone) await page.getByRole('button', { name: /Menu|Toggle menu/ }).first().evaluate((b) => b.click());
  await page.getByRole('button', { name: /Feedback/ }).click();
  await page.locator('.statblock-row__button', { hasText: sheet.name }).click();
  if (phone) await page.locator('.overlay').first().evaluate((e) => e.click()).catch(() => {});
}
const panelStat = (page, key) => page.getByTestId('sidebar-check').getByTestId(`check-${key}`).locator('[data-verdict]');

test.describe('Statblock Generator — balance feedback while editing', () => {
  for (const [ed, sheet] of [['2024', tobias], ['2014', iress]]) {
    test(`${ed}: one edit moves the strip, the field line and the full check together; the saved sheet stays as it was`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await open(page, sheet);
      await page.getByTestId('check-details-toggle').click();
      const saved = await page.getByTestId('badge-overall').getAttribute('data-level');
      expect(saved).not.toBe('unbalanced');

      await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
      await expect(page.getByTestId('check-line')).toHaveCount(0);
      await expect(page.getByTestId('check-strip')).toBeVisible();
      await expect(page.getByTestId('sidebar-check')).toBeVisible(); // the full check in the library's place
      await expect(page.getByTestId('strip-verdict')).toHaveAttribute('data-level', saved);

      const before = await page.getByLabel('Hit Points').inputValue();
      await page.getByLabel('Hit Points').fill('20');
      for (const el of [page.getByTestId('strip-hp'), page.getByTestId('field-line-hp'), panelStat(page, 'hp')]) await expect(el).toHaveAttribute('data-verdict', 'far-below');
      await expect(page.getByTestId('strip-verdict')).toHaveAttribute('data-level', 'unbalanced');
      await expect(page.getByTestId('sidebar-check').getByTestId('badge-overall')).toHaveAttribute('data-level', 'unbalanced');

      await page.getByLabel('Hit Points').fill(before);
      await expect(page.getByTestId('strip-verdict')).toHaveAttribute('data-level', saved);
      await expect(page.getByTestId('field-line-hp')).not.toHaveAttribute('data-verdict', 'far-below');
    });
  }

  test('2024: each offset puts focus on its field, from the strip and from the full check; Back to library returns it', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, tobias);
    await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await page.getByTestId('strip-hp').click();
    await expect(page.getByLabel('Hit Points')).toBeFocused();
    await page.getByTestId('strip-dpr').click();
    await expect(page.getByTestId('section-Actions')).toBeFocused(); // the stats read off the rows go to the Actions heading
    await page.getByTestId('check-jump-ac').click();
    await page.getByTestId('check-jump-dpr').click();
    await expect(page.getByTestId('section-Actions')).toBeFocused();
    await page.getByTestId('check-jump-ac').click();
    await expect(page.getByLabel('Armor Class')).toBeFocused();
    await page.getByTestId('sidebar-check-close').click();
    await expect(page.getByTestId('sidebar-check')).toHaveCount(0);
    await expect(page.getByRole('button', { name: /Feedback/ })).toBeVisible();
    await page.getByTestId('strip-details').click();
    await expect(page.getByTestId('sidebar-check')).toBeVisible();
  });

  test('phone: Details opens the full check as a layer; closing it gives focus back to Details', async ({ page }) => {
    await page.setViewportSize({ width: 400, height: 860 });
    await open(page, tobias, { phone: true });
    await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await expect(page.getByTestId('sidebar-check')).toHaveCount(0);
    await page.getByLabel('Hit Points').fill('20');
    await page.getByTestId('strip-details').click();
    await expect(page.getByTestId('check-layer')).toBeVisible();
    await expect(page.getByTestId('check-layer').getByTestId('check-hp').locator('[data-verdict]')).toHaveAttribute('data-verdict', 'far-below');
    await page.getByTestId('check-layer-close').click();
    await expect(page.getByTestId('check-layer')).toHaveCount(0);
    await expect(page.getByTestId('strip-details')).toBeFocused();
  });

  // THE DETAILS LINKS SAY WHAT THEY WILL DO (the owner, 9 December; scripts/smoke-evidence/HANDOFF-details-link-wording-report-2026-12-09.md):
  // state only, through open, close and open again; the word itself is not read
  // both editions: the page mounts the bar once per display format, and each mount passes the panel's state
  for (const [ed, sheet] of [['2024', tobias], ['2014', iress]]) test(`${ed}: the Details links follow what they open: viewing, then editing on a wide screen`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, sheet);
    const view = page.getByTestId('check-details-toggle');
    for (const [press, expanded] of [[false, 'false'], [true, 'true'], [true, 'false'], [true, 'true']]) {
      if (press) await view.click();
      await expect(view).toHaveAttribute('aria-expanded', expanded);
      await expect(page.locator('#sheet-bar-details')).toHaveCount(expanded === 'true' ? 1 : 0);
    }
    await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
    const edit = page.getByTestId('strip-details');
    for (const [press, expanded] of [[false, 'true'], [true, 'false'], [true, 'true']]) { // the panel opens with the editor
      if (press) await edit.click();
      await expect(edit).toHaveAttribute('aria-expanded', expanded);
      await expect(page.getByTestId('sidebar-check')).toHaveCount(expanded === 'true' ? 1 : 0);
    }
    await page.getByTestId('sidebar-check-close').click(); // the panel's own way out moves the link too
    await expect(edit).toHaveAttribute('aria-expanded', 'false');
  });
  test('phone: the edit-mode Details only ever opens the layer, and says so after it closes', async ({ page }) => {
    await page.setViewportSize({ width: 400, height: 860 });
    await open(page, tobias, { phone: true });
    await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await expect(page.getByTestId('strip-details')).toHaveAttribute('aria-expanded', 'false');
    await page.getByTestId('strip-details').click();
    await page.getByTestId('check-layer-close').click();
    await expect(page.getByTestId('check-layer')).toHaveCount(0);
    await expect(page.getByTestId('strip-details')).toHaveAttribute('aria-expanded', 'false');
  });
});

/**
 * ROUND TWO (plans/HANDOFF-edit-mode-round-two-2026-12-03.md, test categories 1, 3, 6 and 7): the full check fits the
 * side panel without scrolling, no number field takes a negative, a CR change re-judges the sheet and changes back
 * exactly, and the strip is one row. Values, verdicts and layout only.
 */
const dragon = PINNED.dragon.sheet; // 2024 CR 9, a breath weapon in its best three
const stored = (page, name) => page.evaluate((n) => Object.values(JSON.parse(localStorage.getItem('monsters') || '{}')).flat().find((m) => m.name === n), name);
// the CR dropdown's option for a CR: its value is the CR on a 2024 sheet and "9 (5,000 XP)" on a 2014 sheet
const pickCr = (page, cr) => page.getByTestId('edit-cr').locator('select').evaluate((sel, c) => {
  sel.value = [...sel.options].find((o) => o.value === c || o.value.startsWith(`${c} (`)).value;
  sel.dispatchEvent(new Event('change'));
}, cr);
const rect = (loc) => loc.evaluate((el) => { const b = el.getBoundingClientRect(); return { top: b.top, bottom: b.bottom, left: b.left, right: b.right, height: b.height }; });

test.describe('Statblock Generator — edit mode, round two', () => {
  for (const [w, h] of [[1440, 900], [1280, 720]]) {
    test(`the full check fits the side panel at ${w} × ${h}: three verdicts, five rows, an arithmetic error and the damage working`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await open(page, dragon);
      await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
      await page.getByLabel('Hit Points', { exact: true }).fill('20'); // an arithmetic error, and a far-out row with its note
      const panel = page.getByTestId('sidebar-check');
      await expect(panel.getByTestId('check-arithmetic')).toHaveCount(1);
      await expect(panel.getByTestId('damage-working')).toBeVisible();
      const scroll = await panel.locator('.sidebar-check__body').evaluate((el) => el.scrollHeight - el.clientHeight);
      expect(scroll).toBeLessThanOrEqual(0);
      for (const id of ['badge-overall', 'badge-defense', 'badge-offense', 'check-hp', 'check-ac', 'check-atk', 'check-dc', 'check-dpr', 'damage-working', 'check-arithmetic']) {
        expect([id, (await rect(panel.getByTestId(id))).bottom <= h]).toEqual([id, true]);
      }
    });
  }

  test('2024: a negative armor class or hit points never reaches the live check or the saved sheet, and a minus is refused at the keyboard', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, tobias);
    await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await page.getByTestId('edit-ac').fill('-5');
    await expect(page.getByTestId('sidebar-check').getByTestId('check-ac')).toHaveAttribute('data-value', '1');
    await page.getByTestId('edit-ac').blur();
    await expect(page.getByTestId('edit-ac')).toHaveValue('1');
    await page.getByTestId('edit-ac').fill('');
    await page.getByTestId('edit-ac').pressSequentially('-7');
    await expect(page.getByTestId('edit-ac')).toHaveValue('7');
    await page.getByTestId('edit-hp').fill('-20');
    await expect(page.getByTestId('sidebar-check').getByTestId('check-hp')).toHaveAttribute('data-value', '1');
    await page.getByTestId('bar-save-edit').click();
    const m = await stored(page, tobias.name);
    expect([m.ac, m.hp]).toEqual([7, 1]);
  });

  test('2014: the leading number of armor class and hit points holds at 1; a minus inside the dice is the GM\'s', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, iress);
    await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await page.getByTestId('edit-ac').fill('-5 (splint)');
    await expect(page.getByTestId('edit-ac')).toHaveValue('1 (splint)');
    await page.getByTestId('edit-hp-line').fill('-3 (15d8 - 3)');
    await expect(page.getByTestId('edit-hp-line')).toHaveValue('1 (15d8 - 3)');
    await expect(page.getByTestId('sidebar-check').getByTestId('check-hp')).toHaveAttribute('data-value', '1');
    await page.getByTestId('bar-save-edit').click();
    const m = await stored(page, iress.name);
    expect([m.armor_class, m.hit_points]).toEqual(['1 (splint)', '1 (15d8 - 3)']);
  });

  for (const [ed, sheet, from, to] of [['2024', tobias, '5', '13'], ['2014', iress, '9', '1/2']]) {
    test(`${ed}: a CR change re-judges the sheet at once, says what moved, and changing back returns every row as it was`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await open(page, sheet);
      await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
      // every row as it stands: an ordinary row's text box, an attack row's sentence (the attack form order)
      const rows = () => page.evaluate(() => [...document.querySelectorAll('[data-testid="sheet-editor"] textarea, [data-testid="sheet-editor"] [data-row-sentence]')].map((e) => e.value ?? e.textContent));
      const before = await rows();
      const typical = await page.getByTestId('sidebar-check').getByTestId('check-hp').getAttribute('data-typical');
      await expect(page.getByTestId('strip-verdict')).toHaveAttribute('data-cr', from);
      await pickCr(page, to);
      await expect(page.getByTestId('strip-verdict')).toHaveAttribute('data-cr', to);
      await expect(page.getByTestId('sidebar-check').getByTestId('check-hp')).not.toHaveAttribute('data-typical', typical);
      await expect(page.locator('.toast')).toHaveCount(1);
      expect(await rows()).not.toEqual(before);
      await pickCr(page, from);
      await expect(page.getByTestId('strip-verdict')).toHaveAttribute('data-cr', from);
      await expect(page.locator('.toast')).toHaveCount(1); // one toast at a time while the GM flips CR
      expect(await rows()).toEqual(before);
    });
  }

  for (const w of [1440, 1280]) {
    test(`the strip is one row at ${w} px with the side panel open: Save on its line, six cells side by side`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: 800 });
      await open(page, tobias);
      await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
      await expect(page.getByTestId('sidebar-check')).toBeVisible();
      await page.getByLabel('Hit Points', { exact: true }).fill('20');
      await expect(page.getByTestId('strip-hp')).toHaveAttribute('data-verdict', 'far-below');
      const strip = await rect(page.getByTestId('check-strip'));
      const save = await rect(page.getByTestId('bar-save-edit'));
      expect(save.top >= strip.top && save.bottom <= strip.bottom).toBe(true);
      expect((await rect(page.getByTestId('sheet-bar'))).height).toBeLessThan(80);
      await expect(page.getByTestId('bar-use-in-encounter')).toHaveCount(0);
      await expect(page.getByTestId('bar-export')).toHaveCount(0);
      const cells = [];
      for (const id of ['strip-verdict', 'strip-hp', 'strip-ac', 'strip-atk', 'strip-dc', 'strip-dpr']) cells.push(await rect(page.getByTestId(id)));
      for (let i = 1; i < cells.length; i += 1) expect(cells[i].left).toBeGreaterThanOrEqual(cells[i - 1].right - 1);
      for (const c of cells) expect(Math.abs(c.top - cells[0].top)).toBeLessThan(2);
    });
  }

  test('phone: the strip holds its height before and after an edit', async ({ page }) => {
    await page.setViewportSize({ width: 400, height: 860 });
    await open(page, tobias, { phone: true });
    await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
    const before = (await rect(page.getByTestId('check-strip'))).height;
    await page.getByLabel('Hit Points', { exact: true }).fill('20');
    await expect(page.getByTestId('strip-hp')).toHaveAttribute('data-verdict', 'far-below');
    expect((await rect(page.getByTestId('check-strip'))).height).toBe(before);
  });
});

/**
 * THE CASTER CAVEAT AND THE NOTES UNDER FIELDS (scripts/smoke-evidence/HANDOFF-caster-damage-caveat-report-2026-12-03.md): a caster raised
 * several CRs keeps an Offense level and every damage reading carries the flag; the armor class and hit point notes sit
 * under their inputs, on the input's left edge. Data and layout only.
 */
const srd2024 = JSON.parse(fs.readFileSync(path.join(here, '../../src/data/srd52-monsters.json'), 'utf8'));
const deva = { ...(Array.isArray(srd2024) ? srd2024 : Object.values(srd2024)).find((m) => m.name === 'Deva'), format: '2024' }; // CR 10, spells not priced

test.describe('Statblock Generator — the caster caveat and the notes under fields', () => {
  test('a caster raised from CR 10 to CR 18 keeps an Offense level, and the damage reading is flagged in the table and the strip', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, deva);
    await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await pickCr(page, '18');
    await expect(page.getByTestId('strip-verdict')).toHaveAttribute('data-cr', '18');
    const panel = page.getByTestId('sidebar-check');
    expect(await panel.getByTestId('badge-offense').getAttribute('data-level')).not.toBe('unknown');
    await expect(panel.getByTestId('check-dpr')).toHaveAttribute('data-spells-not-counted', 'true');
    await expect(panel.getByTestId('spells-not-counted')).toBeVisible();
    await expect(page.getByTestId('strip-dpr')).toHaveAttribute('data-spells-not-counted', 'true');
    await expect(page.getByTestId('actions-line')).toHaveCount(0); // the sheet editor repeats none of it (6 December)
    await pickCr(page, '10');
    await expect(panel.getByTestId('check-dpr')).not.toHaveAttribute('data-spells-not-counted', 'true');
  });
  for (const [ed, sheet, hp] of [['2024', tobias, 'edit-hp'], ['2014', iress, 'edit-hp-line']]) {
    test(`${ed}: the armor class and hit point notes sit under their inputs, on the input's left edge`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await open(page, sheet);
      await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
      for (const [input, note] of [['edit-ac', 'field-line-ac'], [hp, 'field-line-hp']]) {
        await expect(page.getByTestId(note)).toBeVisible();
        // both boxes in ONE read, retried until the layout settles: two separate reads straddled a reflow as edit
        // mode opened and failed about one run in two under load (found in review, 3 December)
        await expect.poll(() => page.evaluate(([a, b]) => {
          const i = document.querySelector(`[data-testid="${a}"]`).getBoundingClientRect();
          const n = document.querySelector(`[data-testid="${b}"]`).getBoundingClientRect();
          return [n.top >= i.bottom - 1, Math.abs(n.left - i.left) <= 1];
        }, [input, note]), { message: note }).toEqual([true, true]);
      }
    });
  }
});


// THE ROW NOTES IN PLAIN WORDS (scripts/smoke-evidence/HANDOFF-row-notes-plain-words-report-2026-12-03.md): a note line
// says its piece in a sentence; nothing on it is a button or a link. The damage sum shows once, in the Balance check
// panel (the sheet editor, 6 December: the block under Actions that repeated it is gone)
test.describe('Statblock Generator — the row notes', () => {
  for (const [ed, sheet] of [['2024', tobias], ['2014', iress]]) {
    test(`${ed}: no note line holds a button or a link, and the panel shows the damage sum`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await open(page, sheet);
      await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
      const lines = page.locator('[data-testid^="row-tags-"]');
      expect(await lines.count()).toBeGreaterThan(1);
      expect(await lines.locator('button, a, [role="button"], [tabindex]').count()).toBe(0);
      await expect(page.getByTestId('sidebar-check').getByTestId('damage-working')).toBeVisible();
      await expect(page.getByTestId('actions-line')).toHaveCount(0);
    });
  }
});
