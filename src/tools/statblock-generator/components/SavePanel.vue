<template>
  <RowPanel ref="panelRef" prefix="save" :name="headName" :sentence="sentence" :why="why" v-model:side="side" v-model:hand-text="handText"
    :before="before" :after="after" :can-done="canDone" @done="tryApply" @cancel="$emit('cancel')">
    <SaveForm :key="formKey" ref="formRef" :sheet="sheet" :initial="formInitial" :legendary="section === 'Legendary Actions'" />
    <template #hand-extra>
      <div class="sv-panel__name">
        <label class="sv-panel__label" for="save-hand-name">Name</label>
        <ParInput id="save-hand-name" :model-value="handName" data-testid="save-hand-name" @update:model-value="(v) => (handName = v)" />
      </div>
    </template>
    <!-- board 4's second line: this save's own DC against the typical save DC for the sheet's CR -->
    <template v-if="dcLine" #balance-more>
      <p class="sv-panel__line" data-testid="save-dc-line" :data-verdict="dcLine.verdict" :data-value="dcLine.value">
        Save DC <b>{{ dcLine.value }}</b> · {{ fieldLine(dcLine) }}</p>
    </template>
  </RowPanel>
</template>

<script setup>
/**
 * A NEW SAVE, OPEN IN PLACE (board 4 and board 9; scripts/smoke-evidence/HANDOFF-save-form-report-2026-12-06.md). The shared row panel around
 * the Save form, with the same by-hand switch as the Attack form. Done emits `apply` ({ mode: 'fields', name, fields }
 * or { mode: 'text', name, text }); the editor puts the row at the end of its section. For a new row only.
 */
import { ref, computed, watch, onMounted, nextTick } from 'vue';
import { ParInput } from '@/parchment';
import RowPanel from './RowPanel.vue';
import SaveForm from './SaveForm.vue';
import { fieldLine } from './balance-words.mjs';
import { newSaveState, saveStateOf, previewSave } from '../format-2024/save-edit.mjs';
import { setAttackText, editionOfSheet } from '../format-2024/attack-edit.mjs';
import { readRow, rowContext, inlineForPage } from '../format-2024/row-fields.mjs';
import { balanceCheck, judgeValue } from '../format-2024/balance-check.mjs';

const props = defineProps({
  /** the editor's live sheet, a snapshot: the panel never writes to it */
  sheet: { type: Object, required: true },
  section: { type: String, required: true },
  /** the form's starting state, when the page asks for one (the maker's signature slot); else a new save */
  initial: { type: Object, default: null },
});
const emit = defineEmits(['apply', 'cancel']);

const edition = editionOfSheet(props.sheet);
const clone = (x) => JSON.parse(JSON.stringify(x));

const panelRef = ref(null);
const formRef = ref(null);
const side = ref('form');
const formKey = ref(0);
const formInitial = ref(props.initial ?? newSaveState(props.sheet));
const handText = ref('');
const handName = ref('');

// the sheet with the typed sentence as the new row, on a copy (the by-hand side's balance line and read-back)
function withText(text) {
  const copy = clone(props.sheet);
  const row = setAttackText(copy, props.section, null, { name: handName.value || 'Save', text });
  return { copy, row };
}
watch(side, (to) => {
  if (to === 'hand') {
    if (preview.value?.text) handText.value = preview.value.text;
    if (formRef.value?.fullName) handName.value = formRef.value.fullName;
    return;
  }
  // back to the form: the typed sentence is read as a save when it is one the form can show; else the form is as it was
  const { copy, row } = withText(handText.value);
  const ctx = rowContext(copy, { edition, inline: inlineForPage(copy) });
  const read = readRow(row, props.section, ctx);
  const st = read?.fields ? saveStateOf({ name: handName.value, fields: read.fields }, props.sheet) : null;
  if (st) { formInitial.value = st; formKey.value += 1; }
});

const preview = computed(() => {
  const v = formRef.value?.value;
  if (!v) return null;
  try { return previewSave(props.sheet, props.section, v); } catch { return null; }
});
const headName = computed(() => (side.value === 'hand' ? handName.value : (formRef.value?.fullName ?? '')).trim());
const sentence = computed(() => (side.value === 'hand' ? handText.value.trim() : (preview.value?.text ?? '')));
const why = computed(() => (side.value === 'hand' ? 'Write the sentence below.' : (formRef.value?.problem || '')));
const canDone = computed(() => (side.value === 'hand' ? !!handText.value.trim() && !!handName.value.trim() : !!preview.value));

// the balance lines: the page's own check, on the sheet as it is and with the new row in place
const dprOf = (sheet) => { try { return balanceCheck(sheet, { edition }).stats.find((s) => s.key === 'dpr') ?? null; } catch { return null; } };
const before = computed(() => dprOf(clone(props.sheet)));
const after = computed(() => {
  if (side.value === 'hand') return handText.value.trim() ? dprOf(withText(handText.value).copy) : null;
  return preview.value ? dprOf(preview.value.sheet) : null;
});
const dcLine = computed(() => {
  const dc = side.value === 'form' ? formRef.value?.dc : null;
  if (dc == null || !preview.value) return null;
  try { return judgeValue(preview.value.sheet, 'dc', dc, { edition }); } catch { return null; }
});

const result = () => {
  if (side.value === 'hand') return handText.value.trim() && handName.value.trim() ? { mode: 'text', name: handName.value.trim(), text: handText.value.trim() } : null;
  const v = formRef.value?.value;
  return v && preview.value ? { mode: 'fields', ...v } : null;
};
// what the GM has typed, complete or not: a half-filled new save is a change worth asking about before leaving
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
.sv-panel__name { display: flex; flex-direction: column; gap: 0.5rem; }
.sv-panel__label { font-family: var(--par-font-sans); font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--par-color-action-primary); }
.sv-panel__name :deep(.par-input) { height: 36px; border: 1px solid var(--par-color-border-deep); background: var(--par-color-callout-bg-light); }
.sv-panel__line { margin: 0.4rem 0 0; font-family: var(--par-font-sans); font-size: 13px; color: var(--par-color-text); }
</style>
