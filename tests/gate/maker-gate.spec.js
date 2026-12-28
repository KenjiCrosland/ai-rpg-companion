import { test, expect } from '@playwright/test';
import { switchTool, showMakerTemplates } from '../helpers/page-nav.js';
import { seedStorage } from '../helpers/storage.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  GATE, noAi, openMaker, startBlank, saveEdit, openEditor, selectSheet, listedCr, setScore, setCr, pick, addAttack, addSaveAction, addRow,
  addMultiattack, addChip, renameRow, editRowText, removeRow, exported, expectBalanceRead, moveToNewFolder, deleteSelected, pasteBlock, addSpell, useAttackAsLegendary, phoneSound,
  stored, rowsIn, rowNamed, textOf, toHitIn, dcIn, mod, pbAt, signed, library, sheetsOf,
} from './gate-helpers.js';

/**
 * THE MAKER'S RELEASE GATE (plans/HANDOFF-maker-release-gate-order-2026-12-14.md, section 2). Ten long journeys a GM
 * could follow by hand; run by `npm run test:e2e:gate`, never by the regular suites. Each step reads the stored sheet
 * and the controls, and checks rules numbers it works out itself.
 */
const guard = noAi(test);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const fixture = (f) => fs.readFileSync(path.join(HERE, '../fixtures/gate', f), 'utf8');
const PINNED = JSON.parse(fs.readFileSync(path.join(HERE, '../fixtures/statblock-recorded-sheets.json'), 'utf8'));
const SRD = JSON.parse(fs.readFileSync(path.join(HERE, '../../src/data/srd52-monsters.json'), 'utf8'));
const skill = (line, name) => Number(new RegExp(`${name}\\s*([+-]\\d+)`).exec(String(line))?.[1]);
const passive = (senses) => Number(/passive perception\s+(\d+)/i.exec(String(senses))?.[1]);

test.describe('Maker release gate', () => {
  test('G1. blank 2024: a whole monster built by hand, changed, cut down, exported, renamed, moved and deleted', GATE, async ({ page, context }) => {
    test.setTimeout(120_000);
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const NAME = 'Gate Marsh Brute';
    const S = { STR: 16, DEX: 14, CON: 15, INT: 6, WIS: 12, CHA: 7 };
    await openMaker(page);
    await guard.markQuota(page);

    await test.step('1. start blank; name, kind, AC, HP, scores, CR 3: the library lists CR 3', async () => {
      await startBlank(page, '2024');
      await page.getByTestId('edit-name').fill(NAME);
      await page.getByTestId('edit-size').fill('Large');
      await page.getByTestId('edit-type').fill('Monstrosity');
      await page.getByTestId('edit-ac').fill('14');
      await page.getByTestId('edit-hp').fill('60');
      await page.getByTestId('edit-hp-formula').fill('8d10 + 16'); // Large, CON 15: 8 × 5.5 + 16
      for (const [k, v] of Object.entries(S)) await setScore(page, k, v);
      await setCr(page, '3');
    });

    await test.step('2. create every kind of line', async () => {
      await addRow(page, 'Traits', 'Bog Stench', 'The air around it reeks of rot.');
      await addAttack(page, { name: 'Maw', kind: 'melee', ability: 'STR', n: 2, die: 8, type: 'Piercing', reach: 10 });
      await addAttack(page, { name: 'Spine Volley', kind: 'ranged', ability: 'DEX', n: 1, die: 6, type: 'Piercing', range: 60 });
      await addSaveAction(page, { name: 'Bile Spray', often: 'Recharge 5-6', ability: 'CON', dcOn: 'CON', n: 3, die: 6, type: 'Acid', size: 15 });
      await addMultiattack(page, [['Maw', 2], ['Spine Volley', 1]]);
      await addRow(page, 'Bonus Actions', 'Sink', 'It submerges in mud, ending its turn hidden.');
      await addRow(page, 'Reactions', 'Mire Lash', 'When a creature it can see ends its turn adjacent, the creature sinks into mud.');
      await pick(page, 'skills', 'ath');
      await pick(page, 'skills', 'per');
      await page.getByTestId('skill-expertise-0').click(); // Athletics, twice PB
      await pick(page, 'skills', "Herbalism Kit +3"); // a tool, typed as free text
      await pick(page, 'senses', 'da');
      await page.getByTestId('pick-senses-more-0').click(); // 60 to 90
      await pick(page, 'speed', 'fly');
      await page.getByTestId('speed-hover-1').click();
      await page.getByTestId('save-prof-CON').click();
      await page.getByTestId('edit-languages').fill('Common, Primordial');
      await addChip(page, 'resistances', 'Poison');
      await addChip(page, 'immunities', 'Acid');
    });

    const checkStored = async (cr) => {
      const m = await stored(page, NAME);
      const pb = pbAt(cr);
      const actions = rowsIn(m, 'Actions').map((r) => r.name);
      expect(new Set(actions).size).toBe(actions.length); // every row once
      expect(toHitIn(rowNamed(m, 'Actions', 'Maw'))).toBe(mod(m.stats.STR) + pb);
      expect(toHitIn(rowNamed(m, 'Actions', 'Spine Volley'))).toBe(mod(m.stats.DEX) + pb);
      expect(dcIn(rowsIn(m, 'Actions').find((r) => r.name.startsWith('Bile Spray')))).toBe(8 + pb + mod(m.stats.CON));
      expect(skill(m.skills, 'Athletics')).toBe(mod(m.stats.STR) + 2 * pb);
      expect(skill(m.skills, 'Perception')).toBe(mod(m.stats.WIS) + pb);
      expect(passive(m.senses)).toBe(10 + mod(m.stats.WIS) + pb);
      expect(m.saves.CON).toBe(mod(m.stats.CON) + pb);
      return m;
    };

    await test.step('3. save: every row once, in its section; the to-hits, the DC, the skills and the CON save are the rules numbers', async () => {
      await saveEdit(page);
      const m = await checkStored(3);
      expect([m.cr, await listedCr(page, NAME)]).toEqual([3, '3']);
      expect(rowsIn(m, 'Traits').map((r) => r.name)).toEqual(['Bog Stench']);
      expect(rowsIn(m, 'Bonus Actions').map((r) => r.name)).toEqual(['Sink']);
      expect(rowsIn(m, 'Reactions').map((r) => r.name)).toEqual(['Mire Lash']);
      expect(rowsIn(m, 'Actions')[0].name).toBe('Multiattack');
      expect(textOf(rowsIn(m, 'Actions')[0])).toMatch(/Maw/);
      expect(textOf(rowsIn(m, 'Actions')[0])).toMatch(/Spine Volley/);
      expect([m.speed, m.senses.split(';')[0], m.resistances, m.immunities, m.languages])
        .toEqual(['30 ft., Fly 80 ft. (hover)', 'darkvision 90 ft.', 'Poison', 'Acid', 'Common, Primordial']);
      expect(m.skills).toMatch(/Herbalism Kit \+3/);
    });

    await test.step('4. reload: the same', async () => {
      await page.reload();
      await selectSheet(page, NAME);
      await checkStored(3);
      expect(await listedCr(page, NAME)).toBe('3');
    });

    await test.step('5. change: STR and WIS up 4, CR 3 to 7, an attack renamed, the save action\'s damage and recharge', async () => {
      await openEditor(page);
      await setScore(page, 'STR', 20);
      await setScore(page, 'WIS', 16);
      await setCr(page, '7');
      await renameRow(page, 'Actions', 'Maw', 'Bog Maw');
      await editRowText(page, 'Actions', 'Bile Spray (Recharge 5-6)', (t) => t.replace('10 (3d6)', '14 (4d6)'));
      await renameRow(page, 'Actions', 'Bile Spray (Recharge 5-6)', 'Bile Spray (Recharge 6)');
      await saveEdit(page);
      const m = await stored(page, NAME);
      const pb = pbAt(7);
      expect([m.cr, m.pb, await listedCr(page, NAME)]).toEqual([7, pb, '7']);
      expect(toHitIn(rowNamed(m, 'Actions', 'Bog Maw'))).toBe(mod(20) + pb);
      // the damage follows STR too: 2d8 plus the new modifier, averaged (2d8 averages 9)
      expect(/(\d+) \(2d8 \+ (\d+)\)/.exec(textOf(rowNamed(m, 'Actions', 'Bog Maw')))?.slice(1).map(Number)).toEqual([9 + mod(20), mod(20)]);
      expect(toHitIn(rowNamed(m, 'Actions', 'Spine Volley'))).toBe(mod(14) + pb);
      const bile = rowNamed(m, 'Actions', 'Bile Spray (Recharge 6)');
      expect([dcIn(bile), /14 \(4d6\)/.test(textOf(bile))]).toEqual([8 + pb + mod(15), true]);
      expect([skill(m.skills, 'Athletics'), skill(m.skills, 'Perception'), passive(m.senses)]).toEqual([mod(20) + 2 * pb, mod(16) + pb, 10 + mod(16) + pb]);
      expect(textOf(rowsIn(m, 'Actions')[0])).toMatch(/Bog Maw/); // the Multiattack follows the rename
    });

    await test.step('6. delete: an attack the Multiattack names (it asks, then takes it out), the reaction, the resistance, then the Multiattack', async () => {
      await openEditor(page);
      await removeRow(page, 'Actions', 'Spine Volley');
      await expect(page.getByRole('dialog')).toBeVisible(); // pinned 15 Dec: removing an attack the Multiattack uses asks first
      await page.getByRole('dialog').getByRole('button', { name: 'Remove' }).click();
      await expect(page.getByTestId('ma-row')).not.toContainText('Spine Volley');
      await expect(page.getByTestId('ma-row')).toContainText('Bog Maw');
      await removeRow(page, 'Reactions', 'Mire Lash');
      await page.getByTestId('chips-resistances').getByRole('button', { name: 'Remove Poison' }).click();
      await page.getByTestId('ma-remove').click();
      if (await page.getByRole('dialog').isVisible().catch(() => false)) await page.getByRole('dialog').getByRole('button', { name: /Remove/ }).click();
      await expect(page.getByTestId('ma-row')).toHaveCount(0);
    });

    await test.step('7. save, reload, read; the three exports carry the name, the CR, the hit points and an attack; the balance check reads the sheet', async () => {
      await saveEdit(page);
      await page.reload();
      await selectSheet(page, NAME);
      const m = await stored(page, NAME);
      expect(rowsIn(m, 'Actions').map((r) => r.name)).toEqual(['Bog Maw', 'Bile Spray (Recharge 6)']);
      expect([rowsIn(m, 'Reactions').length, m.resistances ?? '', m.immunities]).toEqual([0, '', 'Acid']);
      for (const key of ['markdown', 'foundry', 'improved-initiative']) {
        const out = await exported(page, key);
        expect(out).toContain(NAME);
        expect(out).toContain('Bog Maw');
        // the hit points with their dice, in each format's own words
        expect(out).toMatch({ markdown: /60 \(8d10 \+ 16\)/, foundry: /Hit Points 60 \(8d10 \+ 16\)/, 'improved-initiative': /"HP":\{"Value":60,"Notes":"8d10 \+ 16"\}/ }[key]);
        // the CR, in each format's own words
        const cr = { markdown: /\bCR\b[^\n]*?\b7 \(XP 2,900/, foundry: /Challenge 7 \(2,900 XP\)/, 'improved-initiative': /"Challenge":"7"/ }[key];
        expect(out).toMatch(cr);
      }
      await expectBalanceRead(page);
    });

    await test.step('8. renamed, moved to a new folder, deleted: the library is empty', async () => {
      const RENAMED = `${NAME} the Drowned`;
      await openEditor(page);
      await page.getByTestId('edit-name').fill(RENAMED);
      await saveEdit(page);
      await moveToNewFolder(page, 'Gate Swamp');
      let lib = await library(page);
      expect((lib['Gate Swamp'] ?? []).map((m) => m.name)).toEqual([RENAMED]);
      await deleteSelected(page);
      await expect.poll(async () => sheetsOf(await library(page)).length).toBe(0);
      lib = await library(page);
      // pinned 15 Dec: the emptied folder goes; Uncategorized stays, empty
      expect(Object.fromEntries(Object.entries(lib).filter(([, v]) => Array.isArray(v)).map(([k, v]) => [k, v.length]))).toEqual({ Uncategorized: 0 });
    });
  });

  test('G2. blank 2014: the same kinds of line in 2014 rules; saving throws by their checkboxes; picked lines in 2014 words', GATE, async ({ page, context }) => {
    test.setTimeout(120_000);
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const NAME = 'Gate Old Bog Hag';
    await openMaker(page);
    await guard.markQuota(page);

    await test.step('1. start blank 2014; name, AC, scores, CR 2', async () => {
      await startBlank(page, '2014');
      await page.getByTestId('edit-name').fill(NAME);
      await page.getByTestId('edit-ac').fill('15 (natural armor)');
      for (const [k, v] of Object.entries({ STR: 14, DEX: 12, CON: 14, INT: 13, WIS: 14, CHA: 16 })) await setScore(page, k, v);
      await setCr(page, '2 (450 XP)');
    });

    await test.step('2. saving throws by their checkboxes: CON and WIS ticked, WIS let go and ticked again', async () => {
      const pb = pbAt(2);
      for (const k of ['CON', 'WIS', 'WIS', 'WIS']) await page.getByTestId(`save-prof-${k}`).click();
      await expect(page.getByTestId('save-prof-CON').getByRole('checkbox')).toBeChecked();
      await expect(page.getByTestId('save-prof-WIS').getByRole('checkbox')).toBeChecked();
      await expect(page.getByTestId('save-prof-DEX').getByRole('checkbox')).not.toBeChecked();
      await expect(page.getByRole('checkbox', { name: `CON save ${signed(mod(14) + pb)}`, exact: true })).toBeChecked();
    });

    await test.step('3. a trait, an attack, a save action, a Multiattack, a legendary action; skills, a sense, a speed', async () => {
      await addRow(page, 'Traits', 'Mimicry', 'The hag can mimic animal sounds and humanoid voices.');
      await addAttack(page, { name: 'Claws', kind: 'melee', ability: 'STR', n: 2, die: 6, type: 'Slashing', reach: 5 });
      await addSaveAction(page, { name: 'Bog Breath', often: 'Recharge 5-6', ability: 'CON', dcOn: 'CHA', n: 2, die: 8, type: 'Poison', size: 15 });
      await addMultiattack(page, [['Claws', 2]]);
      await addRow(page, 'Legendary Actions', 'Sink', 'The hag moves up to half its speed through mud.');
      await pick(page, 'skills', 'dec');
      await pick(page, 'senses', 'da');
      await pick(page, 'speed', 'sw');
    });

    await test.step('4. save and reload: 2014 shape, 2014 words, the rules numbers', async () => {
      await saveEdit(page);
      await page.reload();
      await selectSheet(page, NAME);
      const m = await stored(page, NAME);
      const pb = pbAt(2);
      expect([m.format, Array.isArray(m.actions), m.sections]).toEqual(['2014', true, undefined]);
      expect(m.saving_throws).toBe(`CON ${signed(mod(14) + pb)}, WIS ${signed(mod(14) + pb)}`);
      expect([m.skills, m.senses, m.speed]).toEqual([`Deception ${signed(mod(16) + pb)}`, `darkvision 60 ft., passive Perception ${10 + mod(14)}`, '30 ft., swim 40 ft.']);
      expect(rowsIn(m, 'Actions').map((r) => r.name)).toEqual(['Multiattack', 'Claws', 'Bog Breath (Recharge 5-6)']);
      expect(toHitIn(rowNamed(m, 'Actions', 'Claws'))).toBe(mod(14) + pb);
      expect(dcIn(rowNamed(m, 'Actions', 'Bog Breath (Recharge 5-6)'))).toBe(8 + pb + mod(16));
      expect(rowsIn(m, 'Legendary Actions').map((r) => r.name)).toEqual(['Sink']);
      expect(await listedCr(page, NAME)).toBe('2');
    });

    await test.step('5. change: CR 2 to 6, CHA up 2; saves, skills, to-hit and DC follow; both saves let go', async () => {
      await openEditor(page);
      await setCr(page, '6 (2,300 XP)');
      await setScore(page, 'CHA', 18);
      await saveEdit(page);
      let m = await stored(page, NAME);
      const pb = pbAt(6);
      expect(m.saving_throws).toBe(`CON ${signed(mod(14) + pb)}, WIS ${signed(mod(14) + pb)}`);
      expect(m.skills).toBe(`Deception ${signed(mod(18) + pb)}`);
      expect(toHitIn(rowNamed(m, 'Actions', 'Claws'))).toBe(mod(14) + pb);
      expect(dcIn(rowNamed(m, 'Actions', 'Bog Breath (Recharge 5-6)'))).toBe(8 + pb + mod(18));
      expect(await listedCr(page, NAME)).toBe('6');
      await openEditor(page);
      await page.getByTestId('save-prof-CON').click();
      await page.getByTestId('save-prof-WIS').click();
      await saveEdit(page);
      m = await stored(page, NAME);
      expect(m.saving_throws ?? '').toBe('');
    });

    await test.step('6. delete the legendary action, the Multiattack and the trait; save, reload; the balance check reads the sheet', async () => {
      await openEditor(page);
      await removeRow(page, 'Legendary Actions', 'Sink');
      await page.getByTestId('ma-remove').click();
      if (await page.getByRole('dialog').isVisible().catch(() => false)) await page.getByRole('dialog').getByRole('button', { name: /Remove/ }).click();
      await removeRow(page, 'Traits', 'Mimicry');
      await saveEdit(page);
      await page.reload();
      await selectSheet(page, NAME);
      const m = await stored(page, NAME);
      expect([rowsIn(m, 'Traits').length, rowsIn(m, 'Legendary Actions').length, rowsIn(m, 'Actions').map((r) => r.name)]).toEqual([0, 0, ['Claws', 'Bog Breath (Recharge 5-6)']]);
      const md = await exported(page, 'markdown');
      expect(md).toContain(NAME);
      await expectBalanceRead(page);
    });
  });

  test('G3. paste 2024: an SRD caster in the 5e.tools layout; its spells edited as text, then the block rebuilt in the spell form', GATE, async ({ page }) => {
    test.setTimeout(120_000);
    const druid = SRD.find((m) => m.name === 'Druid'); // tests/fixtures/gate/druid-5etools-2024.txt, built from it (scripts/gate-paste-fixtures.mjs)
    const spellRow = (m) => rowsIn(m, 'Actions').find((r) => /^Spellcasting/.test(r.name));
    await openMaker(page);
    await guard.markQuota(page);

    await test.step('1. pasted: read as 2024, nothing unplaced, only the after-the-block heading named as unread; opened', async () => {
      await pasteBlock(page, fixture('druid-5etools-2024.txt'));
      await expect(page.getByTestId('paste-edition')).toContainText('2024');
      await expect(page.getByTestId('paste-unplaced')).toHaveCount(0);
      await expect(page.getByTestId('paste-unread')).toContainText('Variant: A Second Form');
      await page.getByTestId('paste-open').click();
      const m = await stored(page, 'Druid');
      expect([m.format, m.stats, m.cr]).toEqual(['2024', druid.stats, druid.cr]);
      const sc = spellRow(m);
      expect(dcIn(sc)).toBe(8 + pbAt(2) + mod(16));
      for (const g of ['At Will', '2/Day', '1/Day']) expect(textOf(sc)).toContain(g);
    });

    await test.step('2. a pasted Spellcasting row is text: a spell added to At Will by typing; saved, reloaded', async () => {
      await openEditor(page);
      await expect(page.getByTestId('add-spell-Actions')).toHaveCount(0); // one spell block per sheet
      await editRowText(page, 'Actions', 'Spellcasting', (t) => t.replace('Speak with Animals', 'Speak with Animals, Guidance'));
      await saveEdit(page);
      await page.reload();
      await selectSheet(page, 'Druid');
      expect(textOf(spellRow(await stored(page, 'Druid')))).toMatch(/At Will: [^\n]*Guidance/);
    });

    await test.step('3. the row deleted; the block rebuilt in the spell form: at will, 1/Day, a spell removed, a group emptied, a spell the SRD lacks', async () => {
      await openEditor(page);
      await removeRow(page, 'Actions', 'Spellcasting');
      await page.getByTestId('add-spell-Actions').click();
      await expect(page.getByTestId('spell-form')).toBeVisible();
      await page.getByTestId('spell-ability').selectOption('WIS');
      await addSpell(page, 0, 'Druidcraft');
      await addSpell(page, 0, 'Guidance');
      await addSpell(page, 1, 'Moonbeam');
      await addSpell(page, 3, 'Entangle');
      await addSpell(page, 0, 'Bogwater Whisper'); // not in the SRD: a chip, not counted
      await page.getByTestId('spell-form').getByRole('button', { name: 'Remove Guidance', exact: true }).click();
      await page.getByTestId('spell-form').getByRole('button', { name: 'Remove Entangle', exact: true }).click(); // the 3/Day group's last spell: the group goes
      await expect(page.getByTestId('spell-group-3')).toHaveCount(0);
      await page.getByTestId('spell-save').click();
      await expect(page.getByTestId('spell-form')).toHaveCount(0);
      await saveEdit(page);
      const sc = spellRow(await stored(page, 'Druid'));
      // each group in print's alphabetical order
      expect(sc.fields.groups).toEqual([{ uses: 0, spells: ['Bogwater Whisper', 'Druidcraft'] }, { uses: 1, spells: ['Moonbeam'] }]);
      expect(dcIn(sc)).toBe(8 + pbAt(2) + mod(16));
    });

    await test.step('4. WIS 16 to 18: the spell save DC follows; saved, reloaded; the balance check reads the sheet', async () => {
      await openEditor(page);
      await setScore(page, 'WIS', 18);
      await saveEdit(page);
      await page.reload();
      await selectSheet(page, 'Druid');
      const sc = spellRow(await stored(page, 'Druid'));
      expect(dcIn(sc)).toBe(8 + pbAt(2) + mod(18));
      await expectBalanceRead(page);
    });
  });

  test('G4. paste 2014, messy: what was not read or not kept is named; three wrong numbers fixed by their buttons; the legendary actions edited', GATE, async ({ page }) => {
    test.setTimeout(120_000);
    const NAME = 'Mire Warden'; // invented: tests/fixtures/gate/mire-warden-2014-messy.txt (CR 5; PB written +2, XP 2,000, CON save +8)
    const pb = pbAt(5);
    await openMaker(page);
    await guard.markQuota(page);

    await test.step('1. pasted: 2014; the Mythic Actions heading named as not read; opened with its type whole and two legendary actions', async () => {
      await pasteBlock(page, fixture('mire-warden-2014-messy.txt'));
      await expect(page.getByTestId('paste-edition')).toContainText('2014');
      await expect(page.getByTestId('paste-unread')).toContainText('Mythic Actions');
      await expect(page.getByTestId('paste-left-out')).toContainText('Initiative +1 (11)'); // a 2014 sheet has no initiative: named, not dropped
      await expect(page.getByTestId('paste-unplaced')).toHaveCount(0); // and not among the passages to add in the editor
      await page.getByTestId('paste-open').click();
      const m = await stored(page, NAME);
      expect([m.format, m.type_and_alignment, rowsIn(m, 'Legendary Actions').map((r) => r.name)])
        .toEqual(['2014', 'Large construct (guardian, peat), lawful neutral', ['Lurch', 'Bog Slam']]);
    });

    await test.step('2. the proficiency bonus and the XP fixed from the details, the CON save from the editor; saved, reloaded: nothing left to fix', async () => {
      if (!(await page.locator('#sheet-bar-details').isVisible())) await page.getByTestId('check-details-toggle').click();
      await page.locator('#sheet-bar-details').getByTestId('bar-fix-pb').click();
      await page.locator('#sheet-bar-details').getByTestId('bar-fix-xp').click();
      await openEditor(page);
      await page.getByTestId('fix-save-prof-CON').click();
      await saveEdit(page);
      await page.reload();
      await selectSheet(page, NAME);
      const m = await stored(page, NAME);
      expect([m.proficiency_bonus, m.challenge_rating, m.saving_throws]).toEqual([`+${pb}`, '5 (1,800 XP)', `Con ${signed(mod(16) + pb)}, Wis ${signed(mod(12) + pb)}`]);
      if (!(await page.locator('#sheet-bar-details').isVisible())) await page.getByTestId('check-details-toggle').click();
      await expect(page.locator('#sheet-bar-details').locator('[data-testid^="bar-fix-"]')).toHaveCount(0);
    });

    await test.step('3. a legendary action renamed, another deleted, one added that uses the Slam; saved, reloaded', async () => {
      await openEditor(page);
      await renameRow(page, 'Legendary Actions', 'Lurch', 'Mire Lurch');
      await removeRow(page, 'Legendary Actions', 'Bog Slam');
      await useAttackAsLegendary(page, 'Slam', 'Crushing Slam');
      await saveEdit(page);
      await page.reload();
      await selectSheet(page, NAME);
      const m = await stored(page, NAME);
      const leg = rowsIn(m, 'Legendary Actions');
      expect(leg.map((r) => r.name)).toEqual(['Mire Lurch', 'Crushing Slam']);
      expect(textOf(leg[1])).toMatch(/slam attack/i); // 2014 writes "makes a slam attack"
      await expectBalanceRead(page);
    });
  });

  test('G5. template brute: found in the catalog, its blanks filled, a CR change and back, CR 8 listed and offered by the encounter tool, the next free name', GATE, async ({ page }) => {
    test.setTimeout(120_000);
    const NAME = 'Gate Grappler';
    const newSheet = async () => {
      await page.locator('.sidebar-footer').getByRole('button', { name: '+ New statblock' }).click();
    };
    const openGrappler = async () => {
      if (!(await page.getByTestId('template-catalog').isVisible())) await showMakerTemplates(page);
      await page.getByTestId('template-search').fill('grappl');
      await page.getByTestId('template-cr').locator('select').selectOption('5');
      await page.getByTestId('template-open-brute-grappler').click();
      await expect(page.getByTestId('sheet-editor')).toBeVisible();
    };
    await openMaker(page);
    await guard.markQuota(page);

    let atFive;
    await test.step('1. found by search, opened at CR 5; every blank filled; named; saved', async () => {
      await openGrappler(page);
      await page.getByTestId('template-every-damage_type').locator('select').selectOption('Fire');
      await page.getByTestId('template-every-apply-damage_type').click();
      await page.locator('[data-row-name="Melee Attack"] [data-testid^="row-blank-damage_type_2-"] select').selectOption('none');
      await expect(page.getByTestId('template-blanks')).toHaveCount(0);
      // the signature slot, filled with an attack through its own form: the row goes in and the slot is gone
      await page.getByTestId('signature-attack').click();
      await expect(page.getByTestId('attack-form')).toBeVisible();
      await page.getByTestId('attack-name').fill('Mire Crush');
      await page.getByTestId('attack-ability').selectOption('STR');
      await page.getByTestId('attack-dmg-type-0').selectOption('Bludgeoning');
      await page.getByTestId('attack-save').click();
      await expect(page.getByTestId('signature-slot')).toHaveCount(0);
      await page.getByTestId('edit-name').fill(NAME);
      await saveEdit(page);
      atFive = await stored(page, NAME);
      expect([atFive.cr, await listedCr(page, NAME)]).toEqual([5, '5']);
      expect(toHitIn(rowNamed(atFive, 'Actions', 'Mire Crush'))).toBe(mod(atFive.stats.STR) + pbAt(5));
    });

    await test.step('2. CR 5 to 12 and back to 5, saved: the sheet is as it was', async () => {
      await openEditor(page);
      await setCr(page, '12');
      await setCr(page, '5');
      await saveEdit(page);
      expect(await stored(page, NAME)).toEqual(atFive);
    });

    await test.step('3. CR 8, saved: stored and listed as 8; the attack and DC follow the proficiency bonus', async () => {
      await openEditor(page);
      await setCr(page, '8');
      await saveEdit(page);
      const m = await stored(page, NAME);
      expect([m.cr, m.xp, m.pb, await listedCr(page, NAME)]).toEqual([8, 3900, pbAt(8), '8']);
      for (const attack of ['Melee Attack', 'Mire Crush']) {
        const hit = (x) => toHitIn(rowNamed(x, 'Actions', attack));
        expect(hit(m) - hit(atFive)).toBe(pbAt(8) - pbAt(5));
      }
    });

    await test.step('4. the next free name: a second and a third sheet from the card; the second deleted; a fourth takes its name', async () => {
      await newSheet(); await openGrappler(page); await saveEdit(page);
      await newSheet(); await openGrappler(page); await saveEdit(page);
      const names = sheetsOf(await library(page)).map((m) => m.name);
      const [second, third] = names.filter((n) => n !== NAME);
      expect(third).toBe(`${second} 2`);
      await selectSheet(page, second);
      await deleteSelected(page);
      await expect.poll(async () => sheetsOf(await library(page)).length).toBe(2);
      await newSheet(); await openGrappler(page); await saveEdit(page);
      expect(sheetsOf(await library(page)).map((m) => m.name).sort()).toEqual([NAME, second, third].sort());
    });

    await test.step('5. the encounter tool offers it at CR 8, and adds it with CR 8\'s XP', async () => {
      await switchTool(page, 'encounter-generator');
      await page.locator('.monster-picker .search-input input, .monster-picker input.search-input').first().fill(NAME);
      const row = page.locator('.monster-picker .monster-row', { hasText: NAME });
      await expect(row.locator('.monster-cr')).toHaveText('CR 8');
      await row.click();
      const entry = page.locator('.monster-entry', { hasText: NAME });
      await expect(entry.locator('.stat')).toHaveText(['CR 8', '3,900 XP']);
    });
  });

  test('G6. template caster at CR 20: its spells chosen; legendary actions added, changed and removed; a bonus action and a reaction added, changed and removed', GATE, async ({ page }) => {
    test.setTimeout(120_000);
    const NAME = 'Gate Lich Queen';
    const spellRow = (m) => rowsIn(m, 'Actions').find((r) => /^Spellcasting/.test(r.name));
    await openMaker(page);
    await guard.markQuota(page);

    await test.step('1. the caster card at CR 20; its spells chosen in the row\'s own chooser', async () => {
      await showMakerTemplates(page);
      await page.getByTestId('template-cr').locator('select').selectOption('20');
      await page.getByTestId('template-open-caster').click();
      await expect(page.getByTestId('sheet-editor')).toBeVisible();
      await page.getByTestId('edit-name').fill(NAME);
      await page.locator('[data-testid^="choose-spells-"]').click();
      await expect(page.getByTestId('spell-form')).toBeVisible();
      await addSpell(page, 0, 'Mage Hand');
      await addSpell(page, 0, 'Prestidigitation');
      await addSpell(page, 1, 'Cone of Cold');
      await addSpell(page, 1, 'Dominate Monster');
      await page.getByTestId('spell-save').click();
      await expect(page.getByTestId('spell-form')).toHaveCount(0);
      await saveEdit(page);
      const sc = spellRow(await stored(page, NAME));
      expect(sc.fields.groups).toEqual([{ uses: 0, spells: ['Mage Hand', 'Prestidigitation'] }, { uses: 1, spells: ['Cone of Cold', 'Dominate Monster'] }]);
      expect(textOf(sc)).not.toMatch(/\[[a-z -]+\]/); // no blank left in the sentence
    });

    await test.step('2. a legendary action added from the save form (once a round), its text changed, another removed', async () => {
      await openEditor(page);
      await page.getByTestId('add-save-Legendary Actions').click();
      await page.getByTestId('save-name').fill('Grave Chill');
      await page.getByTestId('save-once').check();
      await page.getByTestId('save-ability').selectOption('CON');
      await page.getByTestId('save-dmg-n-0').fill('4');
      await page.getByTestId('save-dmg-type-0').selectOption('Cold');
      await page.getByTestId('save-save').click();
      await expect(page.getByTestId('save-form')).toHaveCount(0);
      await editRowText(page, 'Legendary Actions', 'Grave Chill', (t) => `${t} The cold lingers as frost.`);
      await removeRow(page, 'Legendary Actions', 'Legendary Shift');
      await saveEdit(page);
      const leg = rowsIn(await stored(page, NAME), 'Legendary Actions');
      expect(leg.map((r) => r.name)).toEqual(expect.arrayContaining(['Legendary Blast', 'Legendary Dread']));
      expect(leg.map((r) => r.name)).not.toContain('Legendary Shift');
      const chill = leg.find((r) => r.name.startsWith('Grave Chill'));
      expect([dcIn(chill) > 0, /frost/.test(textOf(chill))]).toEqual([true, true]);
    });

    await test.step('3. a bonus action and a reaction added, saved; changed, saved; removed, saved, reloaded', async () => {
      const card = await stored(page, NAME); // the caster card has rows of its own (a reaction, Protective Magic)
      const names = (m, sec) => rowsIn(m, sec).map((r) => r.name);
      await openEditor(page);
      await addRow(page, 'Bonus Actions', 'Shadow Step', 'It teleports up to 30 feet to a space it can see.');
      await addRow(page, 'Reactions', 'Ward', 'When hit by an attack, it gains a +5 bonus to AC against that attack.');
      await saveEdit(page);
      let m = await stored(page, NAME);
      expect([names(m, 'Bonus Actions'), names(m, 'Reactions')]).toEqual([[...names(card, 'Bonus Actions'), 'Shadow Step'], [...names(card, 'Reactions'), 'Ward']]);
      await openEditor(page);
      await renameRow(page, 'Bonus Actions', 'Shadow Step', 'Grave Step');
      await editRowText(page, 'Reactions', 'Ward', (t) => t.replace('+5', '+4'));
      await saveEdit(page);
      m = await stored(page, NAME);
      expect([names(m, 'Bonus Actions').includes('Grave Step'), /\+4 bonus/.test(textOf(rowNamed(m, 'Reactions', 'Ward')))]).toEqual([true, true]);
      await openEditor(page);
      await removeRow(page, 'Bonus Actions', 'Grave Step');
      await removeRow(page, 'Reactions', 'Ward');
      await saveEdit(page);
      await page.reload();
      await selectSheet(page, NAME);
      m = await stored(page, NAME);
      expect([names(m, 'Bonus Actions'), names(m, 'Reactions')]).toEqual([names(card, 'Bonus Actions'), names(card, 'Reactions')]);
      expect(spellRow(m).fields.groups.map((g) => g.spells.length)).toEqual([2, 2]);
      await expectBalanceRead(page);
    });
  });

  // THE CASTER IN 2014 RULES (the 2014 templates order, 15 December): G6's first journey with the catalog on 2014. The
  // spell chooser takes the 2014 Spellcasting row, the sentence keeps 2014's labels, and the check reads the sheet.
  test('G11. template caster at CR 20 in 2014 rules: a 2014 sheet; its spells chosen in the row\'s own chooser; a legendary save added; saved, reloaded', GATE, async ({ page }) => {
    test.setTimeout(120_000);
    const NAME = 'Gate Old Lich';
    const spellRow = (m) => rowsIn(m, 'Actions').find((r) => /^Spellcasting/.test(r.name));
    await openMaker(page);
    await guard.markQuota(page);
    await showMakerTemplates(page);
    await page.getByTestId('template-rules').click();
    await expect(page.getByTestId('template-rules')).toHaveAttribute('aria-checked', 'false');
    await page.getByTestId('template-cr').locator('select').selectOption('20');
    await page.getByTestId('template-open-caster').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await page.getByTestId('edit-name').fill(NAME);
    await page.locator('[data-testid^="choose-spells-"]').click();
    await expect(page.getByTestId('spell-form')).toBeVisible();
    await addSpell(page, 0, 'Mage Hand');
    await addSpell(page, 1, 'Cone of Cold');
    await page.getByTestId('spell-save').click();
    await expect(page.getByTestId('spell-form')).toHaveCount(0);
    await page.getByTestId('add-save-Legendary Actions').click();
    await page.getByTestId('save-name').fill('Grave Chill');
    await page.getByTestId('save-ability').selectOption('CON');
    await page.getByTestId('save-dmg-n-0').fill('4');
    await page.getByTestId('save-dmg-type-0').selectOption('Cold');
    await page.getByTestId('save-save').click();
    await expect(page.getByTestId('save-form')).toHaveCount(0);
    await saveEdit(page);
    await page.reload();
    await selectSheet(page, NAME);
    const m = await stored(page, NAME);
    expect([m.format, !!m.sections]).toEqual(['2014', false]);
    const sc = spellRow(m);
    expect(sc.fields.groups).toEqual([{ uses: 0, spells: ['Mage Hand'] }, { uses: 1, spells: ['Cone of Cold'] }]);
    expect(textOf(sc)).toMatch(/\*\*At will:\*\* \*Mage Hand\*/);
    expect(textOf(sc)).not.toMatch(/\[[a-z -]+\]/);
    const chill = rowsIn(m, 'Legendary Actions').find((r) => r.name.startsWith('Grave Chill'));
    expect([dcIn(chill) > 0, /saving throw/.test(textOf(chill)), /Saving Throw\*/.test(textOf(chill))]).toEqual([true, true, false]);
    await expectBalanceRead(page);
  });

  // A PUBLISHED MONSTER REWORKED (the published-monster order, 15 December): the fourth start in each edition, a copy
  // renamed and one row changed, saved, reloaded, and every export run on it. The 2014 copy is the SRD 5.1 printing,
  // whose scores line carries no modifiers: the Foundry and Markdown exports threw or printed "undefined" on it before.
  test('G12. published monsters: an Owlbear in 2024 and a Knight in 2014 found, opened, renamed, a row changed, saved, reloaded and exported three ways', GATE, async ({ page, context }) => {
    test.setTimeout(120_000);
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await openMaker(page);
    await guard.markQuota(page);
    for (const [ed, find, name, newName, row, change] of [
      ['2024', 'owlbaer', 'owlbear', 'Gate Moss Owlbear', 'Rend', (t) => t.replace('Slashing', 'Poison')],
      ['2014', 'knight', 'knight', 'Gate Grey Knight', 'Greatsword', (t) => t.replace('slashing', 'necrotic')],
    ]) {
      await test.step(`${ed}: ${name}`, async () => {
        await page.getByRole('button', { name: /New statblock/ }).first().click().catch(() => {});
        await page.getByTestId('maker-start-srd').click();
        const on = (await page.getByTestId('srd-rules').getAttribute('aria-checked')) === 'true';
        if ((ed === '2024') !== on) await page.getByTestId('srd-rules').click();
        await page.getByTestId('srd-search').fill(find);
        await page.getByTestId(`srd-open-${name}`).click();
        await expect(page.getByTestId('sheet-editor')).toBeVisible();
        await page.getByTestId('edit-name').fill(newName);
        await editRowText(page, 'Actions', row, change);
        await saveEdit(page);
        await page.reload();
        await selectSheet(page, newName);
        const m = await stored(page, newName);
        expect([m.origin.kind, m.origin.edition, !!m.sections]).toEqual(['srd', ed, ed === '2024']);
        expect(textOf(rowNamed(m, 'Actions', row))).toMatch(ed === '2024' ? /Poison damage/ : /necrotic damage/);
        const md = await exported(page, 'markdown');
        expect([md.includes(newName), /undefined/.test(md)]).toEqual([true, false]);
        expect(await exported(page, 'foundry')).toContain(newName);
        expect(JSON.parse(await exported(page, 'improved-initiative')).Name).toBe(newName);
        await expectBalanceRead(page);
      });
    }
  });

  test('G7. at 400 wide: a blank sheet built at CR 1/2, saved, reloaded through the phone bar, and a row deleted; nothing scrolls sideways and every control has a name', GATE, async ({ page, context }) => {
    test.setTimeout(120_000);
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const NAME = 'Gate Pocket Imp';
    await openMaker(page, 400);
    await guard.markQuota(page);
    await test.step('1. start blank; name, scores, CR 1/2', async () => {
      await startBlank(page, '2024');
      await page.getByTestId('edit-name').fill(NAME);
      for (const [k, v] of Object.entries({ STR: 8, DEX: 16, CON: 12, INT: 10, WIS: 12, CHA: 14 })) await setScore(page, k, v);
      await setCr(page, '1/2');
      await phoneSound(page);
    });
    await test.step('2. an attack, a save action, a skill, a sense, a speed, a saving throw', async () => {
      await addAttack(page, { name: 'Sting', kind: 'melee', ability: 'DEX', n: 1, die: 4, type: 'Piercing', reach: 5 });
      await addSaveAction(page, { name: 'Sulfur Puff', ability: 'CON', dcOn: 'CHA', n: 1, die: 6, type: 'Fire', size: 10 });
      await pick(page, 'skills', 'ste');
      await pick(page, 'senses', 'da 120');
      await pick(page, 'speed', 'fly');
      await page.getByTestId('save-prof-DEX').click();
      await phoneSound(page);
    });
    await test.step('3. saved; reloaded; reopened from the library drawer: the rules numbers', async () => {
      await saveEdit(page);
      await page.reload();
      await selectSheet(page, NAME, { phone: true });
      const m = await stored(page, NAME);
      const pb = pbAt('1/2');
      expect([m.cr_str, await listedCr(page, NAME)]).toEqual(['1/2', '1/2']);
      expect([toHitIn(rowNamed(m, 'Actions', 'Sting')), dcIn(rowNamed(m, 'Actions', 'Sulfur Puff')), skill(m.skills, 'Stealth'), m.saves.DEX])
        .toEqual([mod(16) + pb, 8 + pb + mod(14), mod(16) + pb, mod(16) + pb]);
      expect([m.senses.split(';')[0], m.speed]).toEqual(['darkvision 120 ft.', '30 ft., Fly 80 ft.']);
    });
    await test.step('4. the save action deleted, saved: one action left', async () => {
      await openEditor(page);
      await phoneSound(page);
      await removeRow(page, 'Actions', 'Sulfur Puff');
      await saveEdit(page);
      expect(rowsIn(await stored(page, NAME), 'Actions').map((r) => r.name)).toEqual(['Sting']);
      expect(JSON.parse(await exported(page, 'improved-initiative')).Challenge).toBe('1/2'); // a fraction, not "2"
      await expectBalanceRead(page);
      await phoneSound(page);
    });
  });

  test('G8. two maker sheets and an unsaved edit: leaving asks; Keep editing, Discard and Save each leave the other sheet untouched; Cancel stores nothing', GATE, async ({ page }) => {
    test.setTimeout(120_000);
    await openMaker(page);
    await guard.markQuota(page);
    const A = 'Gate First'; const B = 'Gate Second';
    // while a sheet is edited the maker's sidebar shows the balance check; "Back to library" brings the list back (the
    // editor stays open), and picking the other sheet is the way out the guard asks about
    const leave = async () => {
      if (await page.getByTestId('sidebar-check-close').isVisible().catch(() => false)) await page.getByTestId('sidebar-check-close').click();
      await page.locator('.statblock-row__button', { hasText: B }).click();
    };
    await test.step('two sheets: a blank 2024 and a template', async () => {
      await startBlank(page, '2024');
      await page.getByTestId('edit-name').fill(A);
      await saveEdit(page);
      await page.locator('.sidebar-footer').getByRole('button', { name: '+ New statblock' }).click();
      await page.getByTestId('template-open-brute-grappler').click();
      await expect(page.getByTestId('sheet-editor')).toBeVisible();
      await page.getByTestId('edit-name').fill(B);
      await saveEdit(page);
    });
    const editFirst = async () => {
      await selectSheet(page, A);
      await openEditor(page);
      await pick(page, 'skills', 'ath'); // a picked skill and a ticked save: the newest controls
      await page.getByTestId('save-prof-STR').click();
    };
    await test.step('Keep editing: still on the first, its edit kept, nothing stored; then Cancel with changes stores nothing', async () => {
      const before = await library(page);
      await editFirst();
      await leave();
      await page.getByTestId('confirm-cancel').click();
      await expect(page.getByTestId('sheet-editor')).toBeVisible();
      await expect(page.getByTestId('save-prof-STR').getByRole('checkbox')).toBeChecked();
      expect(await library(page)).toEqual(before);
      await page.getByTestId('cancel-edit').click();
      if (await page.getByTestId('confirm-alt').isVisible().catch(() => false)) await page.getByTestId('confirm-alt').click();
      await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
      expect(await library(page)).toEqual(before);
    });
    await test.step('Discard: both sheets as they were; the second can be opened', async () => {
      const before = await library(page);
      await editFirst();
      await leave();
      await page.getByTestId('confirm-alt').click();
      await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
      expect(await library(page)).toEqual(before);
      await expect(page.locator('.statblock-row--active')).toContainText(B);
    });
    await test.step('Save and continue: the first saved under its own name with its edit; the second untouched', async () => {
      const second = await stored(page, B);
      await editFirst();
      await leave();
      await page.getByTestId('confirm-ok').click();
      await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
      const a = await stored(page, A);
      expect([skill(a.skills, 'Athletics'), a.saves.STR]).toEqual([mod(10) + 2, mod(10) + 2]);
      expect(await stored(page, B)).toEqual(second);
      expect(sheetsOf(await library(page)).map((m) => m.name).sort()).toEqual([A, B].sort());
      await expectBalanceRead(page); // on the second sheet, shown
    });
  });

  test('G9. the shared library: a generator sheet edited in the maker (an attack and its CR) shows the edit on the generator page', GATE, async ({ page }) => {
    test.setTimeout(120_000);
    const dragon = PINNED.dragon.sheet; // a recorded generator sheet, CR 9
    await seedStorage(page, 'monsters', { Uncategorized: [dragon] });
    await openMaker(page);
    await guard.markQuota(page);
    await test.step('edited in the maker: Rend renamed and its text changed; CR 9 to 11', async () => {
      await selectSheet(page, dragon.name);
      await openEditor(page);
      await renameRow(page, 'Actions', 'Rend', 'Bog Rend');
      await setCr(page, '11');
      await saveEdit(page);
      const m = await stored(page, dragon.name);
      expect([m.cr, await listedCr(page, dragon.name), toHitIn(rowNamed(m, 'Actions', 'Bog Rend'))]).toEqual([11, '11', toHitIn(rowNamed(dragon, 'Actions', 'Rend')) + pbAt(11) - pbAt(9)]);
      expect(textOf(rowsIn(m, 'Actions')[0])).toMatch(/Bog Rend/); // the Multiattack follows
    });
    await test.step('on the generator page: listed at CR 11, the card shows Bog Rend', async () => {
      await switchTool(page, 'statblock-generator');
      expect(await listedCr(page, dragon.name)).toBe('11');
      await selectSheet(page, dragon.name);
      await expect(page.locator('.sb24-card')).toContainText('Bog Rend');
    });
  });

  test('G10. backup and restore: maker sheets in two folders go out and come back sheet for sheet', GATE, async ({ page }) => {
    test.setTimeout(120_000);
    page.on('dialog', (d) => d.accept()); // restore confirms natively and ends with an alert and a reload
    await openMaker(page, 1440, { premium: true }); // backup to a file is a patron perk: the premium page
    await guard.markQuota(page);
    let before;
    await test.step('a 2014 sheet; a 2024 sheet with picks and an attack, moved to its own folder', async () => {
      await startBlank(page, '2014');
      await page.getByTestId('edit-name').fill('Gate Kept 2014');
      await saveEdit(page);
      await page.locator('.sidebar-footer').getByRole('button', { name: '+ New statblock' }).click();
      await startBlank(page, '2024');
      await page.getByTestId('edit-name').fill('Gate Kept 2024');
      await addAttack(page, { name: 'Bite', kind: 'melee', ability: 'STR', n: 1, die: 8, type: 'Piercing', reach: 5 });
      await pick(page, 'skills', 'per');
      await page.getByTestId('save-prof-CON').click();
      await saveEdit(page);
      await moveToNewFolder(page, 'Gate Vault');
      before = Object.fromEntries(Object.entries(await library(page)).filter(([, v]) => Array.isArray(v)));
      expect(Object.keys(before).sort()).toEqual(['Gate Vault', 'Uncategorized']);
    });
    let file;
    await test.step('backed up from Data options', async () => {
      await page.getByTestId('data-options-toggle').click();
      await page.getByRole('button', { name: 'Backup / Restore library' }).click();
      const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Download JSON' }).click()]);
      file = await download.path();
      await page.keyboard.press('Escape');
    });
    await test.step('everything deleted, then restored: the library is the same, sheet for sheet', async () => {
      if (!(await page.getByTestId('data-options-delete-all').isVisible())) await page.getByTestId('data-options-toggle').click();
      await page.getByTestId('data-options-delete-all').click();
      await page.getByRole('dialog').getByRole('button', { name: /Delete all/ }).click();
      await expect.poll(async () => sheetsOf(await library(page)).length).toBe(0);
      if (!(await page.getByRole('button', { name: 'Backup / Restore library' }).isVisible())) await page.getByTestId('data-options-toggle').click();
      await page.getByRole('button', { name: 'Backup / Restore library' }).click();
      // the restore ends by reloading the page: wait for that reload before reading the library
      const reloaded = page.waitForEvent('framenavigated', { timeout: 15_000 });
      await page.locator('input[type="file"][accept="application/json"]').setInputFiles(file);
      await reloaded;
      await page.waitForLoadState('domcontentloaded');
      await expect.poll(async () => sheetsOf(await library(page)).length, { timeout: 15_000 }).toBe(2);
      const after = Object.fromEntries(Object.entries(await library(page)).filter(([, v]) => Array.isArray(v)));
      expect(after).toEqual(before);
      await selectSheet(page, 'Gate Kept 2014');
      await expectBalanceRead(page);
    });
  });
});
