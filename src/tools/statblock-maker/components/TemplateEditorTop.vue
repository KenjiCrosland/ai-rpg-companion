<template>
  <!-- the top of the editor on a creature template's sheet (board project/MakerBody.dc.html): the note, then the blanks -->
  <div class="tmpl-top">
    <aside v-if="draft.origin?.note !== 'closed' && card" class="tmpl-note" aria-label="About this template" data-testid="template-note">
      <div class="tmpl-note__body">
        <p><strong class="tmpl-note__title">About this template.</strong> {{ card.line }} {{ card.composition }}. Kit: {{ card.kit }}. {{ card.builtFrom }}.</p>
        <p class="tmpl-note__quiet">Every name here is a placeholder. Rename as you go.</p>
      </div>
      <button type="button" class="tmpl-x" aria-label="Dismiss this note" data-testid="template-note-close" @click="draft.origin.note = 'closed'">✕</button>
    </aside>

    <section v-if="left" class="tmpl-blanks" aria-labelledby="tmpl-blanks-h" data-testid="template-blanks">
      <div class="tmpl-blanks__head">
        <h3 id="tmpl-blanks-h" class="tmpl-blanks__title" data-testid="template-blanks-count">{{ left }} blank{{ left === 1 ? '' : 's' }} left to fill</h3>
        <p class="tmpl-blanks__hint">Fill each where it sits in a row, or set one choice here for every blank of its kind.</p>
      </div>
      <div v-for="b in shown" :key="b.kind" class="tmpl-blanks__line" :data-testid="`template-blank-${b.kind}`">
        <span class="tmpl-blanks__what"><strong>{{ BLANK_NAMES[b.kind] }}</strong> · {{ placesText(b) }}</span>
        <template v-if="isSpell(b.kind)">
          <span class="tmpl-blanks__aside">Choose them in the Spellcasting row.</span>
        </template>
        <template v-else-if="valuesFor(b.kind)">
          <ParSelect v-model="choice[b.kind]" :options="optionsFor(b.kind)" :aria-label="BLANK_NAMES[b.kind]" class="tmpl-blanks__select"
            :data-testid="`template-every-${b.kind}`" />
          <ParCardButton size="small" :disabled="!choice[b.kind]" :data-testid="`template-every-apply-${b.kind}`" @click="fillAll(b.kind)">Use for every blank</ParCardButton>
        </template>
        <template v-else>
          <ParInput v-model="choice[b.kind]" :aria-label="BLANK_NAMES[b.kind]" placeholder="a boulder, its spear" class="tmpl-blanks__select"
            :data-testid="`template-every-${b.kind}`" />
          <ParCardButton size="small" :disabled="!String(choice[b.kind] ?? '').trim()" :data-testid="`template-every-apply-${b.kind}`" @click="fillAll(b.kind)">Use for every blank</ParCardButton>
        </template>
        <span v-if="b.kind === 'damage_type_2'" class="tmpl-blanks__aside">the extra damage its attack carries. “No second type” folds it into the main damage.</span>
      </div>
      <p v-if="shown.some((b) => b.kind === 'damage_type_2')" class="tmpl-blanks__aside">
        This template was written with two kinds of damage: a main type, and a second its attack carries. That is all it asks.
        Type any other damage into a row, or add an attack, whenever you like.
      </p>
    </section>
  </div>
</template>

<script setup>
import { computed, reactive } from 'vue';
import { ParCardButton, ParInput, ParSelect } from '@/parchment';
import { blanksOf, fillBlankInPlace, valuesFor, NO_SECOND_TYPE, BLANK_NAMES, editionOfTemplate } from '../templates/template-sheet.mjs';
import { cardFor } from '../templates/template-catalog.mjs';

const props = defineProps({ draft: { type: Object, required: true } });

const card = computed(() => { try { return cardFor(props.draft.origin.line, props.draft.origin.scaled_cr, editionOfTemplate(props.draft)); } catch { return null; } });
const blanks = computed(() => blanksOf(props.draft));
const shown = computed(() => blanks.value.filter((b) => b.left > 0));
const left = computed(() => shown.value.reduce((n, b) => n + b.left, 0));
const isSpell = (kind) => kind === 'spell_at_will' || kind === 'spell_daily';
const placesText = (b) => `${b.left} place${b.left === 1 ? '' : 's'}${b.filled ? `, ${b.filled} filled` : ''}`;
const optionsFor = (kind) => [
  { value: '', label: kind === 'condition' ? 'Choose a condition' : 'Choose a damage type' },
  ...valuesFor(kind).map((v) => ({ value: v, label: v === NO_SECOND_TYPE ? 'No second type' : v })),
];
const choice = reactive({});
function fillAll(kind) {
  const value = String(choice[kind] ?? '').trim();
  if (!value) return;
  fillBlankInPlace(props.draft, { kind, value });
  choice[kind] = '';
}
</script>

<style scoped>
.tmpl-top { display: flex; flex-direction: column; gap: 1.4rem; margin-bottom: 2rem; }
.tmpl-note {
  display: flex; gap: 1.2rem; align-items: flex-start; padding: 1.4rem 1.6rem;
  background: var(--par-color-readaloud-bg); border-left: 3px solid var(--par-color-readaloud-rule); border-radius: var(--par-radius-md);
}
.tmpl-note__body { flex: 1; display: flex; flex-direction: column; gap: 0.6rem; }
.tmpl-note__body p { margin: 0; font-size: 1.45rem; }
.tmpl-note__title { color: var(--color-action-hover); font-weight: 600; }
.tmpl-note__quiet { color: var(--par-color-text-secondary); }
.tmpl-x {
  flex: 0 0 auto; width: 3rem; height: 3rem; cursor: pointer; font: inherit; font-size: 1.3rem;
  background: var(--par-color-surface-card); border: 1px solid var(--par-color-border-strong); border-radius: var(--par-radius-md); color: var(--par-color-text-secondary);
}
.tmpl-x:hover { color: var(--par-color-text); border-color: var(--par-color-border-deep); }
.tmpl-x:focus-visible { outline: 2px solid var(--color-action-hover); outline-offset: 2px; }
.tmpl-blanks {
  display: flex; flex-direction: column; gap: 1rem; padding: 1.6rem 1.8rem;
  background: var(--par-color-surface-card); border: 1px solid var(--color-action-hover); border-radius: var(--par-radius-lg);
}
.tmpl-blanks__head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 0.4rem 1.6rem; }
.tmpl-blanks__title { margin: 0; font-size: 1.9rem; font-weight: 600; color: var(--color-action-hover); }
.tmpl-blanks__hint, .tmpl-blanks__aside { margin: 0; font-size: 1.35rem; color: var(--par-color-text-secondary); }
.tmpl-blanks__line { display: flex; flex-wrap: wrap; align-items: center; gap: 0.8rem 1.2rem; font-size: 1.45rem; }
.tmpl-blanks__what { min-width: 22rem; }
.tmpl-blanks__select { min-width: 20rem; }
</style>
