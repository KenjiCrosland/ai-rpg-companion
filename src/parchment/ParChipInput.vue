<template>
  <!-- A LIST AS CHIPS: each item a chip with a ✕, an "Add…" slot at the end that suggests as the GM types. The group is
       named by `label`; each ✕ names what it removes; the slot names what it adds to. Every control is reachable by Tab. -->
  <div class="par-chip-input parchment" role="group" :aria-label="label" @click.self="focusSlot">
    <span v-for="(item, i) in modelValue" :key="`${item}-${i}`" class="par-chip-input__chip" data-chip>
      <span class="par-chip-input__text">{{ item }}</span>
      <button type="button" class="par-chip-input__x" :aria-label="`Remove ${item}`" :data-chip-remove="item" @click="remove(i)">
        <svg aria-hidden="true" width="9" height="9" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8" /></svg>
      </button>
    </span>
    <input
      :id="inputId"
      ref="slot"
      v-model="typed"
      class="par-chip-input__slot"
      type="text"
      :list="suggestions.length ? listId : undefined"
      :placeholder="placeholder"
      :aria-label="addLabel || `Add to ${label}`"
      autocomplete="off"
      v-bind="slotAttrs"
      @keydown="onKeydown"
      @input="onInput"
      @blur="commit"
    />
    <datalist v-if="suggestions.length" :id="listId">
      <option v-for="s in remaining" :key="s" :value="s" />
    </datalist>
  </div>
</template>

<script setup>
/**
 * ParChipInput — a list of short strings as chips (resistances, immunities; later languages, a save form's
 * conditions). It knows nothing about what the strings mean: it takes a list and suggestions, and emits the new list
 * (`update:modelValue`) and, for a caller that places items itself, the one item added (`add`) or removed (`remove`).
 *
 *   Enter or a comma adds what was typed (Enter does nothing else); choosing a suggestion adds it at once; leaving the
 *   slot with text in it adds it; pasting "Fire, Cold" adds both; a chip goes only by its ✕, which puts focus back in
 *   the slot; an item already in the list (whatever its case) is not added again.
 */
import { ref, computed, nextTick } from 'vue';

const props = defineProps({
  modelValue: { type: Array, default: () => [] },
  /** what the list is, for a screen reader: names the group, and the slot ("Add to Resistances") */
  label: { type: String, required: true },
  /** the slot's own name, when "Add to <label>" does not read well ("Add a resistance") */
  addLabel: { type: String, default: '' },
  suggestions: { type: Array, default: () => [] },
  placeholder: { type: String, default: 'Add…' },
  /** the slot's id, so a <label for> outside can point at it */
  inputId: { type: String, default: undefined },
  /** attributes for the slot (a test id) */
  slotAttrs: { type: Object, default: () => ({}) },
});
const emit = defineEmits(['update:modelValue', 'add', 'remove']);

const slot = ref(null);
const typed = ref('');
const listId = `par-chip-list-${Math.random().toString(36).slice(2, 10)}`;
const has = (item) => props.modelValue.some((x) => String(x).toLowerCase() === String(item).toLowerCase());
const remaining = computed(() => props.suggestions.filter((s) => !has(s)));

function addItems(items) {
  let list = [...props.modelValue];
  for (const raw of items) {
    const item = String(raw).trim();
    if (!item || list.some((x) => String(x).toLowerCase() === item.toLowerCase())) continue;
    list = [...list, item];
    emit('add', item);
  }
  if (list.length !== props.modelValue.length) emit('update:modelValue', list);
}
function commit() {
  const text = typed.value;
  typed.value = '';
  if (text.trim()) addItems(text.split(/[,;]/));
}
function onKeydown(ev) {
  if (ev.key === 'Enter' || ev.key === ',' || ev.key === ';') {
    ev.preventDefault(); // Enter must not save the sheet or press another button
    commit();
  }
}
function onInput(ev) {
  // a paste (or drop) carrying separators adds every item in it
  if (/[,;]/.test(typed.value)) { commit(); return; }
  // a suggestion chosen from the list arrives as one replacement, not as typing: add it at once
  const chosen = ev?.inputType === 'insertReplacementText' || ev?.inputType === undefined;
  if (chosen && props.suggestions.some((s) => s.toLowerCase() === typed.value.trim().toLowerCase())) commit();
}
async function remove(i) {
  const item = props.modelValue[i];
  emit('update:modelValue', props.modelValue.filter((_, j) => j !== i));
  emit('remove', item);
  await nextTick();
  slot.value?.focus();
}
const focusSlot = () => slot.value?.focus();
defineExpose({ focus: focusSlot });
</script>

<style scoped>
.par-chip-input {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  box-sizing: border-box;
  min-height: 3.6rem;
  padding: 0.4rem 0.6rem;
  background: var(--par-color-field-bg, rgba(243, 235, 218, 0.5));
  border: 0.5px solid var(--par-color-border-strong, #c9b99a);
  border-radius: var(--par-radius-md, 4px);
  cursor: text;
}
.par-chip-input:focus-within { border-color: var(--color-action-rest, #365A85); }
.par-chip-input__chip {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  height: 2.6rem;
  padding: 0 0.4rem 0 0.9rem;
  border: 1px solid var(--par-color-border-strong, #c9b99a);
  border-radius: var(--par-radius-md, 4px);
  background: var(--par-color-surface-card, #FEFBF4);
  font-family: var(--par-font-serif, 'Source Serif 4', Georgia, serif);
  font-size: 1.4rem;
  color: var(--par-color-text, #222);
  cursor: default;
}
.par-chip-input__x {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.8rem;
  height: 1.8rem;
  padding: 0;
  border: 0;
  border-radius: var(--par-radius-sm, 3px);
  background: transparent;
  color: var(--par-color-text-secondary, #555);
  cursor: pointer;
}
.par-chip-input__x:hover { background: var(--par-color-action-destructive-hover, rgba(122, 31, 31, 0.06)); color: var(--par-color-destructive, #A03333); }
.par-chip-input__x:focus-visible { outline: 2px solid var(--par-color-action-primary, #2A4D70); outline-offset: 1px; }
.par-chip-input__slot {
  flex: 1;
  min-width: 6rem;
  height: 2.6rem;
  padding: 0 0.4rem;
  border: 0;
  background: transparent;
  font-family: var(--par-font-serif, 'Source Serif 4', Georgia, serif);
  font-size: 1.4rem;
  color: var(--par-color-text, #222);
  outline: none;
}
.par-chip-input__slot::placeholder { color: var(--par-color-text-muted, #6b6b6b); }
</style>
