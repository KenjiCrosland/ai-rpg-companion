<template>
  <!-- A ROW FORM OPEN IN PLACE (board 9; scripts/smoke-evidence/HANDOFF-attack-form-report-2026-12-06.md): the row becomes this panel
       under its own sentence. Head: the sentence, updating as the form changes. Then the Form / Write it by hand switch,
       the form or the text box, the balance line, and a foot with Remove, Cancel and Done. Escape is Cancel. -->
  <div ref="root" class="row-panel parchment" role="group" :aria-label="`Edit ${name || 'row'}`" tabindex="-1"
    :data-testid="`${prefix}-panel`" @keydown.esc.stop.prevent="$emit('cancel')">
    <div class="row-panel__head" :data-testid="`${prefix}-preview`">
      <p v-if="sentence" class="row-panel__sentence"><strong>{{ name }}.</strong> <span v-html="md(sentence)"></span><template v-if="pending"><br><span class="row-panel__sentence--empty">{{ pending }}</span></template></p>
      <p v-else class="row-panel__sentence row-panel__sentence--empty">{{ why }}</p>
    </div>
    <div class="row-panel__body">
      <ParTabToggle :model-value="side" :options="SIDES" :data-testid="`${prefix}-side`" @update:model-value="(v) => $emit('update:side', v)" />
      <!-- the form stays mounted while the GM writes by hand, so switching back loses nothing -->
      <div v-show="side === 'form'"><slot /></div>
      <div v-if="side === 'hand'" class="row-panel__hand" :data-testid="`${prefix}-hand`">
        <slot name="hand-extra" />
        <div class="row-panel__field">
          <label class="row-panel__label" :for="`${prefix}-hand-text`">The sentence</label>
          <ParTextarea :id="`${prefix}-hand-text`" :model-value="handText" :rows="4" :data-testid="`${prefix}-hand-text`"
            @update:model-value="(v) => $emit('update:handText', v)" />
          <span class="row-panel__note">Saving this keeps the sentence as you wrote it; the form's fields are dropped.</span>
        </div>
      </div>
      <!-- damage per round before → after; a form may add its own line below it (the Save form's DC) -->
      <div v-if="after || $slots['balance-more']" class="row-panel__balance" :data-testid="side === 'hand' ? `${prefix}-hand-balance` : `${prefix}-balance`"
        :data-verdict="after?.verdict" :data-before="before?.value ?? ''" :data-after="after?.value ?? ''">
        <p v-if="after" class="row-panel__balance-line">Damage per round <b>{{ before ? show(before, before.value) : '—' }} → {{ show(after, after.value) }}</b> · {{ fieldLine(after) }}</p>
        <slot name="balance-more" />
        <p v-if="counted && side === 'form'" class="row-panel__note" :data-testid="`${prefix}-counted`">Counted as {{ counted }}</p>
      </div>
      <div class="row-panel__foot">
        <ParCardButton v-if="canRemove" variant="muted" size="small" class="row-panel__btn row-panel__btn--quiet"
          :data-testid="side === 'hand' ? `${prefix}-hand-remove` : `${prefix}-form-remove`" @click="$emit('remove')">Remove {{ name || 'row' }}</ParCardButton>
        <span class="row-panel__spacer" />
        <ParCardButton variant="muted" class="row-panel__btn row-panel__btn--quiet" :data-testid="side === 'hand' ? `${prefix}-hand-cancel` : `${prefix}-cancel`"
          @click="$emit('cancel')">Cancel</ParCardButton>
        <ParCardButton variant="primary" class="row-panel__btn" :disabled="!canDone" :data-testid="side === 'hand' ? `${prefix}-hand-save` : `${prefix}-save`"
          @click="$emit('done')">Done</ParCardButton>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * THE SHELL EVERY ROW FORM OPENS IN (the Multiattack, the Attack form, the Save form, the spell block form). It holds no rules: the
 * panel around a form (`MultiattackPanel`, `AttackPanel`) passes the sentence, why it cannot be written yet, the
 * balance line, and answers Done, Cancel and Remove. Test ids take `prefix` ("ma", "attack") so a form's tests keep
 * their names.
 */
import { ref, onMounted } from 'vue';
import { ParTabToggle, ParTextarea, ParCardButton } from '@/parchment';
import { show, fieldLine } from './balance-words.mjs';

defineProps({
  prefix: { type: String, required: true },
  /** the row's name, bold in the head */
  name: { type: String, default: '' },
  /** the sentence as it will print, or '' when the form cannot be written yet */
  sentence: { type: String, default: '' },
  /** why it cannot be written yet, in the sentence's place */
  why: { type: String, default: '' },
  /** a muted line after the sentence, while the row is not finished (the spell block's "Add a spell below.") */
  pending: { type: String, default: '' },
  side: { type: String, default: 'form' },
  handText: { type: String, default: '' },
  /** the damage per round before and after, as the page's balance check reads them */
  before: { type: Object, default: null },
  after: { type: Object, default: null },
  counted: { type: String, default: '' },
  canRemove: { type: Boolean, default: false },
  canDone: { type: Boolean, default: true },
});
defineEmits(['update:side', 'update:handText', 'done', 'cancel', 'remove']);
const SIDES = [{ value: 'form', label: 'Form' }, { value: 'hand', label: 'Write it by hand' }];

// the sentence's markdown (print's italics), escaped first: rows are model or GM text, never trusted markup
// a spell block's lines ("- **At Will:** …") show one to a line, without the list mark
const md = (t) => String(t ?? '').replace(/^- /gm, '').replace(/\n\n+/g, '\n').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*\n]+)\*/g, '<em>$1</em>');

const root = ref(null);
// focus goes into the panel when it opens: its first field, or the panel itself
function focusFirst() {
  const el = root.value?.querySelector('input, select, textarea') ?? root.value;
  el?.focus({ preventScroll: false });
}
onMounted(focusFirst);
defineExpose({ focus: focusFirst, root });
</script>

<style scoped>
/* BOARD 9: a bordered panel in the row's place; its head is the row's sentence on the score panel's tint */
.row-panel { margin: 0.6rem 0; border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md); background: var(--par-color-surface); box-shadow: 0 1px 3px rgba(90, 60, 30, 0.08); outline: none; }
.row-panel:focus-visible { outline: 2px solid var(--par-color-action-primary); outline-offset: 2px; }
.row-panel__head { padding: 1.2rem 1.4rem; border-bottom: 1px solid var(--par-color-border-strong); border-radius: var(--par-radius-md) var(--par-radius-md) 0 0; background: var(--par-color-callout-bg); }
.row-panel__sentence { margin: 0; font-family: var(--par-font-serif); font-size: 16px; line-height: 1.55; color: var(--par-color-text); white-space: pre-line; }
.row-panel__sentence strong { font-weight: 600; font-style: italic; }
.row-panel__sentence--empty { font-style: italic; color: var(--par-color-text-secondary); }
.row-panel__body { display: flex; flex-direction: column; gap: 1.4rem; padding: 1.4rem; }
.row-panel__hand { display: flex; flex-direction: column; gap: 1.2rem; }
.row-panel__field { display: flex; flex-direction: column; gap: 0.5rem; }
.row-panel__label { font-family: var(--par-font-sans); font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--par-color-action-primary); }
.row-panel__note { margin: 0; font-family: var(--par-font-sans); font-size: 12px; line-height: 1.4; color: var(--par-color-text-secondary); }
.row-panel__balance { padding-top: 1.2rem; border-top: 1px solid var(--par-color-border-strong); }
.row-panel__balance-line { margin: 0; font-family: var(--par-font-sans); font-size: 13px; color: var(--par-color-text); }
.row-panel__foot { display: flex; flex-wrap: wrap; align-items: center; gap: 0.8rem; padding-top: 1.2rem; border-top: 1px solid var(--par-color-border-strong); }
.row-panel__spacer { flex: 1; }
.row-panel .row-panel__btn { height: 34px; }
.row-panel .row-panel__btn--quiet { border-color: var(--par-color-border-deep); color: var(--par-color-text-secondary); }
</style>
