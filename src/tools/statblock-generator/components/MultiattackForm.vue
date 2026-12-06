<template>
  <div class="ma-form parchment" data-testid="ma-form">
    <p v-if="!choices.length" class="ma-form__empty" data-testid="ma-no-attacks">
      There are no attacks on this sheet to pick yet. Add an attack to Actions first, then build the Multiattack.
    </p>

    <template v-else>
      <fieldset class="ma-form__group">
        <legend class="ma-form__legend">Each turn it makes</legend>
        <div v-for="(line, i) in lines" :key="line.key" class="ma-form__line" :data-testid="`ma-line-${i}`">
          <label class="ma-form__count">
            <span class="ma-form__sr">How many, line {{ i + 1 }}</span>
            <ParInput v-model="line.count" type="number" min="1" max="10" :data-testid="`ma-line-count-${i}`" />
          </label>
          <span class="ma-form__times" aria-hidden="true">×</span>
          <label v-if="!line.choice" class="ma-form__pick">
            <span class="ma-form__sr">Attack, line {{ i + 1 }}</span>
            <ParSelect v-model="line.rows[0]" :options="attackOptions" :data-testid="`ma-line-attack-${i}`" />
          </label>
          <div v-else class="ma-form__choice" role="group" :aria-label="`Any of these, line ${i + 1}`" :data-testid="`ma-line-choice-${i}`">
            <span class="ma-form__choice-label">any of</span>
            <ParCheckbox v-for="c in choices" :key="c.id" :model-value="line.rows.includes(c.id)"
              :data-testid="`ma-choice-${i}-${c.id}`" @update:model-value="(on) => toggleChoice(line, c.id, on)">
              {{ c.name }} · {{ c.avg }}
            </ParCheckbox>
          </div>
          <button type="button" class="ma-form__remove-line" :aria-label="`Remove line ${i + 1}`" :data-testid="`ma-line-remove-${i}`" @click="removeLine(i)">
            <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8" /></svg>
          </button>
        </div>
        <div class="ma-form__adds">
          <ParCardButton variant="create" size="small" data-testid="ma-add-line" @click="addLine(false)">+ Add a line</ParCardButton>
          <ParCardButton variant="create" size="small" data-testid="ma-add-choice" @click="addLine(true)">+ Add a choice ("any of…")</ParCardButton>
        </div>
      </fieldset>

      <div class="ma-form__row">
        <ParField label="It can replace one attack with">
          <ParSelect v-model="replace" :options="otherOptions" data-testid="ma-replace" />
        </ParField>
        <ParField label="…and it also uses">
          <ParSelect v-model="also" :options="otherOptions" data-testid="ma-also" />
        </ParField>
      </div>

      <ParField v-if="askInline" label="Called in sentences" hint="How the rows name this monster mid-sentence: “the dragon”, or a name like “Marta”.">
        <ParInput v-model="inlineText" data-testid="ma-inline" />
      </ParField>
    </template>

    <div class="ma-form__result">
      <div class="ma-form__preview" data-testid="ma-preview">
        <span class="ma-form__preview-label">As it will print</span>
        <p v-if="preview" class="ma-form__sentence"><strong>Multiattack.</strong> {{ preview.text }}</p>
        <p v-else class="ma-form__sentence ma-form__sentence--empty">{{ invalidWhy }}</p>
      </div>
      <div v-if="dprAfter" class="ma-form__balance" data-testid="ma-balance" :data-verdict="dprAfter.verdict"
        :data-before="dprBefore?.value ?? ''" :data-after="dprAfter.value ?? ''">
        <p class="ma-form__balance-line">
          Damage per round <strong>{{ dprBefore ? show(dprBefore, dprBefore.value) : '—' }} → {{ show(dprAfter, dprAfter.value) }}</strong>
          · {{ fieldLine(dprAfter) }}
        </p>
        <p v-if="counted" class="ma-form__counted" data-testid="ma-counted">Counted as {{ counted }}</p>
      </div>
    </div>

    <div class="ma-form__actions">
      <ParCardButton v-if="canRemove" variant="danger" data-testid="ma-form-remove" @click="$emit('remove')">Remove Multiattack</ParCardButton>
      <span class="ma-form__spacer" />
      <ParButton variant="secondary" data-testid="ma-cancel" @click="$emit('cancel')">Cancel</ParButton>
      <ParButton variant="primary" :disabled="!preview" data-testid="ma-save" @click="save">Save Multiattack</ParButton>
    </div>
  </div>
</template>

<script setup>
/**
 * THE MULTIATTACK FORM (action forms, stage 1: scripts/smoke-evidence/HANDOFF-action-forms-stage-1-report-2026-12-04.md).
 * Knows nothing of the modal around it: the maker will use it in its own layout. It reads the sheet it is given and
 * emits what the GM built; the card applies it (`applyMultiattack`). Every sentence and figure comes from the shared
 * readers: the writer (`previewMultiattack`) and the page's balance check.
 */
import { ref, computed } from 'vue';
import { ParInput, ParSelect, ParCheckbox, ParField, ParCardButton, ParButton } from '@/parchment';
import { attackChoices, otherActionChoices, previewMultiattack, editionOfSheet } from '../format-2024/multiattack-edit.mjs';
import { balanceCheck } from '../format-2024/balance-check.mjs';
import { show, fieldLine } from './balance-words.mjs';

const props = defineProps({
  /** the card's edit copy, in its own page shape (a snapshot: the form never writes to it) */
  sheet: { type: Object, required: true },
  /** the fields to start from: the saved ones, the ones read from the text, or null for an empty form */
  initial: { type: Object, default: null },
  /** the sheet records no name for the monster in sentences: ask for one */
  askInline: { type: Boolean, default: false },
  inlinePrefill: { type: String, default: 'the creature' },
  canRemove: { type: Boolean, default: false },
});
const emit = defineEmits(['save', 'cancel', 'remove']);

const choices = computed(() => attackChoices(props.sheet));
const attackOptions = computed(() => choices.value.map((c) => ({ value: c.id, label: `${c.name} · ${c.avg} damage` })));
const otherOptions = computed(() => [{ value: '', label: 'Nothing' }, ...otherActionChoices(props.sheet).map((c) => ({ value: c.id, label: c.name }))]);

let keys = 0;
const startLines = () => {
  const ids = new Set(choices.value.map((c) => c.id));
  const from = (props.initial?.lines ?? []).map((l) => ({ key: keys++, count: l.count, rows: l.rows.filter((id) => ids.has(id)), choice: l.rows.length > 1 }));
  if (from.length) return from;
  return choices.value.length ? [{ key: keys++, count: 2, rows: [choices.value[0].id], choice: false }] : [];
};
const lines = ref(startLines());
const replace = ref(props.initial?.replace ?? '');
const also = ref(props.initial?.also ?? '');
const inlineText = ref(props.inlinePrefill);

function addLine(choice) {
  const first = choices.value[0]?.id;
  lines.value.push({ key: keys++, count: 1, rows: choice ? [] : [first], choice });
}
function removeLine(i) { lines.value.splice(i, 1); }
function toggleChoice(line, id, on) {
  line.rows = on ? [...new Set([...line.rows, id])] : line.rows.filter((x) => x !== id);
}

const count = (v) => Math.max(0, Math.floor(Number(v) || 0));
const invalidWhy = computed(() => {
  if (!choices.value.length) return 'Nothing to print yet.';
  if (!lines.value.length) return 'Add a line to say what it makes.';
  if (lines.value.some((l) => count(l.count) < 1)) return 'Each line needs a count of 1 or more.';
  if (lines.value.some((l) => !l.rows.length)) return 'Each choice needs at least one attack ticked.';
  if (props.askInline && !String(inlineText.value ?? '').trim()) return 'Say how sentences name this monster.';
  return '';
});
const draft = computed(() => ({
  kind: 'multiattack',
  lines: lines.value.map((l) => ({ count: count(l.count), rows: [...l.rows] })),
  replace: replace.value || null,
  also: also.value || null,
}));
const inlineOut = computed(() => (props.askInline ? String(inlineText.value).trim() : null));
const preview = computed(() => {
  if (invalidWhy.value) return null;
  try { return previewMultiattack(props.sheet, draft.value, { inline: inlineOut.value }); } catch { return null; }
});

// the balance line: the page's own check, on the sheet as it is and with the draft in place
const edition = computed(() => editionOfSheet(props.sheet));
const dprOf = (sheet) => { try { return balanceCheck(sheet, { edition: edition.value }).stats.find((s) => s.key === 'dpr'); } catch { return null; } };
const afterCheck = computed(() => { if (!preview.value) return null; try { return balanceCheck(preview.value.sheet, { edition: edition.value }); } catch { return null; } });
const dprBefore = computed(() => dprOf(JSON.parse(JSON.stringify(props.sheet))));
const dprAfter = computed(() => afterCheck.value?.stats.find((s) => s.key === 'dpr') ?? null);
// how the routine is counted, from the check's own row parts: "Bite 14 + 2 × Claw 10"
const counted = computed(() => (afterCheck.value?.rowTags ?? [])
  .flatMap((x) => x.tags.filter((t) => t.kind === 'priced' && t.routine).map((t) => `${t.count > 1 ? `${t.count} × ` : ''}${x.loc.entry} ${Math.round(t.each)}`))
  .join(' + '));

function save() {
  if (!preview.value) return;
  emit('save', { fields: draft.value, inline: inlineOut.value });
}
// the dialog's switch to writing by hand starts from the sentence this form would write
defineExpose({ preview });
</script>

<style scoped>
.ma-form { display: flex; flex-direction: column; gap: 1rem; font-family: var(--par-font-serif); color: var(--par-color-text); }
.ma-form__empty { margin: 0; padding: 0.75rem 1rem; border-radius: var(--par-radius-lg); background: var(--par-color-callout-bg); }
.ma-form__group { border: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.6rem; }
.ma-form__legend { padding: 0; margin-bottom: 0.4rem; font-family: var(--par-font-sans); font-size: 11px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; color: var(--par-color-action-primary); }
.ma-form__line { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem; border: 1px solid var(--par-color-border); border-radius: var(--par-radius-md); background: var(--par-color-surface-card); }
.ma-form__count { width: 5.25rem; }
/* the number's own arrows take most of a narrow box: less side padding so the count stays readable */
.ma-form__count :deep(.par-input) { padding-left: 0.6rem; padding-right: 0.3rem; text-align: center; }
.ma-form__times { color: var(--par-color-text-secondary); }
.ma-form__pick { flex: 1; min-width: 12rem; }
.ma-form__choice { flex: 1; min-width: 12rem; display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem 1rem; }
.ma-form__choice-label { font-style: italic; color: var(--par-color-text-secondary); }
.ma-form__remove-line { width: 2.25rem; height: 2.25rem; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--par-color-border-strong); border-radius: var(--par-radius-md); background: transparent; color: var(--par-color-text-secondary); cursor: pointer; }
.ma-form__remove-line:hover { background: var(--par-color-action-destructive-hover); color: var(--par-color-destructive); }
.ma-form__adds { display: flex; flex-wrap: wrap; gap: 0.5rem; }
/* the two picks share a row: aligned to the bottom, so a label that wraps at some width never lowers one control
   (the owner's screenshot, 6 December); "Nothing" already says each is optional */
.ma-form__row { display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 0.75rem 1rem; align-items: end; }
.ma-form__result { display: flex; flex-direction: column; gap: 0.6rem; padding-top: 0.75rem; border-top: 1px solid var(--par-color-divider); }
.ma-form__preview { padding: 0.75rem 1rem; border-radius: var(--par-radius-lg); background: var(--par-color-callout-bg); }
.ma-form__preview-label { font-family: var(--par-font-sans); font-size: 11px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; color: var(--par-color-title); }
.ma-form__sentence { margin: 0.3rem 0 0; font-size: 16px; line-height: 1.6; color: var(--par-color-callout-text); }
.ma-form__sentence--empty { font-style: italic; color: var(--par-color-text-secondary); }
.ma-form__balance-line { margin: 0; font-family: var(--par-font-sans); font-size: 14px; }
.ma-form__counted { margin: 0.2rem 0 0; font-family: var(--par-font-sans); font-size: 13px; color: var(--par-color-text-secondary); }
.ma-form__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; }
.ma-form__spacer { flex: 1; }
.ma-form__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
</style>
