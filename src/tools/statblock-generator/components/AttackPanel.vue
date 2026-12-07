<template>
  <RowPanel ref="panelRef" prefix="attack" :name="headName" :sentence="sentence" :why="why" v-model:side="side" v-model:hand-text="handText"
    :before="before" :after="after" :can-remove="canRemove" :can-done="canDone"
    @done="tryApply" @cancel="$emit('cancel')" @remove="$emit('remove')">
    <AttackForm :key="formKey" ref="formRef" :sheet="sheet" :edition="edition" :initial="formInitial" :self="selfRow" />
    <template #hand-extra>
      <div class="atk-panel__name">
        <label class="atk-panel__label" for="attack-hand-name">Name</label>
        <ParInput id="attack-hand-name" :model-value="handName" data-testid="attack-hand-name" @update:model-value="(v) => (handName = v)" />
      </div>
    </template>
  </RowPanel>
</template>

<script setup>
/**
 * AN ATTACK ROW, OPEN IN PLACE (board 9 and board 2; scripts/smoke-evidence/HANDOFF-attack-form-report-2026-12-06.md). The
 * shared row panel around the Attack form, with the same by-hand switch as the Multiattack. Done emits `apply`
 * ({ mode: 'fields', name, fields } or { mode: 'text', name, text }); the editor applies it to its copy of the sheet.
 * Switching to the hand side shows the sentence the form would write; back to the form reads the typed sentence as an
 * attack when the page can, and otherwise shows the form as it was.
 */
import { ref, computed, watch, onMounted, nextTick } from 'vue';
import { ParInput } from '@/parchment';
import RowPanel from './RowPanel.vue';
import AttackForm from './AttackForm.vue';
import { attackStates, previewAttack, setAttackText, editionOfSheet } from '../format-2024/attack-edit.mjs';
import { balanceCheck } from '../format-2024/balance-check.mjs';

const props = defineProps({
  /** the editor's live sheet, a snapshot: the panel never writes to it */
  sheet: { type: Object, required: true },
  section: { type: String, required: true },
  /** the row's place in its section, or -1 for a new attack */
  index: { type: Number, default: -1 },
  /** { name, fields } to start the form from */
  initial: { type: Object, required: true },
  /** the row's sentence now ('' for a new attack) */
  text: { type: String, default: '' },
  startHand: { type: Boolean, default: false },
  canRemove: { type: Boolean, default: false },
});
const emit = defineEmits(['apply', 'cancel', 'remove']);

const edition = editionOfSheet(props.sheet);
const clone = (x) => JSON.parse(JSON.stringify(x));
const rowsIn = (sheet) => (sheet.sections ? (sheet.sections[props.section] ?? []) : (sheet.actions ?? []));
const selfRow = props.index >= 0 ? rowsIn(props.sheet)[props.index] : null;

const panelRef = ref(null);
const formRef = ref(null);
const side = ref(props.startHand ? 'hand' : 'form');
const formKey = ref(0);
const formInitial = ref(props.initial);
const handText = ref(props.text ?? '');
const handName = ref(props.initial?.name ?? '');

// the sheet with the typed sentence in the row's place, on a copy (the by-hand side's balance line and read-back)
function withText(text) {
  const copy = clone(props.sheet);
  const row = props.index >= 0 ? rowsIn(copy)[props.index] : null;
  setAttackText(copy, props.section, row, { name: handName.value || 'Attack', text });
  return { copy, index: props.index >= 0 ? props.index : rowsIn(copy).length - 1 };
}
watch(side, (to) => {
  if (to === 'hand') {
    const v = formRef.value?.value;
    if (preview.value?.text) handText.value = preview.value.text;
    if (v?.name) handName.value = v.name;
    return;
  }
  const { copy, index } = withText(handText.value);
  const read = attackStates(copy, props.section)[index];
  if (read?.fields) { formInitial.value = { name: handName.value || formInitial.value.name, fields: read.fields }; formKey.value += 1; }
});

const preview = computed(() => {
  const v = formRef.value?.value;
  if (!v) return null;
  try { return previewAttack(props.sheet, props.section, selfRow, v); } catch { return null; }
});
const headName = computed(() => (side.value === 'hand' ? handName.value : (formRef.value?.state?.name ?? props.initial?.name ?? '')).trim());
const sentence = computed(() => (side.value === 'hand' ? handText.value.trim() : (preview.value?.text ?? '')));
const why = computed(() => (side.value === 'hand' ? 'Write the sentence below.' : (formRef.value?.problem || '')));
const canDone = computed(() => (side.value === 'hand' ? !!handText.value.trim() && !!handName.value.trim() : !!preview.value));

// the balance line: the page's own check, on the sheet as it is and with the change in place
const dprOf = (sheet) => { try { return balanceCheck(sheet, { edition }).stats.find((s) => s.key === 'dpr') ?? null; } catch { return null; } };
const before = computed(() => dprOf(clone(props.sheet)));
const after = computed(() => {
  if (side.value === 'hand') return handText.value.trim() ? dprOf(withText(handText.value).copy) : null;
  return preview.value ? dprOf(preview.value.sheet) : null;
});

const result = () => {
  if (side.value === 'hand') return handText.value.trim() && handName.value.trim() ? { mode: 'text', name: handName.value.trim(), text: handText.value.trim() } : null;
  const v = formRef.value?.value;
  return v && preview.value ? { mode: 'fields', ...v } : null;
};
// what the GM has typed, complete or not: a half-filled new attack is a change worth asking about before leaving
const typed = () => JSON.stringify({ side: side.value, form: formRef.value?.state ?? null, handText: handText.value, handName: handName.value });
let opening = '';
onMounted(async () => { await nextTick(); opening = typed(); });
const dirty = () => typed() !== opening;

/** Done, or the sheet's Save with this panel open: applies when it can; otherwise focus stays here and nothing happens */
function tryApply() {
  const r = result();
  if (!r) { panelRef.value?.focus(); return false; }
  emit('apply', r);
  return true;
}
defineExpose({ tryApply, dirty });
</script>

<style scoped>
.atk-panel__name { display: flex; flex-direction: column; gap: 0.5rem; }
.atk-panel__label { font-family: var(--par-font-sans); font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--par-color-action-primary); }
.atk-panel__name :deep(.par-input) { height: 36px; border: 1px solid var(--par-color-border-deep); background: var(--par-color-callout-bg-light); }
</style>
