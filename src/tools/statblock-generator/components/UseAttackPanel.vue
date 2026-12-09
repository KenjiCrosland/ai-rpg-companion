<template>
  <RowPanel ref="panelRef" prefix="use-attack" :name="headName" :sentence="sentence" :why="why" v-model:side="side" v-model:hand-text="handText"
    :before="before" :after="after" :can-done="canDone" @done="tryApply" @cancel="$emit('cancel')">
    <UseAttackForm :key="formKey" ref="formRef" :sheet="sheet" :initial="formInitial" />
    <template #hand-extra>
      <div class="ua-panel__name">
        <label class="ua-panel__label" for="use-attack-hand-name">Name</label>
        <ParInput id="use-attack-hand-name" :model-value="handName" data-testid="use-attack-hand-name" @update:model-value="(v) => (handName = v)" />
      </div>
    </template>
    <!-- board 7's second line: how often the check counts this action -->
    <template v-if="countLine" #balance-more>
      <p class="ua-panel__line" data-testid="use-attack-counted" :data-times="count?.counted ? count.times : 0">{{ countLine }}</p>
    </template>
  </RowPanel>
</template>

<script setup>
/**
 * A NEW LEGENDARY ACTION THAT USES AN ATTACK, OPEN IN PLACE (boards 7 and 9; the legendary actions order). The shared row
 * panel around the form, with the by-hand switch the other forms have. Done emits `apply` ({ mode: 'fields', name,
 * fields, once } or { mode: 'text', name, text }); the editor puts the row at the end of Legendary Actions.
 */
import { ref, computed, watch, onMounted, nextTick } from 'vue';
import { ParInput } from '@/parchment';
import RowPanel from './RowPanel.vue';
import UseAttackForm from './UseAttackForm.vue';
import { previewLegendary, legendaryCount, LEGENDARY } from '../format-2024/legendary-edit.mjs';
import { setAttackText, editionOfSheet } from '../format-2024/attack-edit.mjs';
import { readRow, rowContext, inlineForPage } from '../format-2024/row-fields.mjs';
import { balanceCheck } from '../format-2024/balance-check.mjs';

const props = defineProps({
  /** the editor's live sheet, a snapshot: the panel never writes to it */
  sheet: { type: Object, required: true },
});
const emit = defineEmits(['apply', 'cancel']);

const edition = editionOfSheet(props.sheet);
const clone = (x) => JSON.parse(JSON.stringify(x));
const panelRef = ref(null);
const formRef = ref(null);
const side = ref('form');
const formKey = ref(0);
const formInitial = ref(null);
const handText = ref('');
const handName = ref('');

function withText(text) {
  const copy = clone(props.sheet);
  const row = setAttackText(copy, LEGENDARY, null, { name: handName.value || 'Legendary Action', text });
  return { copy, row };
}
watch(side, (to) => {
  if (to === 'hand') {
    if (preview.value?.text) handText.value = preview.value.text;
    if (formRef.value?.fullName) handName.value = formRef.value.fullName;
    return;
  }
  // back to the form: the typed sentence is read as "use an attack" when it is one; else the form is as it was
  const { copy, row } = withText(handText.value);
  const read = readRow({ ...row, text: row.text ?? row.description }, LEGENDARY, rowContext(copy, { edition, inline: inlineForPage(copy) }));
  if (read?.fields?.kind === 'use-attack') {
    const cost = Number(/\(Costs (\d+) Actions?\)/i.exec(handName.value)?.[1] ?? 1);
    formInitial.value = { row: read.fields.row, name: handName.value.replace(/\s*\(Costs \d+ Actions?\)\s*$/i, ''), before: read.fields.before ?? '', cost, once: !!read.once };
    formKey.value += 1;
  }
});

const preview = computed(() => {
  const v = formRef.value?.value;
  if (!v) return null;
  try { return previewLegendary(props.sheet, v); } catch { return null; }
});
const headName = computed(() => (side.value === 'hand' ? handName.value : (formRef.value?.fullName ?? '')).trim());
const sentence = computed(() => (side.value === 'hand' ? handText.value.trim() : (preview.value?.text ?? '')));
const why = computed(() => (side.value === 'hand' ? 'Write the sentence below.' : (formRef.value?.problem || '')));
const canDone = computed(() => (side.value === 'hand' ? !!handText.value.trim() && !!handName.value.trim() : !!preview.value));

const dprOf = (sheet) => { try { return balanceCheck(sheet, { edition }).stats.find((s) => s.key === 'dpr') ?? null; } catch { return null; } };
const before = computed(() => dprOf(clone(props.sheet)));
const after = computed(() => {
  if (side.value === 'hand') return handText.value.trim() ? dprOf(withText(handText.value).copy) : null;
  return preview.value ? dprOf(preview.value.sheet) : null;
});
const count = computed(() => (side.value === 'form' && preview.value ? legendaryCount(preview.value.sheet, formRef.value?.fullName) : null));
const countLine = computed(() => {
  const c = count.value;
  if (!c) return '';
  if (c.counted) return c.times > 1 ? `Counted ${c.times} times a round: ${c.amount}.` : `Counted once a round: ${c.amount}.`;
  return `${c.by} deals more as a legendary action (${c.amount} a round), so the check counts that one.`;
});

const result = () => {
  if (side.value === 'hand') return handText.value.trim() && handName.value.trim() ? { mode: 'text', name: handName.value.trim(), text: handText.value.trim() } : null;
  const v = formRef.value?.value;
  return v && preview.value ? { mode: 'fields', ...v } : null;
};
const typed = () => JSON.stringify({ side: side.value, name: formRef.value?.state?.name ?? '', before: formRef.value?.state?.before ?? '', handText: handText.value, handName: handName.value });
let opening = '';
onMounted(async () => { await nextTick(); opening = typed(); });
const dirty = () => typed() !== opening;

function tryApply() {
  const r = result();
  if (!r) { panelRef.value?.focus(); return false; }
  emit('apply', r);
  return true;
}
defineExpose({ tryApply, dirty });
</script>

<style scoped>
.ua-panel__name { display: flex; flex-direction: column; gap: 0.5rem; }
.ua-panel__label { font-family: var(--par-font-sans); font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--par-color-action-primary); }
.ua-panel__name :deep(.par-input) { height: 36px; border: 1px solid var(--par-color-border-deep); background: var(--par-color-callout-bg-light); }
.ua-panel__line { margin: 0.4rem 0 0; font-family: var(--par-font-sans); font-size: 13px; color: var(--par-color-text); }
</style>
