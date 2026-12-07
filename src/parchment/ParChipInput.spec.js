/**
 * ParChipInput (scripts/smoke-evidence/HANDOFF-detail-chips-report-2026-12-06.md): what each key, a paste, a chosen suggestion,
 * leaving the slot and a ✕ do to the list. Behaviour and names only; no test reads wording we wrote.
 */
import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import ParChipInput from './ParChipInput.vue';

const mountChips = (modelValue = ['Fire'], props = {}) => mount(ParChipInput, {
  props: { modelValue, label: 'Immunities', suggestions: ['Cold', 'Fire', 'Poisoned'], ...props },
  attachTo: document.body,
});
const slot = (w) => w.find('input');
const added = (w) => (w.emitted('add') ?? []).map((e) => e[0]);
const lastList = (w) => w.emitted('update:modelValue')?.at(-1)?.[0];
async function type(w, text) { await slot(w).setValue(text); }

describe('ParChipInput', () => {
  // the words typed here are not suggestions: a suggestion is added the moment it is chosen (the test below), so it
  // would never reach Enter
  test('Enter adds what was typed, and Enter does nothing else', async () => {
    const w = mountChips();
    await type(w, 'Thunder');
    expect(w.emitted('add')).toBeUndefined();
    const ev = new KeyboardEvent('keydown', { key: 'Enter', cancelable: true, bubbles: true });
    slot(w).element.dispatchEvent(ev);
    await nextTick();
    expect(added(w)).toEqual(['Thunder']);
    expect(lastList(w)).toEqual(['Fire', 'Thunder']);
    expect(ev.defaultPrevented).toBe(true);
    expect(slot(w).element.value).toBe('');
    w.unmount();
  });
  test('a comma adds too', async () => {
    const w = mountChips();
    await type(w, 'Thunder');
    await slot(w).trigger('keydown', { key: ',' });
    expect(added(w)).toEqual(['Thunder']);
    w.unmount();
  });
  test('an empty slot adds nothing, and an item already there (whatever its case) is not added again', async () => {
    const w = mountChips();
    await slot(w).trigger('keydown', { key: 'Enter' });
    await type(w, 'fire');
    await slot(w).trigger('keydown', { key: 'Enter' });
    expect(w.emitted('add')).toBeUndefined();
    expect(w.emitted('update:modelValue')).toBeUndefined();
    w.unmount();
  });
  test('leaving the slot with text in it adds it', async () => {
    const w = mountChips();
    await type(w, 'Thunder');
    await slot(w).trigger('blur');
    expect(added(w)).toEqual(['Thunder']);
    w.unmount();
  });
  test('a paste of "Cold, Poisoned" adds both', async () => {
    const w = mountChips();
    await type(w, 'Cold, Poisoned');
    expect(added(w)).toEqual(['Cold', 'Poisoned']);
    expect(lastList(w)).toEqual(['Fire', 'Cold', 'Poisoned']);
    w.unmount();
  });
  test('a suggestion chosen from the list is added at once; typing the same word is not', async () => {
    const w = mountChips();
    slot(w).element.value = 'Poisoned';
    slot(w).element.dispatchEvent(new InputEvent('input', { inputType: 'insertReplacementText' }));
    await nextTick();
    expect(added(w)).toEqual(['Poisoned']);
    const w2 = mountChips();
    slot(w2).element.value = 'Cold';
    slot(w2).element.dispatchEvent(new InputEvent('input', { inputType: 'insertText', data: 'd' }));
    await nextTick();
    expect(w2.emitted('add')).toBeUndefined();
    w.unmount(); w2.unmount();
  });
  test('✕ removes its chip and puts focus in the slot', async () => {
    const w = mountChips(['Fire', 'Poison']);
    await w.find('[data-chip-remove="Fire"]').trigger('click');
    await nextTick();
    expect(w.emitted('remove')).toEqual([['Fire']]);
    expect(lastList(w)).toEqual(['Poison']);
    expect(document.activeElement).toBe(slot(w).element);
    w.unmount();
  });
  test('Backspace in an empty slot removes nothing', async () => {
    const w = mountChips(['Fire']);
    await slot(w).trigger('keydown', { key: 'Backspace' });
    expect(w.emitted('remove')).toBeUndefined();
    w.unmount();
  });
  test('every control has a name: the group, each ✕, the slot', () => {
    const w = mountChips(['Fire', 'Poison']);
    expect(w.find('[role="group"]').attributes('aria-label')).toBe('Immunities');
    for (const b of w.findAll('button')) expect(b.attributes('aria-label')).toBeTruthy();
    expect(slot(w).attributes('aria-label')).toBeTruthy();
    expect(w.findAll('button')).toHaveLength(2);
    w.unmount();
  });
  test('suggestions leave out what is already in the list', () => {
    const w = mountChips(['Fire']);
    expect(w.findAll('datalist option').map((o) => o.attributes('value'))).toEqual(['Cold', 'Poisoned']);
    w.unmount();
  });
});
