/**
 * UNSAVED CHANGES ON BOTH CARDS (3 December, scripts/smoke-evidence/HANDOFF-unsaved-edit-guard-report-2026-12-03.md, test category 3). The page
 * asks before leaving a sheet only when `hasUnsavedChanges` is true, so it must be false on entering edit mode, true
 * after each kind of edit, false again once the edit is undone, and false after Save. Behaviour only.
 */
import { mount, flushPromises } from '@vue/test-utils';
import { nextTick } from 'vue';
import Statblock2024 from '@/components/Statblock2024.vue';
import Statblock from '@/components/Statblock.vue';
import monsters from '@/data/srd52-monsters.json';

jest.mock('@/util/ai-client.mjs', () => ({ generateGptResponse: jest.fn(), isDegradedMode: jest.fn(() => false) }));
beforeAll(() => { global.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} }; });

const aboleth = (Array.isArray(monsters) ? monsters : Object.values(monsters)).find((m) => m.name === 'Aboleth');
const classic = {
  name: 'Barrow Wight', size: 'Medium', type: 'Undead', alignment: 'Neutral Evil', armor_class: '14 (studded leather)', hit_points: '45 (6d8 + 18)', speed: '30 ft.',
  attributes: 'STR 15 (+2), DEX 14 (+2), CON 16 (+3), INT 10 (+0), WIS 13 (+1), CHA 15 (+2)', saving_throws: 'CON +5', skills: 'Perception +3, Stealth +4',
  senses: 'darkvision 60 ft., passive Perception 13', languages: 'Common', challenge_rating: '3 (700 XP)', proficiency_bonus: '+2',
  // a trait, so the sheet has a row with a text box (its Longsword is an attack row, shown as its sentence: the attack form order)
  abilities: [{ name: 'Sunlight Sensitivity', description: 'While in sunlight, the wight has disadvantage on attack rolls.' }],
  actions: [{ name: 'Longsword', description: 'Melee Weapon Attack: +4 to hit, reach 5 ft., one target. Hit: 6 (1d8 + 2) slashing damage.' }],
  legendary_actions: [],
};

async function editing(component, monster) {
  const w = mount(component, { props: { monster, editKey: 'Folder__0' } });
  w.vm.startEdit();
  await flushPromises(); // the sheet editor loads on demand
  return w;
}
// set a field, check it counts as a change, set it back, check it no longer does
async function changeAndUndo(w, find, to) {
  const el = find(w);
  const was = el.element.value;
  await el.setValue(to);
  if (el.element.tagName === 'SELECT') await el.trigger('change');
  expect(w.vm.hasUnsavedChanges).toBe(true);
  await el.setValue(was);
  if (el.element.tagName === 'SELECT') await el.trigger('change');
  expect(w.vm.hasUnsavedChanges).toBe(false);
}

describe('3. hasUnsavedChanges', () => {
  test('2024 card: false on entering edit mode; true after each kind of edit; false once undone; false after Save', async () => {
    const w = await editing(Statblock2024, aboleth);
    expect([w.vm.isEditing, w.vm.hasUnsavedChanges]).toEqual([true, false]);
    await changeAndUndo(w, (x) => x.find('[data-testid="edit-ac"]'), '25');
    await changeAndUndo(w, (x) => x.find('[data-testid="edit-hp"]'), '12');
    await changeAndUndo(w, (x) => x.find('[data-testid="edit-STR"]'), '24');
    await changeAndUndo(w, (x) => x.find('textarea'), 'A new rule.');
    await changeAndUndo(w, (x) => x.find('[data-testid="edit-cr"] select'), '13');
    await w.findAll('button').find((b) => b.text().startsWith('+ Add to')).trigger('click');
    expect(w.vm.hasUnsavedChanges).toBe(true);
    w.vm.saveEdit();
    await nextTick();
    expect([w.vm.isEditing, w.vm.hasUnsavedChanges]).toEqual([false, false]);
  });
  test('2024 card: removing a row is a change', async () => {
    const w = await editing(Statblock2024, aboleth);
    await w.find('[data-testid^="row-remove-"]').trigger('click');
    expect(w.vm.hasUnsavedChanges).toBe(true);
  });
  test('2014 card: false on entering edit mode; true after each kind of edit; false once undone', async () => {
    const w = await editing(Statblock, classic);
    expect([w.vm.isEditing, w.vm.hasUnsavedChanges]).toEqual([true, false]);
    await changeAndUndo(w, (x) => x.find('[data-testid="edit-ac"]'), '18 (plate)');
    await changeAndUndo(w, (x) => x.find('[data-testid="edit-hp-line"]'), '60 (8d8 + 24)');
    await changeAndUndo(w, (x) => x.find('[data-testid="edit-STR"]'), '20');
    await changeAndUndo(w, (x) => x.find('textarea'), 'A new rule.');
    await changeAndUndo(w, (x) => x.find('[data-testid="edit-cr"] select'), '13 (10,000 XP)');
  });
  test('2014 card: Cancel puts the ability scores back too (it used to leave them behind)', async () => {
    const w = await editing(Statblock, classic);
    await w.find('[data-testid="edit-STR"]').setValue('24');
    w.vm.cancelEdit();
    await nextTick();
    w.vm.startEdit();
    await flushPromises();
    expect(w.find('[data-testid="edit-STR"]').element.value).toBe('15');
    expect(w.vm.hasUnsavedChanges).toBe(false);
  });
  test.each([['2024', Statblock2024, aboleth], ['2014', Statblock, classic]])('%s card: a new sheet key while editing ends edit mode; the same key with a new object does not', async (ed, component, monster) => {
    const w = await editing(component, monster);
    await w.setProps({ monster: JSON.parse(JSON.stringify(monster)) }); // the same sheet, saved or updated elsewhere
    expect(w.vm.isEditing).toBe(true);
    await w.setProps({ editKey: 'Folder__1' });
    expect(w.vm.isEditing).toBe(false);
  });
});

test('2024 card: an attack changed in its form is a change, before Done (the open form) and after it', async () => {
  const w = await editing(Statblock2024, aboleth);
  await w.find('[data-testid^="row-edit-Actions-"]').trigger('click');
  await flushPromises();
  const sel = w.find('[data-testid="attack-ability"]');
  await sel.setValue(sel.element.value === 'STR' ? 'DEX' : 'STR');
  await sel.trigger('change');
  expect(w.vm.hasUnsavedChanges).toBe(true); // the open form counts
  await w.find('[data-testid="attack-save"]').trigger('click');
  await flushPromises();
  expect(w.find('[data-testid="attack-panel"]').exists()).toBe(false);
  expect(w.vm.hasUnsavedChanges).toBe(true); // and the sheet does after Done
});

test('2024 card: opening a form and cancelling it is not a change', async () => {
  const w = await editing(Statblock2024, aboleth);
  await w.find('[data-testid^="row-edit-Actions-"]').trigger('click');
  await flushPromises();
  expect(w.vm.hasUnsavedChanges).toBe(false);
  await w.find('[data-testid="attack-cancel"]').trigger('click');
  await flushPromises();
  expect(w.vm.hasUnsavedChanges).toBe(false);
});
