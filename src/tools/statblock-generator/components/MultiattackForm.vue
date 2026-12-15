<template>
  <div class="ma-form parchment" data-testid="ma-form">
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
            <ParSelect :model-value="line.quickOpen ? NEW : (line.rows[0] ?? '')" :options="lineOptions" :placeholder="line.rows[0] || line.quickOpen ? '' : 'Pick an attack'"
              :data-testid="`ma-line-attack-${i}`" @update:model-value="(v) => pickAttack(line, v)" />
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
          <!-- A QUICK ATTACK (the quick attack order): a name, dice and a damage type; everything else from the monster -->
          <div v-if="line.quickOpen" class="ma-form__quick" role="group" :aria-label="`New attack, line ${i + 1}`" :data-testid="`ma-quick-${i}`">
            <span class="ma-form__quick-title">New attack</span>
            <div class="ma-form__quick-row">
              <label class="ma-form__quick-field ma-form__quick-field--name"><span class="ma-form__quick-label">Name</span>
                <ParInput v-model="line.quick.name" :data-testid="`ma-quick-name-${i}`" /></label>
              <span class="ma-form__quick-field"><span class="ma-form__quick-label" :id="`ma-quick-dmg-${i}`">Damage</span>
                <span class="ma-form__quick-dice" role="group" :aria-labelledby="`ma-quick-dmg-${i}`">
                  <ParInput v-model="line.quick.n" type="number" min="1" max="40" aria-label="Number of dice" class="ma-form__quick-n" :data-testid="`ma-quick-n-${i}`" />
                  <select v-model="line.quick.die" class="ma-form__quick-select" aria-label="Die" :data-testid="`ma-quick-die-${i}`">
                    <option v-for="d in DICE" :key="d" :value="d">d{{ d }}</option>
                  </select>
                  <span class="ma-form__quick-flat">{{ quickFlat(line.quick) }}</span>
                </span></span>
              <label class="ma-form__quick-field"><span class="ma-form__quick-label">Damage type</span>
                <select v-model="line.quick.type" class="ma-form__quick-select" :data-testid="`ma-quick-type-${i}`">
                  <option value="" disabled>Choose a type</option>
                  <option v-for="t in DAMAGE_TYPES" :key="t" :value="t">{{ t }}</option>
                </select></label>
            </div>
            <p class="ma-form__quick-note" :data-testid="`ma-quick-why-${i}`">{{ quickProblem(line.quick) || quickSummary(line.quick) }}</p>
            <div class="ma-form__quick-actions">
              <ParCardButton variant="primary" size="small" :disabled="!!quickProblem(line.quick)" :data-testid="`ma-quick-add-${i}`" @click="addQuick(line)">Add it</ParCardButton>
              <ParCardButton v-if="choices.length" variant="muted" size="small" :data-testid="`ma-quick-back-${i}`" @click="closeQuick(line)">Pick an existing attack</ParCardButton>
            </div>
          </div>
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
        <!-- a swap for Spellcasting names its spell, as print does ("…a use of Spellcasting to cast Acid Arrow") -->
        <ParField v-if="replaceCasts" label="To cast">
          <ParSelect v-if="replaceCasts.length" v-model="replaceCast" :options="castOptions(replaceCasts, replaceCast)" data-testid="ma-replace-cast" />
          <ParInput v-else v-model="replaceCast" placeholder="Any spell" data-testid="ma-replace-cast" />
        </ParField>
        <ParField label="…and it also uses">
          <ParSelect v-model="also" :options="otherOptions" data-testid="ma-also" />
        </ParField>
        <ParField v-if="alsoCasts" label="To cast">
          <ParSelect v-if="alsoCasts.length" v-model="alsoCast" :options="castOptions(alsoCasts, alsoCast)" data-testid="ma-also-cast" />
          <ParInput v-else v-model="alsoCast" placeholder="Any spell" data-testid="ma-also-cast" />
        </ParField>
      </div>

      <ParField v-if="askInline" label="Called in sentences" hint="How the rows name this monster mid-sentence: “the dragon”, or a name like “Marta”.">
        <ParInput v-model="inlineText" data-testid="ma-inline" />
      </ParField>

  </div>
</template>

<script setup>
/**
 * THE MULTIATTACK FORM, its fields only; the panel around it holds the sentence, the balance line and the buttons (action forms, stage 1: scripts/smoke-evidence/HANDOFF-action-forms-stage-1-report-2026-12-04.md).
 * Knows nothing of the modal around it: the maker will use it in its own layout. It reads the sheet it is given and
 * emits what the GM built; the card applies it (`applyMultiattack`). Every sentence and figure comes from the shared
 * readers: the writer (`previewMultiattack`) and the page's balance check.
 */
import { ref, computed } from 'vue';
import { ParInput, ParSelect, ParCheckbox, ParField, ParCardButton } from '@/parchment';
import { attackChoices, otherActionChoices, editionOfSheet, castChoices } from '../format-2024/multiattack-edit.mjs';
import { addQuickAttacks, previewMultiattackWithQuick, quickAttackFields, attackProblem, attackNumbers } from '../format-2024/attack-edit.mjs';
import { DAMAGE_TYPES, ABILITY_NAMES } from '../format-2024/row-fields.mjs';
import { balanceCheck } from '../format-2024/balance-check.mjs';

const props = defineProps({
  /** the card's edit copy, in its own page shape (a snapshot: the form never writes to it) */
  sheet: { type: Object, required: true },
  /** the fields to start from: the saved ones, the ones read from the text, or null for an empty form */
  initial: { type: Object, default: null },
  /** the sheet records no name for the monster in sentences: ask for one */
  askInline: { type: Boolean, default: false },
  inlinePrefill: { type: String, default: 'the creature' },
  /** the quick attacks made in this visit ({ id, name, fields }), held by the panel so the by-hand switch keeps them */
  quick: { type: Array, default: () => [] },
});
const emit = defineEmits(['add-quick']);
const clone = (x) => JSON.parse(JSON.stringify(x));
const NEW = '__new__';
const DICE = [4, 6, 8, 10, 12];
// THE WORKING SHEET: the sheet with every quick attack made so far, from the same function Done uses, so the ids in the
// lists are the ids the sheet gets
const working = computed(() => { const c = clone(props.sheet); addQuickAttacks(c, props.quick); return c; });

const choices = computed(() => attackChoices(working.value));
const attackOptions = computed(() => choices.value.map((c) => ({ value: c.id, label: `${c.name} · ${c.avg} damage` })));
const otherOptions = computed(() => [{ value: '', label: 'Nothing' }, ...otherActionChoices(working.value).map((c) => ({ value: c.id, label: c.name }))]);
const lineOptions = computed(() => [...attackOptions.value, { value: NEW, label: 'New attack…' }]);

let keys = 0;
const startLines = () => {
  const ids = new Set(choices.value.map((c) => c.id));
  const from = (props.initial?.lines ?? []).map((l) => ({ key: keys++, count: l.count, rows: l.rows.filter((id) => ids.has(id)), choice: l.rows.length > 1 }));
  if (from.length) return from;
  // a sheet with no attack to pick opens on a quick attack
  return choices.value.length ? [{ key: keys++, count: 2, rows: [choices.value[0].id], choice: false }]
    : [{ key: keys++, count: 1, rows: [], choice: false, quickOpen: true, quick: blankQuick() }];
};
const lines = ref(startLines());
const replace = ref(props.initial?.replace ?? '');
const also = ref(props.initial?.also ?? '');
// "to cast": the spell kept as read or picked ('' is any spell); shown only while the row picked is Spellcasting
const replaceCast = ref(props.initial?.replaceCast ?? '');
const alsoCast = ref(props.initial?.alsoCast ?? '');
const replaceCasts = computed(() => castChoices(working.value, replace.value));
const alsoCasts = computed(() => castChoices(working.value, also.value));
const plain = (t) => String(t ?? '').replace(/\*/g, '').trim();
/** the block's spells, "Any spell" first; a spell read with a note ("Acid Arrow (level 3 version)") is offered as read */
const castOptions = (spells, current) => {
  const opts = [{ value: '', label: 'Any spell' }, ...spells.map((x) => ({ value: x, label: x }))];
  if (current && !spells.includes(current)) opts.push({ value: current, label: plain(current) });
  return opts;
};
const inlineText = ref(props.inlinePrefill);

function addLine(choice) {
  const first = choices.value[0]?.id;
  lines.value.push({ key: keys++, count: 1, rows: choice || !first ? [] : [first], choice, ...(!choice && !first ? { quickOpen: true, quick: blankQuick() } : {}) });
}
function removeLine(i) { lines.value.splice(i, 1); }
function toggleChoice(line, id, on) {
  line.rows = on ? [...new Set([...line.rows, id])] : line.rows.filter((x) => x !== id);
}

// ---------------------------------------------------------------- a quick attack on a line
function blankQuick() { return { name: '', n: 1, die: 6, type: '' }; }
function pickAttack(line, v) {
  // a line making a new attack counts nothing until it is added: the head and the balance line wait for it
  if (v === NEW) { line.prev = line.rows[0] ?? null; line.rows = []; line.quickOpen = true; line.quick = blankQuick(); return; }
  line.quickOpen = false; line.rows = v ? [v] : [];
}
function closeQuick(line) { line.quickOpen = false; line.rows = line.prev ? [line.prev] : choices.value[0] ? [choices.value[0].id] : []; }
const quickFieldsOf = (q) => quickAttackFields(working.value, q);
const quickProblem = (q) => attackProblem(working.value, { name: q.name, fields: quickFieldsOf(q) });
function quickFlat(q) {
  const f = quickFieldsOf(q);
  const flat = attackNumbers(working.value, f)?.damage?.[0]?.flat ?? 0;
  return `${flat < 0 ? '−' : '+'} ${Math.abs(flat)} (${ABILITY_NAMES[f.ability] ?? 'no ability'})`;
}
function quickSummary(q) {
  const f = quickFieldsOf(q);
  const n = attackNumbers(working.value, f);
  return `A melee attack, ${n.atk >= 0 ? '+' : ''}${n.atk} to hit, reach 5 ft., ${n.damage[0].avg} damage. Edit it after Done to change the rest.`;
}
function addQuick(line) {
  const q = line.quick;
  if (quickProblem(q)) return;
  const made = { name: q.name.trim(), fields: quickFieldsOf(q) };
  // the id it gets: the same function the lists and Done use, with this one added last
  const ids = addQuickAttacks(clone(props.sheet), [...props.quick, made]);
  const id = ids[ids.length - 1];
  emit('add-quick', { ...made, id });
  line.quickOpen = false;
  line.rows = [id];
}

const count = (v) => Math.max(0, Math.floor(Number(v) || 0));
const invalidWhy = computed(() => {
  if (!lines.value.length) return 'Add a line to say what it makes.';
  if (lines.value.some((l) => !l.choice && !l.rows.length)) return 'Pick an attack for each line, or add the new one.';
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
  ...(replaceCasts.value && String(replaceCast.value ?? '').trim() ? { replaceCast: String(replaceCast.value).trim() } : {}),
  ...(alsoCasts.value && String(alsoCast.value ?? '').trim() ? { alsoCast: String(alsoCast.value).trim() } : {}),
}));
const inlineOut = computed(() => (props.askInline ? String(inlineText.value).trim() : null));
const preview = computed(() => {
  if (invalidWhy.value) return null;
  try { return previewMultiattackWithQuick(props.sheet, draft.value, props.quick, { inline: inlineOut.value }); } catch { return null; }
});

// the balance line: the page's own check, on the sheet as it is and with the draft in place
const edition = computed(() => editionOfSheet(props.sheet));
const afterCheck = computed(() => { if (!preview.value) return null; try { return balanceCheck(preview.value.sheet, { edition: edition.value }); } catch { return null; } });
// how the routine is counted, from the check's own row parts: "Bite 14 + 2 × Claw 10"
const counted = computed(() => (afterCheck.value?.rowTags ?? [])
  .flatMap((x) => x.tags.filter((t) => t.kind === 'priced' && t.routine).map((t) => `${t.count > 1 ? `${t.count} × ` : ''}${x.loc.entry} ${Math.round(t.each)}`))
  .join(' + '));

// THE PANEL AROUND THE FORM READS THESE (board 9): the sentence the head shows, why it cannot be written yet, the
// balance line's after-sheet and "Counted as", and what Done stores
const value = computed(() => (preview.value ? { fields: draft.value, inline: inlineOut.value, quick: clone(props.quick) } : null));
defineExpose({ preview, invalidWhy, value, afterCheck, counted });
</script>

<style scoped>
.ma-form { display: flex; flex-direction: column; gap: 1rem; font-family: var(--par-font-serif); color: var(--par-color-text); }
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
/* a quick attack: a small panel under its line */
.ma-form__quick { flex-basis: 100%; display: flex; flex-direction: column; gap: 0.8rem; margin-top: 0.4rem; padding: 1rem 1.2rem; border: 1px dashed var(--par-color-border-deep); border-radius: var(--par-radius-md); background: var(--par-color-surface-card); }
.ma-form__quick-title, .ma-form__quick-label { font-family: var(--par-font-sans); font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--par-color-action-primary); }
.ma-form__quick-row { display: flex; flex-wrap: wrap; gap: 0.8rem 1.2rem; align-items: flex-end; }
.ma-form__quick-field { display: flex; flex-direction: column; gap: 0.4rem; min-width: 0; }
.ma-form__quick-field--name { flex: 1 1 14rem; }
.ma-form__quick-dice { display: flex; align-items: center; gap: 0.5rem; }
.ma-form .ma-form__quick-n { width: 6rem; }
.ma-form__quick-select { height: 36px; padding: 0 0.8rem; border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md); background: var(--par-color-callout-bg-light); font-family: var(--par-font-serif); font-size: 15px; color: var(--par-color-text); }
.ma-form__quick-flat { font-family: var(--par-font-sans); font-size: 12px; color: var(--par-color-text-secondary); white-space: nowrap; }
.ma-form__quick-note { margin: 0; font-family: var(--par-font-sans); font-size: 12px; color: var(--par-color-text-secondary); }
.ma-form__quick-actions { display: flex; flex-wrap: wrap; gap: 0.6rem; }
/* the two picks share a row: aligned to the bottom, so a label that wraps at some width never lowers one control
   (the owner's screenshot, 6 December); "Nothing" already says each is optional */
.ma-form__row { display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 0.75rem 1rem; align-items: end; }
.ma-form__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
/* the design system's select caret (ParSelect: a 10px lapis chevron 1rem from the right edge), in place of the
   browser's arrow, which sat on the border (Kenji, 15 December). Declared after the rule above so its `background` does not undo it. */
.ma-form__quick-select { appearance: none; -webkit-appearance: none; padding-right: 3.2rem; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'%3E%3Cpath d='M2 4L5 7L8 4' stroke='%232A4D70' stroke-width='1' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 1rem center; background-size: 10px 10px; cursor: pointer; }
</style>
