/**
 * A PASTE SHOWS ITS STAT BLOCK (plans/HANDOFF-paste-shows-the-statblock-order-2026-12-28.md, proof 2). The paste is read
 * as it is typed, so the preview sees every half-finished text: the screen must mount and update with no error at every
 * line a paste could be cut after.
 */
import fs from 'node:fs';
import path from 'node:path';
import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import PasteStart from '../PasteStart.vue';
import MonsterPreview from '../MonsterPreview.vue';

const ROOT = path.resolve(__dirname, '../../../..');
const FIXTURES = [
  ...['tranquil-monk.md', 'yellow-emu.md', 'overly-prepared-wizard.md', 'archfey.md'].map((f) => path.join(ROOT, 'tools/statblock-generator/format-2024/__tests__/fixtures/homebrew', f)),
  path.join(ROOT, 'tools/statblock-converter/__tests__/fixtures/roll20-tarrasque-2026-12-28.txt'),
];

let errors;
beforeAll(() => { global.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} }; });
beforeEach(() => {
  errors = [];
  jest.spyOn(console, 'error').mockImplementation((...a) => errors.push(String(a[0]?.message ?? a[0]).slice(0, 160)));
  jest.spyOn(console, 'warn').mockImplementation((...a) => { if (/Unhandled error|error during/i.test(String(a[0]))) errors.push(String(a[0]).slice(0, 160)); });
  jest.spyOn(console, 'log').mockImplementation(() => {});
});
afterEach(() => jest.restoreAllMocks());

const mountPaste = () => mount(PasteStart, { global: { config: { errorHandler: (e) => errors.push(`handler: ${String(e?.message ?? e).slice(0, 160)}`) } } });

describe('half a paste never breaks the screen', () => {
  test.each(FIXTURES.map((f) => [path.basename(f), f]))('%s, cut after every line', async (_, file) => {
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    const w = mountPaste();
    const box = w.find('textarea');
    let cards = 0; let none = 0;
    for (let i = 1; i <= lines.length; i += 1) {
      await box.setValue(lines.slice(0, i).join('\n'));
      await nextTick();
      if (w.find('[data-testid="preview-card"]').exists()) cards += 1; else none += 1;
    }
    expect(errors).toEqual([]);
    expect(cards).toBeGreaterThan(0); // the whole paste draws its card
    expect(w.find('[data-testid="preview-card"]').exists()).toBe(true);
    expect([cards + none]).toEqual([lines.length]);
    w.unmount();
  }, 60000);
});

describe('the buttons say what they do', () => {
  const read = (f) => fs.readFileSync(f, 'utf8');
  test('a paste read in full: "Save to my library" first, then "Save and edit"; each emits its mode', async () => {
    const w = mountPaste();
    await w.find('textarea').setValue(read(FIXTURES[3])); // the archfey: read in full
    await nextTick();
    const [first, second] = w.findAll('.paste__actions button');
    expect([first.text(), second.text()]).toEqual(['Save to my library', 'Save and edit']);
    await w.find('[data-testid="paste-open"]').trigger('click');
    await w.find('[data-testid="paste-edit"]').trigger('click');
    expect(w.emitted('open').map(([e]) => e.mode)).toEqual(['view', 'edit']);
  });
  test('a paste with something not read: "Save and fill it in" first, and it opens the editor', async () => {
    const w = mountPaste();
    const partial = 'Gloomwing\nMedium beast, unaligned\nArmor Class 13\nSpeed 30 ft.\nActions\nBite. Melee Weapon Attack: +4 to hit, reach 5 ft., one target. Hit: 6 (1d8 + 2) piercing damage.';
    await w.find('textarea').setValue(partial);
    await nextTick();
    const [first, second] = w.findAll('.paste__actions button');
    expect([first.text(), second.text()]).toEqual(['Save and fill it in', 'Save to my library']);
    expect(first.attributes('data-testid')).toBe('paste-edit');
  });
  test('the box is nine rows until the text reads as a monster, then four', async () => {
    const w = mountPaste();
    expect(w.find('textarea').attributes('rows')).toBe('9');
    await w.find('textarea').setValue('Arm'); // a first word reads as a name, not yet a monster
    expect(w.find('textarea').attributes('rows')).toBe('9');
    expect(w.find('[data-testid="monster-preview"]').exists()).toBe(false);
    await w.find('textarea').setValue(read(FIXTURES[3]));
    await nextTick();
    expect(w.find('textarea').attributes('rows')).toBe('4');
  });
});

describe('the preview draws a card only when the sheet can be drawn', () => {
  // a sheet can arrive with its scores missing: a hand-written share link, a paste cut short in another layout
  test('a 2024 sheet with no ability scores shows its check, no card, and no error', async () => {
    const sheet = { name: 'Halfling Thing', format: '2024', ac: 12, hp: 20, cr: 1, cr_str: '1', sections: { Actions: [{ name: 'Bite', text: '*Melee Attack Roll:* +3, reach 5 ft. 5 (1d6 + 2) Piercing damage.' }] } };
    const w = mount(MonsterPreview, { props: { sheet }, global: { config: { errorHandler: (e) => errors.push(`handler: ${String(e?.message ?? e).slice(0, 160)}`) } } });
    await nextTick();
    expect(errors).toEqual([]);
    expect(w.find('[data-testid="preview-card"]').exists()).toBe(false);
    expect(w.find('[data-testid="preview-check"]').exists()).toBe(true);
  });
  test('with its six scores, the same sheet draws its card', async () => {
    const sheet = { name: 'Halfling Thing', format: '2024', ac: 12, hp: 20, cr: 1, cr_str: '1', stats: { STR: 10, DEX: 14, CON: 12, INT: 8, WIS: 10, CHA: 8 }, sections: { Actions: [{ name: 'Bite', text: '*Melee Attack Roll:* +3, reach 5 ft. 5 (1d6 + 2) Piercing damage.' }] } };
    const w = mount(MonsterPreview, { props: { sheet } });
    await nextTick();
    expect(w.find('[data-testid="preview-card"]').text()).toContain('Halfling Thing');
  });
});

describe('what a paste did not give shows as nothing, never as "null"', () => {
  test('a 2014 paste with no hit points and no CR: its card has no "null"', async () => {
    const w = mountPaste();
    await w.find('textarea').setValue('Gloomwing\nMedium beast, unaligned\nArmor Class 13\nSpeed 30 ft.\nActions\nBite. Melee Weapon Attack: +4 to hit, reach 5 ft., one target. Hit: 6 (1d8 + 2) piercing damage.');
    await nextTick();
    const card = w.find('[data-testid="preview-card"]');
    expect(card.text()).toContain('Gloomwing');
    expect(card.text()).not.toMatch(/null|undefined|NaN/);
  });
  test('the same paste cut after every line, in either edition\'s fixtures: no card ever shows "null"', async () => {
    for (const file of FIXTURES) {
      const lines = fs.readFileSync(file, 'utf8').split('\n');
      const w = mountPaste();
      for (let i = 1; i <= lines.length; i += 1) {
        await w.find('textarea').setValue(lines.slice(0, i).join('\n'));
        await nextTick();
        const card = w.find('[data-testid="preview-card"]');
        if (card.exists()) expect([path.basename(file), i, /\bnull\b|undefined|NaN/.test(card.text())]).toEqual([path.basename(file), i, false]);
      }
      w.unmount();
    }
  }, 60000);
});

describe('text that leaves the reader nothing (Fable\'s audit, 29 December)', () => {
  // the first line of our own Homebrewery export, alone: the reader's result had no `unread` list and the screen threw
  test('"{{monster,frame" alone: the screen shows what could not be read, and no error', async () => {
    const w = mountPaste();
    await w.find('textarea').setValue('{{monster,frame');
    await nextTick();
    expect(errors).toEqual([]);
    expect(w.find('[data-testid="paste-missing"]').exists()).toBe(true);
    expect(w.find('[data-testid="monster-preview"]').exists()).toBe(false);
  });
});
