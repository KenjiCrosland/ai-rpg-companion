<template>
  <div class="ua-form parchment" data-testid="use-attack-form">
    <div class="ua-form__line">
      <div class="ua-form__field ua-form__field--grow">
        <label class="ua-form__label" for="ua-attack">Which attack</label>
        <select id="ua-attack" class="ua-form__select" :value="st.row" data-testid="use-attack-row" @change="st.row = $event.target.value">
          <option v-for="c in choices" :key="c.id" :value="c.id">{{ c.name }} · {{ c.avg }} damage</option>
        </select>
      </div>
      <div class="ua-form__field ua-form__field--grow">
        <label class="ua-form__label" for="ua-name">Name</label>
        <ParInput id="ua-name" :model-value="st.name" data-testid="use-attack-name" @update:model-value="(v) => (st.name = v)" />
      </div>
    </div>
    <div class="ua-form__field">
      <label class="ua-form__label" for="ua-before">Before the attack (optional)</label>
      <ParInput id="ua-before" :model-value="st.before" data-testid="use-attack-before" placeholder="For example: moves up to half its Speed, and"
        @update:model-value="(v) => (st.before = v)" />
    </div>
    <!-- each edition's own limit, as print uses it: 2014 a cost, 2024 once a round -->
    <div v-if="edition === '2014'" class="ua-form__line ua-form__limit">
      <div class="ua-form__field">
        <label class="ua-form__label" for="ua-cost">Costs</label>
        <select id="ua-cost" class="ua-form__select ua-form__cost" :value="st.cost" data-testid="use-attack-cost" @change="st.cost = Number($event.target.value)">
          <option v-for="n in [1, 2, 3]" :key="n" :value="n">{{ n }}</option>
        </select>
      </div>
      <p class="ua-form__note">of its 3 uses a round</p>
    </div>
    <label v-else class="ua-form__check">
      <input type="checkbox" :checked="st.once" data-testid="use-attack-once" @change="st.once = $event.target.checked" /> Once a round
    </label>
  </div>
</template>

<script setup>
/**
 * A NEW LEGENDARY ACTION THAT USES AN ATTACK (board 7; the legendary actions order,
 * scripts/smoke-evidence/HANDOFF-legendary-actions-report-2026-12-08.md). Its fields only: the panel (`UseAttackPanel`) holds the sentence, the
 * balance lines and the buttons. One attack ("makes one", as every print row); the edition's own limit.
 */
import { reactive, computed } from 'vue';
import { ParInput } from '@/parchment';
import { useAttackChoices, newUseAttackState, useAttackProblem, useAttackValue, legendaryName } from '../format-2024/legendary-edit.mjs';
import { editionOfSheet } from '../format-2024/attack-edit.mjs';

const props = defineProps({
  /** the editor's live sheet, a snapshot: the form never writes to it */
  sheet: { type: Object, required: true },
  initial: { type: Object, default: null },
});
const edition = editionOfSheet(props.sheet);
const choices = computed(() => useAttackChoices(props.sheet));
const st = reactive(props.initial ? JSON.parse(JSON.stringify(props.initial)) : newUseAttackState(props.sheet));

const problem = computed(() => useAttackProblem(props.sheet, st));
// THE PANEL READS THESE: what Done stores, its name as it prints, and why it cannot be stored yet
const value = computed(() => (problem.value ? null : useAttackValue(props.sheet, st)));
const fullName = computed(() => legendaryName(st.name, st.cost, edition));
defineExpose({ value, problem, state: st, fullName });
</script>

<style scoped>
/* the editor's look (board 8), as the other row forms */
.ua-form { display: flex; flex-direction: column; gap: 1.4rem; font-family: var(--par-font-serif); color: var(--par-color-text); }
.ua-form__line { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 1rem 1.4rem; }
.ua-form__field { display: flex; flex-direction: column; gap: 0.5rem; min-width: 0; }
.ua-form__field--grow { flex: 1 1 18rem; }
.ua-form__label { font-family: var(--par-font-sans); font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--par-color-action-primary); }
.ua-form :deep(.par-input), .ua-form__select {
  box-sizing: border-box; height: 36px; padding: 0 1rem; border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md);
  background: var(--par-color-callout-bg-light); font-family: var(--par-font-serif); font-size: 15px; color: var(--par-color-text); min-width: 0; max-width: 100%;
}
.ua-form :deep(.par-input) { width: 100%; }
.ua-form__cost { width: 7rem; }
.ua-form__limit { align-items: center; }
.ua-form__limit .ua-form__note { align-self: flex-end; padding-bottom: 0.9rem; }
.ua-form__note { margin: 0; font-family: var(--par-font-sans); font-size: 12px; line-height: 1.45; color: var(--par-color-text-secondary); }
.ua-form__check { display: inline-flex; align-items: center; gap: 0.6rem; font-size: 15px; cursor: pointer; }
.ua-form__check input { accent-color: var(--par-color-title); }
/* the design system's select caret (ParSelect: a 10px lapis chevron 1rem from the right edge), in place of the
   browser's arrow, which sat on the border (Kenji, 15 December). Declared after the rule above so its `background` does not undo it. */
.ua-form__select { appearance: none; -webkit-appearance: none; padding-right: 3.2rem; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'%3E%3Cpath d='M2 4L5 7L8 4' stroke='%232A4D70' stroke-width='1' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 1rem center; background-size: 10px 10px; cursor: pointer; }
</style>
