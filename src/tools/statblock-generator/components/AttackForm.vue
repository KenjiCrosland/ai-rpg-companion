<template>
  <div class="atk-form parchment" data-testid="attack-form">
    <div class="atk-form__line">
      <div class="atk-form__field atk-form__field--grow">
        <label class="atk-form__label" for="atk-name">Name</label>
        <ParInput id="atk-name" :model-value="st.name" data-testid="attack-name" @update:model-value="(v) => (st.name = v)" />
      </div>
      <fieldset class="atk-form__kind">
        <legend class="atk-form__label">Kind</legend>
        <div class="atk-form__radios">
          <label v-for="k in KINDS" :key="k.value" class="atk-form__radio">
            <input type="radio" name="atk-kind" :value="k.value" :checked="st.form === k.value" :data-testid="`attack-kind-${k.value}`"
              @change="st.form = k.value" /> {{ k.label }}
          </label>
        </div>
      </fieldset>
    </div>

    <div class="atk-form__line">
      <div class="atk-form__field">
        <label class="atk-form__label" for="atk-ability">Built on</label>
        <select id="atk-ability" class="atk-form__select" :value="st.ability" data-testid="attack-ability" @change="st.ability = $event.target.value">
          <option v-for="a in abilityOptions" :key="a.value" :value="a.value">{{ a.label }}</option>
        </select>
      </div>
      <div class="atk-form__field atk-form__field--num">
        <label class="atk-form__label" for="atk-bonus">Extra bonus</label>
        <ParInput id="atk-bonus" type="number" :model-value="st.bonus" data-testid="attack-bonus" @update:model-value="(v) => (st.bonus = v)" />
      </div>
      <div v-if="st.form !== 'ranged'" class="atk-form__field atk-form__field--num">
        <label class="atk-form__label" for="atk-reach">Reach (ft.)</label>
        <ParInput id="atk-reach" type="number" min="5" step="5" :model-value="st.reach" data-testid="attack-reach" @update:model-value="(v) => (st.reach = v)" />
      </div>
      <div v-if="st.form !== 'melee'" class="atk-form__field atk-form__field--range">
        <span class="atk-form__label" id="atk-range-label">Range (ft.)</span>
        <div class="atk-form__pair" role="group" aria-labelledby="atk-range-label">
          <ParInput type="number" min="5" step="5" aria-label="Normal range" :model-value="st.range[0]" data-testid="attack-range"
            @update:model-value="(v) => (st.range[0] = v)" />
          <span aria-hidden="true">/</span>
          <ParInput type="number" min="5" step="5" aria-label="Long range" placeholder="long" :model-value="st.range[1]" data-testid="attack-range-long"
            @update:model-value="(v) => (st.range[1] = v)" />
        </div>
      </div>
    </div>
    <p class="atk-form__note" data-testid="attack-bonus-worked">Attack bonus <b>{{ signed(numbers?.atk ?? 0) }}</b>, worked out from {{ st.ability ? ABILITY_NAMES[st.ability] : 'the extra bonus' }} and proficiency</p>

    <div class="atk-form__field">
      <span class="atk-form__label" id="atk-dmg-label">Damage</span>
      <div v-for="(d, i) in st.damage" :key="i" class="atk-form__dmg" role="group" :aria-label="`Damage line ${i + 1}`" :data-testid="`attack-dmg-${i}`">
        <ParInput v-if="!d.noDice" type="number" min="1" max="40" class="atk-form__n" aria-label="Number of dice" :model-value="d.n"
          :data-testid="`attack-dmg-n-${i}`" @update:model-value="(v) => (d.n = v)" />
        <select class="atk-form__select atk-form__die" aria-label="Die" :value="d.noDice ? 'none' : String(d.die)" :data-testid="`attack-dmg-die-${i}`"
          @change="setDie(d, $event.target.value)">
          <option v-for="o in DIE_OPTIONS" :key="o.value" :value="o.value">{{ o.label }}</option>
        </select>
        <span class="atk-form__plus" aria-hidden="true">{{ d.noDice ? '' : '+' }}</span>
        <ParInput type="number" class="atk-form__flat" :aria-label="d.noDice ? 'Damage' : 'Flat bonus'" :model-value="flatShown(d, i)"
          :data-testid="`attack-dmg-flat-${i}`" @update:model-value="(v) => (d.flat = Number(v) || 0)" />
        <select class="atk-form__select atk-form__type" aria-label="Damage type" :value="d.type || ''" :data-testid="`attack-dmg-type-${i}`"
          @change="d.type = $event.target.value">
          <option value="" disabled>Choose a type</option>
          <option v-for="t in DAMAGE_TYPES" :key="t" :value="t">{{ t }}</option>
        </select>
        <button type="button" class="atk-form__x" :aria-label="`Remove damage line ${i + 1}`" :data-testid="`attack-dmg-remove-${i}`" @click="st.damage.splice(i, 1)">
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8" /></svg>
        </button>
        <span v-if="i === 0 && d.flat === 'ability' && st.ability && !d.noDice" class="atk-form__note atk-form__follows">follows {{ ABILITY_NAMES[st.ability] }}</span>
        <button v-else-if="i === 0 && d.flat !== 'ability' && st.ability && !d.noDice" type="button" class="atk-form__link" data-testid="attack-dmg-follow"
          @click="d.flat = 'ability'">Follow {{ ABILITY_NAMES[st.ability] }}</button>
      </div>
      <div v-if="st.damage.length < 3">
        <ParAddNewButton class="atk-form__add" data-testid="attack-dmg-add" @click="addLine">+ Add damage</ParAddNewButton>
      </div>
    </div>

    <div v-if="edition === '2014'" class="atk-form__line">
      <div class="atk-form__field">
        <label class="atk-form__label" for="atk-weapon">Weapon or spell</label>
        <select id="atk-weapon" class="atk-form__select" :value="st.weapon ?? 'weapon'" data-testid="attack-weapon" @change="st.weapon = $event.target.value">
          <option value="weapon">Weapon</option>
          <option value="spell">Spell</option>
        </select>
      </div>
      <div class="atk-form__field atk-form__field--grow">
        <label class="atk-form__label" for="atk-target">Target</label>
        <ParInput id="atk-target" :model-value="st.target ?? 'one target'" data-testid="attack-target" @update:model-value="(v) => (st.target = v)" />
      </div>
    </div>

    <div class="atk-form__field">
      <label class="atk-form__label" for="atk-also">Anything else</label>
      <ParTextarea id="atk-also" :rows="2" :model-value="st.also" data-testid="attack-also"
        placeholder="For example: If the target is a creature, it has the Grappled condition (escape DC 14)."
        @update:model-value="(v) => (st.also = v)" />
    </div>
  </div>
</template>

<script setup>
/**
 * THE ATTACK FORM (board 2; scripts/smoke-evidence/HANDOFF-attack-form-report-2026-12-06.md). Its fields only: the panel around it
 * (`AttackPanel`) holds the sentence, the balance line and the buttons. It edits the `attack` fields stage 0 defined
 * and adds none; the numbers are worked out by the writer's own arithmetic (`numbersOf`). Opening a read attack and
 * leaving it untouched gives back the fields the reader found.
 */
import { reactive, computed } from 'vue';
import { ParInput, ParTextarea, ParAddNewButton } from '@/parchment';
import { formStateOf, fieldsOfState, attackProblem, attackNumbers, abilityModOf } from '../format-2024/attack-edit.mjs';
import { DAMAGE_TYPES, ABILITY_NAMES } from '../format-2024/row-fields.mjs';

const props = defineProps({
  /** the editor's live sheet, a snapshot: the form never writes to it */
  sheet: { type: Object, required: true },
  edition: { type: String, required: true },
  /** { name, fields } to start from */
  initial: { type: Object, required: true },
  /** the row being edited, in `sheet` (null for a new attack): it may keep its own name */
  self: { type: Object, default: null },
});

const KINDS = [{ value: 'melee', label: 'Melee' }, { value: 'ranged', label: 'Ranged' }, { value: 'either', label: 'Either' }];
const DIE_OPTIONS = [...[4, 6, 8, 10, 12].map((n) => ({ value: String(n), label: `d${n}` })), { value: 'none', label: 'no dice' }];
const signed = (n) => (n < 0 ? `−${Math.abs(n)}` : `+${n}`);

const st = reactive(formStateOf(props.initial));
const abilityOptions = computed(() => [
  ...Object.entries(ABILITY_NAMES).map(([k, name]) => ({ value: k, label: `${name} (${signed(abilityModOf(props.sheet, k))})` })),
  { value: '', label: 'None (the bonus carries it)' },
]);

const fields = computed(() => fieldsOfState(st));
const numbers = computed(() => { try { return attackNumbers(props.sheet, fields.value); } catch { return null; } });
// the first line's flat number shows what it works out to when it follows the ability
const flatShown = (d, i) => (d.flat === 'ability' ? (numbers.value?.damage?.[i]?.flat ?? 0) : d.flat);
function setDie(d, v) {
  if (v === 'none') { d.noDice = true; if (d.flat === 'ability') d.flat = numbers.value?.damage?.[st.damage.indexOf(d)]?.flat ?? 0; return; }
  d.noDice = false; d.die = Number(v); if (!Number(d.n)) d.n = 1;
}
function addLine() { st.damage.push({ n: 1, die: 6, noDice: false, flat: 0, type: '' }); }

const problem = computed(() => attackProblem(props.sheet, { name: st.name, fields: fields.value }, props.self));
// THE PANEL READS THESE: what Done stores, and why it cannot be stored yet
const value = computed(() => (problem.value ? null : { name: st.name.trim(), fields: fields.value }));
defineExpose({ value, problem, state: st });
</script>

<style scoped>
.atk-form { display: flex; flex-direction: column; gap: 1.4rem; font-family: var(--par-font-serif); color: var(--par-color-text); }
.atk-form__line { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 1rem 1.4rem; }
.atk-form__field { display: flex; flex-direction: column; gap: 0.5rem; min-width: 0; }
.atk-form__field--grow { flex: 1 1 18rem; }
.atk-form__field--num { flex: 0 0 9rem; }
.atk-form__field--range { flex: 0 0 18rem; }
.atk-form__label, .atk-form__kind legend {
  padding: 0; font-family: var(--par-font-sans); font-size: 11px; font-weight: 600; letter-spacing: 0.12em;
  text-transform: uppercase; color: var(--par-color-action-primary);
}
.atk-form__kind { margin: 0; padding: 0; border: 0; min-width: 0; }
.atk-form__radios { display: flex; gap: 1.4rem; height: 36px; align-items: center; margin-top: 0.5rem; }
.atk-form__radio { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 15px; cursor: pointer; }
.atk-form__radio input { accent-color: var(--par-color-title); }
.atk-form :deep(.par-input), .atk-form :deep(.par-textarea), .atk-form__select {
  box-sizing: border-box; border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md);
  background: var(--par-color-callout-bg-light); font-family: var(--par-font-serif); font-size: 15px; color: var(--par-color-text);
}
.atk-form :deep(.par-input), .atk-form__select { height: 36px; padding: 0 1rem; }
.atk-form :deep(.par-textarea) { min-height: 0; padding: 0.8rem 1rem; line-height: 1.5; width: 100%; }
.atk-form__select { min-width: 0; }
.atk-form__pair { display: flex; align-items: center; gap: 0.6rem; }
.atk-form__pair :deep(.par-input) { width: 100%; }
.atk-form__dmg { display: flex; flex-wrap: wrap; align-items: center; gap: 0.6rem; margin-top: 0.4rem; }
/* dice, die and flat number keep to one line on a phone ("4 d6 + 8"); the type and ✕ wrap under them */
.atk-form .atk-form__n { width: 6rem; padding: 0 0.6rem; }
.atk-form__die { width: 8rem; }
.atk-form .atk-form__flat { width: 6.5rem; padding: 0 0.6rem; }
.atk-form__type { flex: 1 1 14rem; }
.atk-form__plus { color: var(--par-color-text-secondary); }
.atk-form__x { flex-shrink: 0; width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md); background: transparent; color: var(--par-color-text-secondary); cursor: pointer; }
.atk-form__x:hover { background: var(--par-color-action-destructive-hover); color: var(--par-color-destructive); }
.atk-form__note { margin: 0; font-family: var(--par-font-sans); font-size: 12px; line-height: 1.4; color: var(--par-color-text-secondary); }
.atk-form__note b { color: var(--par-color-text); }
.atk-form__follows { flex-basis: 100%; }
.atk-form__link { flex-basis: 100%; padding: 0; border: 0; background: none; text-align: left; font-family: var(--par-font-sans); font-size: 12px; color: var(--par-color-action-primary); text-decoration: underline; cursor: pointer; }
.atk-form .atk-form__add { display: inline-flex; align-items: center; width: auto; height: 30px; padding: 0 1.2rem; font-size: 13px; margin-top: 0.4rem; }
/* the design system's select caret (ParSelect: a 10px lapis chevron 1rem from the right edge), in place of the
   browser's arrow, which sat on the border (Kenji, 15 December). Declared after the rule above so its `background` does not undo it. */
.atk-form__select { appearance: none; -webkit-appearance: none; padding-right: 3.2rem; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'%3E%3Cpath d='M2 4L5 7L8 4' stroke='%232A4D70' stroke-width='1' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 1rem center; background-size: 10px 10px; cursor: pointer; }
</style>
