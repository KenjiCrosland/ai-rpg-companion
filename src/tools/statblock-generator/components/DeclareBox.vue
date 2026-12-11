<template>
  <!-- BOARD 11 OF THE MOCKUP (stage 5; scripts/smoke-evidence/HANDOFF-declared-damage-report-2026-12-09.md): under a row the check can't read, in
       place of its note. How much damage, one target or an area, and how often: the limit in the row's name when it has
       one, else two buttons. The balance line, Cancel and Done. Escape is Cancel. -->
  <div ref="root" class="declare" role="group" :aria-label="`What ${row.name || 'this row'} counts as`" tabindex="-1"
    data-testid="declare-box" @keydown.esc.stop.prevent="$emit('cancel')">
    <div class="declare__fields">
      <div class="declare__f">
        <label class="declare__lab" for="declare-damage">Counts as</label>
        <div class="declare__num">
          <input id="declare-damage" ref="numBox" v-model="state.damage" class="declare__input" type="number" min="1" step="1"
            inputmode="numeric" data-testid="declare-damage" @keydown.enter.prevent="tryApply" />
          <span class="declare__said">damage to</span>
        </div>
      </div>
      <!-- a labelled radio group, not a fieldset: a legend sits lower than its neighbours' labels -->
      <div class="declare__f">
        <span id="declare-who-label" class="declare__lab">Who it hits</span>
        <div class="declare__seg" role="radiogroup" aria-labelledby="declare-who-label">
          <label class="declare__opt" :class="{ 'declare__opt--on': !state.area }">
            <input type="radio" name="declare-who" :checked="!state.area" data-testid="declare-who-one" @change="state.area = false" />One target
          </label>
          <label class="declare__opt" :class="{ 'declare__opt--on': state.area }">
            <input type="radio" name="declare-who" :checked="state.area" data-testid="declare-who-area" @change="state.area = true" />An area
          </label>
        </div>
      </div>
      <div v-if="limit" class="declare__f">
        <span class="declare__lab">How often</span>
        <span class="declare__said" data-testid="declare-gate">{{ limit }} <span class="declare__note">from its name</span></span>
      </div>
      <div v-else class="declare__f">
        <span id="declare-often-label" class="declare__lab">How often</span>
        <div class="declare__seg" role="radiogroup" aria-labelledby="declare-often-label">
          <label class="declare__opt" :class="{ 'declare__opt--on': state.often !== 'once' }">
            <input type="radio" name="declare-often" :checked="state.often !== 'once'" data-testid="declare-often-round" @change="state.often = 'round'" />Every round
          </label>
          <label class="declare__opt" :class="{ 'declare__opt--on': state.often === 'once' }">
            <input type="radio" name="declare-often" :checked="state.often === 'once'" data-testid="declare-often-once" @change="state.often = 'once'" />Once a fight
          </label>
        </div>
      </div>
    </div>
    <p class="declare__note" data-testid="declare-help">{{ [hint, help].filter(Boolean).join(' ') }}</p>
    <div class="declare__foot">
      <p v-if="after" class="declare__balance" data-testid="declare-balance" :data-before="before?.value ?? ''" :data-after="after.value">
        Damage per round <b>{{ before ? show(before, before.value) : '—' }} → {{ show(after, after.value) }}</b> · {{ fieldLine(after) }}</p>
      <span class="declare__spacer" />
      <div class="declare__btns">
        <ParCardButton variant="muted" class="declare__btn declare__btn--quiet" data-testid="declare-cancel" @click="$emit('cancel')">Cancel</ParCardButton>
        <ParCardButton variant="primary" class="declare__btn" :disabled="!value" data-testid="declare-done" @click="tryApply">Done</ParCardButton>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * WHAT A ROW THE CHECK CAN'T READ COUNTS AS (stage 5). One of the editor's forms: the rest of the editor waits while it
 * is open, the sheet's Save applies it when it can (`tryApply`), and leaving with a change asks first (`dirty`). Done
 * emits `apply` with the value to store on the row ({ damage, area, often? }). The row itself is never written here.
 */
import { ref, computed, onMounted, nextTick } from 'vue';
import { ParCardButton } from '@/parchment';
import { balanceCheck } from '../format-2024/balance-check.mjs';
import { liveSheet } from '../format-2024/sheet-edit.mjs';
import { newDeclareState, declareValue, sheetWithDeclared, printedFigures, limitOf } from '../format-2024/declare-edit.mjs';
import { show, fieldLine, declareHint, declareHelp } from './balance-words.mjs';

const props = defineProps({
  /** the editor's edit state; read only */
  st: { type: Object, required: true },
  /** the editor's section ({ id, key }) and the row's place in it */
  section: { type: Object, required: true },
  index: { type: Number, required: true },
  row: { type: Object, required: true },
  /** where the check puts the row (`placeOf`) */
  place: { type: Object, required: true },
});
const emit = defineEmits(['apply', 'cancel']);

const state = ref(newDeclareState(props.row, props.place));
const opening = JSON.stringify(state.value);
// the limit follows the row's name, as the check does
const limit = computed(() => limitOf(props.row, props.place, props.st.edition));
const value = computed(() => declareValue(state.value, limit.value));
const hint = computed(() => declareHint(printedFigures(props.row.text ?? props.row.description)));
const help = computed(() => declareHelp({ limit: limit.value, often: state.value.often }));

// the balance line: the sheet as it is, and with this declaration in place
const dprOf = (sheet) => { try { return balanceCheck(sheet, { edition: props.st.edition }).stats.find((s) => s.key === 'dpr') ?? null; } catch { return null; } };
const before = computed(() => dprOf(liveSheet(props.st)));
const after = computed(() => (value.value ? dprOf(sheetWithDeclared(props.st, props.section, props.index, value.value)) : null));

const root = ref(null);
const numBox = ref(null);
function focus() { (numBox.value ?? root.value)?.focus({ preventScroll: false }); }
onMounted(async () => { await nextTick(); focus(); });

/** Done, or the sheet's Save with this box open: stores when it can; otherwise focus stays here and nothing happens */
function tryApply() {
  if (!value.value) { focus(); return false; }
  emit('apply', { value: value.value });
  return true;
}
const dirty = () => JSON.stringify(state.value) !== opening;
defineExpose({ tryApply, dirty, focus });
</script>

<style scoped>
/* board 11: a quiet box under the row's text, on the card's warm tint; two-button groups as the spell block form draws them */
.declare { display: flex; flex-direction: column; gap: 1rem; padding: 1.2rem; border: 1px solid var(--par-color-border-strong); border-radius: var(--par-radius-md); background: var(--par-color-surface); outline: none; }
.declare:focus-visible { outline: 2px solid var(--par-color-action-primary); outline-offset: 2px; }
.declare__fields { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 1rem 1.6rem; }
.declare__f { min-width: 0; display: flex; flex-direction: column; gap: 0.5rem; }
.declare__lab { padding: 0; font-family: var(--par-font-sans); font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--par-color-action-primary); }
.declare__num { display: flex; align-items: center; gap: 0.8rem; }
.declare__input {
  box-sizing: border-box; width: 7.6rem; height: 36px; padding: 0 0.8rem; text-align: center; border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md);
  background: var(--par-color-callout-bg-light); font-family: var(--par-font-serif); font-size: 15px; color: var(--par-color-text);
}
.declare__input:focus { border-color: var(--par-color-action-primary); outline: 2px solid var(--par-color-action-primary-hover-bg); outline-offset: 0; }
.declare__said { display: inline-flex; align-items: center; gap: 0.8rem; min-height: 36px; font-family: var(--par-font-serif); font-size: 15px; color: var(--par-color-text); }
.declare__seg { display: inline-flex; height: 36px; box-sizing: border-box; border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md); overflow: hidden; }
.declare__opt {
  position: relative; display: inline-flex; align-items: center; padding: 0 1.3rem; white-space: nowrap; cursor: pointer;
  font-family: var(--par-font-sans); font-size: 13px; font-weight: 500; color: var(--par-color-text);
  background: var(--par-color-callout-bg-light); border-right: 1px solid var(--par-color-border-deep);
}
.declare__opt:last-child { border-right: 0; }
.declare__opt input { position: absolute; opacity: 0; width: 1px; height: 1px; margin: 0; }
.declare__opt--on { background: var(--par-color-action-primary); color: var(--par-color-surface); font-weight: 600; }
.declare__opt:focus-within { outline: 2px solid var(--par-color-action-primary); outline-offset: -4px; }
.declare__opt--on:focus-within { outline-color: var(--par-color-surface); }
.declare__note { margin: 0; font-family: var(--par-font-sans); font-size: 12px; line-height: 1.45; color: var(--par-color-text-secondary); }
.declare__foot { display: flex; flex-wrap: wrap; align-items: center; gap: 0.8rem 1.2rem; }
.declare__balance { margin: 0; font-family: var(--par-font-sans); font-size: 13px; color: var(--par-color-text); }
.declare__spacer { flex: 1; }
.declare__btns { display: flex; gap: 0.8rem; }
.declare .declare__btn { height: 34px; }
.declare .declare__btn--quiet { border-color: var(--par-color-border-deep); color: var(--par-color-text-secondary); }
/* a phone: each question on its own line, the buttons across */
@container (max-width: 480px) {
  .declare__fields { flex-direction: column; align-items: stretch; }
  .declare__seg { display: flex; }
  .declare__opt { flex: 1 1 0; justify-content: center; padding: 0 0.6rem; }
}
</style>
