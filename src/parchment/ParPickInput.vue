<template>
  <!-- CHIPS AND A PICK LIST (the board "pick it, don't type it", 14 December): the caller's chips in the default slot, then
       an "Add…" box that offers a short list as the GM types. ↓ ↑ move through it, Enter picks, Escape closes. A combobox
       with a listbox, so a screen reader hears each option and how many there are. -->
  <div class="par-pick-input parchment" role="group" :aria-label="label" @click.self="focus">
    <slot />
    <span class="par-pick-input__slot-wrap">
      <input
        :id="inputId"
        ref="box"
        :value="query"
        class="par-pick-input__slot"
        type="text"
        role="combobox"
        :aria-label="addLabel || `Add to ${label}`"
        :aria-expanded="open ? 'true' : 'false'"
        :aria-controls="listId"
        :aria-activedescendant="open && options[hi] ? `${listId}-${hi}` : undefined"
        aria-autocomplete="list"
        autocomplete="off"
        :placeholder="placeholder"
        v-bind="slotAttrs"
        @input="onInput"
        @keydown="onKeydown"
        @focus="focused = true"
        @blur="onBlur"
      />
      <ul v-show="open" :id="listId" class="par-pick-input__menu" role="listbox" :aria-label="label">
        <li v-for="(o, i) in options" :id="`${listId}-${i}`" :key="o.value" role="option" :aria-selected="i === hi ? 'true' : 'false'"
          class="par-pick-input__option" :class="{ 'par-pick-input__option--hi': i === hi }" :data-option="o.value"
          @mousedown.prevent="pick(i)" @mousemove="hi = i">
          <span>{{ o.text }}</span><small v-if="o.detail" class="par-pick-input__detail">{{ o.detail }}</small>
        </li>
      </ul>
    </span>
  </div>
</template>

<script setup>
/**
 * ParPickInput — chips the caller draws, and an "Add…" box with a pick list. It knows nothing about what the options
 * mean: the caller filters them from `query` (v-model:query) and acts on `pick` (an option chosen), `enter` (Enter with
 * nothing to pick) or `leave` (the box left with text in it). Options: [{ value, text, detail? }]; the first is highlighted.
 */
import { ref, computed, watch } from 'vue';

const props = defineProps({
  query: { type: String, default: '' },
  options: { type: Array, default: () => [] },
  label: { type: String, required: true },
  addLabel: { type: String, default: '' },
  placeholder: { type: String, default: 'Add…' },
  inputId: { type: String, default: undefined },
  slotAttrs: { type: Object, default: () => ({}) },
});
const emit = defineEmits(['update:query', 'pick', 'enter', 'leave']);

const box = ref(null);
const hi = ref(0);
const focused = ref(false);
const listId = `par-pick-list-${Math.random().toString(36).slice(2, 10)}`;
const open = computed(() => focused.value && !!props.query.trim() && props.options.length > 0);
watch(() => props.options, () => { hi.value = 0; });

function onInput(ev) { emit('update:query', ev.target.value); }
function pick(i) {
  const o = props.options[i];
  if (o) emit('pick', o);
}
function onKeydown(ev) {
  if (ev.key === 'ArrowDown' && props.options.length) { ev.preventDefault(); hi.value = (hi.value + 1) % props.options.length; }
  else if (ev.key === 'ArrowUp' && props.options.length) { ev.preventDefault(); hi.value = (hi.value - 1 + props.options.length) % props.options.length; }
  else if (ev.key === 'Enter') {
    ev.preventDefault(); // Enter must not save the sheet or press another button
    if (open.value) pick(hi.value); else if (props.query.trim()) emit('enter', props.query);
  } else if (ev.key === 'Escape' && props.query) { ev.stopPropagation(); emit('update:query', ''); }
}
// leaving the box with text in it hands the text on (`leave`), as ParChipInput adds what is left in its slot
function onBlur() { focused.value = false; if (props.query.trim()) emit('leave', props.query); }
const focus = () => box.value?.focus();
defineExpose({ focus });
</script>

<style scoped>
.par-pick-input {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  min-height: 40px;
  padding: 5px 6px;
  background: var(--par-color-field-bg, rgba(243, 235, 218, 0.5));
  border: 0.5px solid var(--par-color-border-strong, #c9b99a);
  border-radius: var(--par-radius-md, 4px);
  cursor: text;
}
.par-pick-input:focus-within { border-color: var(--color-action-rest, #365A85); }
.par-pick-input__slot-wrap { position: relative; flex: 1; min-width: 90px; display: flex; }
.par-pick-input__slot {
  flex: 1;
  min-width: 0;
  height: 30px;
  padding: 0 4px;
  border: 0;
  background: transparent;
  font-family: var(--par-font-serif, 'Source Serif 4', Georgia, serif);
  font-size: 14.5px;
  color: var(--par-color-text, #222);
  outline: none;
}
.par-pick-input__slot::placeholder { color: var(--par-color-text-muted, #6b6b6b); }
.par-pick-input__menu {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  z-index: 20;
  min-width: 260px;
  max-width: min(360px, 90vw);
  margin: 0;
  padding: 0;
  list-style: none;
  background: var(--par-color-surface-card, #FEFBF4);
  border: 1px solid var(--color-action-rest, #365A85);
  border-radius: var(--par-radius-md, 4px);
  box-shadow: 0 6px 16px rgba(40, 30, 10, 0.18);
  overflow: hidden;
}
.par-pick-input__option {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 18px;
  min-height: 44px;
  padding: 0 12px;
  font-family: var(--par-font-serif, 'Source Serif 4', Georgia, serif);
  font-size: 15px;
  color: var(--par-color-text, #222);
  cursor: pointer;
  align-items: center;
}
.par-pick-input__option--hi { background: var(--par-color-action-primary-hover-bg, rgba(42, 77, 112, 0.08)); }
.par-pick-input__detail {
  font-family: var(--par-font-sans, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif);
  font-size: 12.5px;
  color: var(--par-color-text-secondary, #555);
  white-space: nowrap;
}
</style>
