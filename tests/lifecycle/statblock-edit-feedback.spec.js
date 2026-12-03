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
const REC = path.join(here, '../../src/tools/statblock-generator/reskin/__tests__/fixtures/recordings/gm40-2026-11-25');
const iress = JSON.parse(fs.readFileSync(path.join(REC, fs.readdirSync(REC).find((f) => f.startsWith('23-'))), 'utf8')).sheet;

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

      await page.getByTestId('edit-statblock').click();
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
    await page.getByTestId('edit-statblock').click();
    await page.getByTestId('strip-hp').click();
    await expect(page.getByLabel('Hit Points')).toBeFocused();
    await page.getByTestId('strip-dpr').click();
    await expect(page.getByTestId('actions-line')).toBeFocused();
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
    await page.getByTestId('edit-statblock').click();
    await expect(page.getByTestId('sidebar-check')).toHaveCount(0);
    await page.getByLabel('Hit Points').fill('20');
    await page.getByTestId('strip-details').click();
    await expect(page.getByTestId('check-layer')).toBeVisible();
    await expect(page.getByTestId('check-layer').getByTestId('check-hp').locator('[data-verdict]')).toHaveAttribute('data-verdict', 'far-below');
    await page.getByTestId('check-layer-close').click();
    await expect(page.getByTestId('check-layer')).toHaveCount(0);
    await expect(page.getByTestId('strip-details')).toBeFocused();
  });
});
