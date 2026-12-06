<template>
  <ParModal :opened="opened" title="Multiattack" @cancel="$emit('cancel')">
    <div v-if="opened" class="ma-dialog parchment">
      <ParTabToggle v-model="side" :options="SIDES" data-testid="ma-side" />
      <!-- the form stays mounted while the GM writes by hand, so switching back loses nothing -->
      <div v-show="side === 'form'">
        <MultiattackForm :key="formKey" ref="formRef" :sheet="sheet" :initial="formInitial" :ask-inline="askInline"
          :inline-prefill="inlinePrefill" :can-remove="canRemove" @save="(v) => $emit('save', v)" @cancel="$emit('cancel')"
          @remove="$emit('remove')" />
      </div>
      <div v-if="side === 'hand'" class="ma-hand" data-testid="ma-hand">
        <ParField label="The sentence" hint="Saving this keeps the sentence as you wrote it; the form's fields are dropped.">
          <ParTextarea v-model="handText" :rows="4" data-testid="ma-hand-text" />
        </ParField>
        <div v-if="handAfter" class="ma-hand__balance" data-testid="ma-hand-balance" :data-verdict="handAfter.verdict"
          :data-before="handBefore?.value ?? ''" :data-after="handAfter.value ?? ''">
          Damage per round <strong>{{ handBefore ? show(handBefore, handBefore.value) : '—' }} → {{ show(handAfter, handAfter.value) }}</strong>
          · {{ fieldLine(handAfter) }}
        </div>
        <div class="ma-hand__actions">
          <ParCardButton v-if="canRemove" variant="danger" data-testid="ma-hand-remove" @click="$emit('remove')">Remove Multiattack</ParCardButton>
          <span class="ma-hand__spacer" />
          <ParButton variant="secondary" data-testid="ma-hand-cancel" @click="$emit('cancel')">Cancel</ParButton>
          <ParButton variant="primary" :disabled="!handText.trim()" data-testid="ma-hand-save" @click="saveText">Save Multiattack</ParButton>
        </div>
      </div>
    </div>
  </ParModal>
</template>

<script setup>
/**
 * THE MULTIATTACK DIALOG (action forms, stage 1; the by-hand switch: scripts/smoke-evidence/HANDOFF-sheet-editor-report-2026-12-06.md,
 * section 5). Escape, the × and a click outside are Cancel. A two-way switch at the top: the form, or writing the
 * sentence by hand. Saving the form emits `save` ({ fields, inline }); saving by hand emits `save-text` ({ text }), and
 * the editor stores the text with no fields. Switching sides loses nothing until Save: to the hand side shows the
 * sentence the form would write; back to the form reads the typed sentence when the page can read it, and otherwise
 * shows the form as it was. Later row forms take the same switch.
 */
import { ref, computed, watch } from 'vue';
import { ParModal, ParTabToggle, ParField, ParTextarea, ParButton, ParCardButton } from '@/parchment';
import MultiattackForm from './MultiattackForm.vue';
import { readMultiattackText, withMultiattackText, editionOfSheet } from '../format-2024/multiattack-edit.mjs';
import { balanceCheck } from '../format-2024/balance-check.mjs';
import { show, fieldLine } from './balance-words.mjs';

const props = defineProps({
  opened: { type: Boolean, default: false },
  sheet: { type: Object, default: null },
  initial: { type: Object, default: null },
  askInline: { type: Boolean, default: false },
  inlinePrefill: { type: String, default: 'the creature' },
  canRemove: { type: Boolean, default: false },
  /** the Multiattack's sentence now, for the by-hand side ('' when the sheet has none) */
  text: { type: String, default: '' },
  /** open on the by-hand side: the page cannot read this sentence */
  startHand: { type: Boolean, default: false },
});
const emit = defineEmits(['save', 'save-text', 'cancel', 'remove']);

const SIDES = [{ value: 'form', label: 'Form' }, { value: 'hand', label: 'Write it by hand' }];
const side = ref(props.startHand ? 'hand' : 'form');
const formRef = ref(null);
const formKey = ref(0);
const formInitial = ref(props.initial);
const handText = ref(props.text ?? '');
watch(side, (to) => {
  if (to === 'hand') {
    const written = formRef.value?.preview?.text;
    if (written) handText.value = written;
    return;
  }
  const read = props.sheet ? readMultiattackText(props.sheet, handText.value) : null;
  if (read) { formInitial.value = read; formKey.value += 1; }
});

// the by-hand side's balance line: the page's own check, on the sheet as it is and with this sentence in place
const edition = computed(() => editionOfSheet(props.sheet));
const dprOf = (sheet) => { try { return balanceCheck(sheet, { edition: edition.value }).stats.find((s) => s.key === 'dpr') ?? null; } catch { return null; } };
const handBefore = computed(() => (props.sheet ? dprOf(JSON.parse(JSON.stringify(props.sheet))) : null));
const handAfter = computed(() => (props.sheet && handText.value.trim() ? dprOf(withMultiattackText(props.sheet, handText.value)) : null));

function saveText() {
  const text = handText.value.trim();
  if (text) emit('save-text', { text });
}
</script>

<style scoped>
.ma-dialog { display: flex; flex-direction: column; gap: 1rem; }
.ma-hand { display: flex; flex-direction: column; gap: 1rem; font-family: var(--par-font-serif); color: var(--par-color-text); }
.ma-hand__balance { padding-top: 0.75rem; border-top: 1px solid var(--par-color-divider); font-family: var(--par-font-sans); font-size: 14px; }
.ma-hand__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; }
.ma-hand__spacer { flex: 1; }
</style>
