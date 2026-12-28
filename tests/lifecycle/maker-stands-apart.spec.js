import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gotoTool, showMakerTemplates, switchTool } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';

/**
 * THE MAKER STANDS APART FROM THE AI TOOLS (plans/HANDOFF-maker-stands-apart-order-2026-12-13.md). On the maker's page:
 * no tool menu, no "Use in encounter", no "Create NPC", on a template's sheet and on a generated sheet opened there. On
 * the generator's page: all three, a menu that does not list the maker, and one link that opens the maker.
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const pitfiend = JSON.parse(fs.readFileSync(path.join(here, '../fixtures/statblock-recorded-sheets.json'), 'utf8')).pitfiend.sheet;
const nothingLeads = async (page) => {
  await expect(page.locator('#tool-select')).toHaveCount(0);
  await expect(page.getByTestId('bar-use-in-encounter')).toHaveCount(0);
  await expect(page.getByTestId('card-create-npc')).toHaveCount(0);
};

test.describe('The maker stands apart from the AI tools', () => {
  test('the maker: no tool menu, no "Use in encounter" or "Create NPC" on a template\'s sheet or a generated one', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await seedStorage(page, 'monsters', { Fiends: [pitfiend] });
    await gotoTool(page, 'statblock-maker'); await showMakerTemplates(page);
    await expect(page.getByTestId('template-catalog')).toBeVisible();
    await expect(page.locator('#tool-select')).toHaveCount(0);
    await page.getByTestId('template-open-brute-grappler').click();
    await page.getByTestId('edit-name').fill('Bog Maw');
    await page.getByTestId('bar-save-edit').click();
    await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
    await nothingLeads(page);
    // a generated sheet from the shared library, opened on the maker
    await page.getByRole('button', { name: /Fiends/ }).click();
    await page.locator('.statblock-row__button', { hasText: pitfiend.name }).click();
    await expect(page.getByTestId('sheet-bar')).toBeVisible();
    await nothingLeads(page);
    await expect(page.getByTestId('maker-landing')).toHaveCount(0);
  });

  test('the generator: the menu, "Use in encounter" and "Create NPC" are there, the menu does not list the maker, and its link opens the maker', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await seedStorage(page, 'monsters', { Fiends: [pitfiend] });
    await gotoTool(page, 'statblock-generator', { premium: true });
    await expect(page.locator('#tool-select')).toBeVisible();
    const options = await page.locator('#tool-select option').evaluateAll((els) => els.map((e) => e.value));
    expect(options).not.toContain('statblock-maker');
    await page.getByRole('button', { name: /Fiends/ }).click();
    await page.locator('.statblock-row__button', { hasText: pitfiend.name }).click();
    await expect(page.getByTestId('bar-use-in-encounter')).toBeVisible();
    await expect(page.getByTestId('card-create-npc')).toBeVisible();
    // the link is on the first screen
    await switchTool(page, 'statblock-generator', { premium: true });
    await page.getByTestId('maker-link').getByRole('link').click();
    await expect(page.getByTestId('paste-start')).toBeVisible(); // the maker opens on the paste card (27 December)
  });

  test('at phone width: the maker shows no tool menu in the bottom bar, its Menu button still opens the library; the generator keeps its menu', async ({ page }) => {
    await page.setViewportSize({ width: 400, height: 860 });
    await seedStorage(page, 'monsters', { Fiends: [pitfiend] });
    await gotoTool(page, 'statblock-maker');
    await expect(page.getByTestId('maker-landing')).toBeVisible();
    await expect(page.getByTestId('phone-tool-select')).toHaveCount(0);
    await expect(page.locator('select:visible').filter({ has: page.locator('option[value="statblock-generator"]') })).toHaveCount(0);
    const fiends = page.getByRole('button', { name: /Fiends/ });
    await expect(fiends).not.toBeInViewport();
    // the dev page switcher's button sits over the bar's corner in dev only; production has no switcher
    await page.addStyleTag({ content: '.dev-switcher { display: none !important; }' });
    await page.getByTestId('phone-menu-button').click();
    await expect(fiends).toBeInViewport();
    // the generator, at the same width, keeps its menu
    await switchTool(page, 'statblock-generator', { premium: true });
    await expect(page.getByTestId('phone-tool-select')).toBeVisible();
  });

  test('the maker\'s first screen has no link to the generator', async ({ page }) => {
    await gotoTool(page, 'statblock-maker');
    await expect(page.getByTestId('maker-landing')).toBeVisible();
    await expect(page.getByTestId('maker-landing').getByRole('link')).toHaveCount(0);
  });
});
