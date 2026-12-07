<template>
  <RowPanel ref="panelRef" prefix="ma" name="Multiattack" :sentence="sentence" :why="why" v-model:side="side" v-model:hand-text="handText"
    :before="before" :after="after" :counted="side === 'form' ? (formRef?.counted ?? '') : ''" :can-remove="canRemove" :can-done="canDone"
    @done="tryApply" @cancel="$emit('cancel')" @remove="$emit('remove')">
    <MultiattackForm :key="formKey" ref="formRef" :sheet="sheet" :initial="formInitial" :ask-inline="askInline" :inline-prefill="inlinePrefill"
      :quick="quick" @add-quick="(q) => quick.push(q)" />
  </RowPanel>
</template>

<script setup>
/**
 * THE MULTIATTACK, OPEN IN PLACE (board 9; scripts/smoke-evidence/HANDOFF-attack-form-report-2026-12-06.md). It replaces the
 * stage 1 dialog: the same form and the same by-hand switch, in the shared row panel under the row. Done emits
 * `apply` ({ mode: 'fields', fields, inline } or { mode: 'text', text }); the editor applies it to its copy of the
 * sheet. Switching sides loses nothing until Done: to the hand side shows the sentence the form would write; back to
 * the form reads the typed sentence when the page can read it, and otherwise shows the form as it was.
 */
import { ref, computed, watch, onMounted, nextTick } from 'vue';
import RowPanel from './RowPanel.vue';
import MultiattackForm from './MultiattackForm.vue';
import { readMultiattackText, withMultiattackText, editionOfSheet } from '../format-2024/multiattack-edit.mjs';
import { balanceCheck } from '../format-2024/balance-check.mjs';

const props = defineProps({
  /** the editor's live sheet, a snapshot: the form never writes to it */
  sheet: { type: Object, required: true },
  initial: { type: Object, default: null },
  askInline: { type: Boolean, default: false },
  inlinePrefill: { type: String, default: 'the creature' },
  canRemove: { type: Boolean, default: false },
  /** the Multiattack's sentence now ('' for a new one) */
  text: { type: String, default: '' },
  /** open on the by-hand side: the page cannot read this sentence */
  startHand: { type: Boolean, default: false },
});
const emit = defineEmits(['apply', 'cancel', 'remove']);

const panelRef = ref(null);
const formRef = ref(null);
const side = ref(props.startHand ? 'hand' : 'form');
const formKey = ref(0);
const formInitial = ref(props.initial);
const handText = ref(props.text ?? '');
// the quick attacks made in this visit: held here, so switching to the hand side and back keeps them (the quick attack order)
const quick = ref([]);
watch(side, (to) => {
  if (to === 'hand') {
    const written = formRef.value?.preview?.text;
    if (written) handText.value = written;
    return;
  }
  const read = readMultiattackText(props.sheet, handText.value);
  if (read) { formInitial.value = read; formKey.value += 1; }
});

// the head's sentence, and why there is none yet
const sentence = computed(() => (side.value === 'hand' ? handText.value.trim() : (formRef.value?.preview?.text ?? '')));
const why = computed(() => (side.value === 'hand' ? 'Write the sentence below.' : (formRef.value?.invalidWhy || '')));
const canDone = computed(() => (side.value === 'hand' ? !!handText.value.trim() : !!formRef.value?.value));

// the balance line: the page's own check, on the sheet as it is and with the change in place
const edition = computed(() => editionOfSheet(props.sheet));
const dprOf = (sheet) => { try { return balanceCheck(sheet, { edition: edition.value }).stats.find((s) => s.key === 'dpr') ?? null; } catch { return null; } };
const before = computed(() => dprOf(JSON.parse(JSON.stringify(props.sheet))));
const after = computed(() => {
  if (side.value === 'hand') return handText.value.trim() ? dprOf(withMultiattackText(props.sheet, handText.value)) : null;
  return formRef.value?.afterCheck?.stats?.find((s) => s.key === 'dpr') ?? null;
});

// what Done would store, so the page can ask before a changed panel is left behind
const result = () => (side.value === 'hand'
  ? (handText.value.trim() ? { mode: 'text', text: handText.value.trim() } : null)
  : (formRef.value?.value ? { mode: 'fields', ...formRef.value.value } : null));
let opening = '';
onMounted(async () => { await nextTick(); opening = JSON.stringify(result()); });
const dirty = () => JSON.stringify(result()) !== opening;

/** Done, or the sheet's Save with this panel open: applies when it can; otherwise focus stays here and nothing happens */
function tryApply() {
  const r = result();
  if (!r) { panelRef.value?.focus(); return false; }
  emit('apply', r);
  return true;
}
defineExpose({ tryApply, dirty });
</script>
