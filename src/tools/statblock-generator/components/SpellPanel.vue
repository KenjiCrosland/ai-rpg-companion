<template>
  <RowPanel ref="panelRef" prefix="spell" name="Spellcasting" :sentence="sentence" :why="why" :pending="pending" v-model:side="side" v-model:hand-text="handText"
    :before="before" :after="after" :can-done="canDone" @done="tryApply" @cancel="$emit('cancel')">
    <SpellForm :key="formKey" ref="formRef" :sheet="sheet" :initial="formInitial" />
    <!-- board 5's second line: the spells in the block the check does not count -->
    <template v-if="notCounted.length" #balance-more>
      <p class="sp-panel__line" data-testid="spell-not-counted" :data-names="notCounted.join('|')">
        {{ notCounted.length }} spell{{ notCounted.length > 1 ? 's' : '' }} not counted: {{ notCounted.join(', ') }}</p>
    </template>
  </RowPanel>
</template>

<script setup>
/**
 * A NEW SPELL BLOCK, OPEN IN PLACE (board 5 and board 9; the spell block order). The shared row panel around the spell
 * block form, with the same by-hand switch as the other forms. Done emits `apply` ({ mode: 'fields', fields } or
 * { mode: 'text', text }); the editor puts a row named Spellcasting at the end of Actions. For a new block only.
 */
import { ref, computed, watch, onMounted, nextTick } from 'vue';
import RowPanel from './RowPanel.vue';
import SpellForm from './SpellForm.vue';
import { newSpellState, spellStateOf, previewSpellBlock, spellLeadOf, SPELL_ROW } from '../format-2024/spell-edit.mjs';
import { setAttackText, editionOfSheet } from '../format-2024/attack-edit.mjs';
import { readRow, rowContext, inlineForPage } from '../format-2024/row-fields.mjs';
import { spellUses } from '../format-2024/spell-damage.mjs';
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
const formInitial = ref(newSpellState(props.sheet));
const handText = ref('');

// the sheet with the typed sentence as the new row, on a copy (the by-hand side's balance lines and read-back)
function withText(text) {
  const copy = clone(props.sheet);
  const row = setAttackText(copy, 'Actions', null, { name: SPELL_ROW, text });
  return { copy, row };
}
watch(side, (to) => {
  if (to === 'hand') { if (preview.value?.text) handText.value = preview.value.text; return; }
  // back to the form: the typed sentence is read as a spell block when it is the form's own; else the form is as it was
  const { copy, row } = withText(handText.value);
  const read = readRow(row, 'Actions', rowContext(copy, { edition, inline: inlineForPage(copy) }));
  const st = spellStateOf(read?.fields, formRef.value?.state?.how ?? 0); // the choice of how often is kept
  if (st) { formInitial.value = st; formKey.value += 1; }
});

const preview = computed(() => {
  const v = formRef.value?.value;
  if (!v) return null;
  try { return previewSpellBlock(props.sheet, v.fields); } catch { return null; }
});
// board 10 (A): with no spell yet the head is the opening sentence, its DC and bonus, then "Add a spell below."
const lead = computed(() => { const ab = formRef.value?.state?.ability; try { return ab ? spellLeadOf(props.sheet, ab) : ''; } catch { return ''; } });
const sentence = computed(() => (side.value === 'hand' ? handText.value.trim() : (preview.value?.text ?? lead.value)));
const pending = computed(() => (side.value === 'form' && !preview.value ? 'Add a spell below.' : ''));
const why = computed(() => (side.value === 'hand' ? 'Write the spell block below.' : (formRef.value?.problem || '')));
const canDone = computed(() => (side.value === 'hand' ? !!handText.value.trim() : !!preview.value));

// the balance lines: the page's own check, on the sheet as it is and with the block in place
const dprOf = (sheet) => { try { return balanceCheck(sheet, { edition }).stats.find((s) => s.key === 'dpr') ?? null; } catch { return null; } };
const before = computed(() => dprOf(clone(props.sheet)));
const after = computed(() => {
  if (side.value === 'hand') return handText.value.trim() ? dprOf(withText(handText.value).copy) : null;
  return preview.value ? dprOf(preview.value.sheet) : null;
});
const notCounted = computed(() => {
  if (side.value === 'hand') return handText.value.trim() ? spellUses(handText.value, edition, 1).unpriced : [];
  return preview.value?.notCounted ?? [];
});

const result = () => {
  if (side.value === 'hand') return handText.value.trim() ? { mode: 'text', text: handText.value.trim() } : null;
  const v = formRef.value?.value;
  return v && preview.value ? { mode: 'fields', fields: v.fields } : null;
};
// what the GM has typed, complete or not: a half-built block is a change worth asking about before leaving
// (choosing how often, with no spell added, is not a change)
const typed = () => { const s = formRef.value?.state; return JSON.stringify({ side: side.value, ability: s?.ability ?? null, groups: s?.groups ?? null, handText: handText.value }); };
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
.sp-panel__line { margin: 0.4rem 0 0; font-family: var(--par-font-sans); font-size: 13px; color: var(--par-color-text); }
</style>
