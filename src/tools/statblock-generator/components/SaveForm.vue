<template>
  <div class="sv-form parchment" data-testid="save-form">
    <div class="sv-form__line">
      <div class="sv-form__field sv-form__field--grow">
        <label class="sv-form__label" for="sv-name">Name</label>
        <ParInput id="sv-name" :model-value="st.name" data-testid="save-name" @update:model-value="(v) => (st.name = v)" />
      </div>
      <!-- in Legendary Actions, the edition's own limit in place of How often (the legendary actions order, section 4) -->
      <div v-if="legendary && edition === '2014'" class="sv-form__field">
        <label class="sv-form__label" for="sv-cost">Costs</label>
        <select id="sv-cost" class="sv-form__select" :value="st.cost ?? 1" data-testid="save-cost" @change="st.cost = Number($event.target.value)">
          <option v-for="n in [1, 2, 3]" :key="n" :value="n">{{ n }}{{ n === 1 ? ' use' : ' uses' }}</option>
        </select>
      </div>
      <label v-else-if="legendary" class="sv-form__radio sv-form__once">
        <input type="checkbox" :checked="!!st.once" data-testid="save-once" @change="st.once = $event.target.checked" /> Once a round
      </label>
      <div v-else class="sv-form__field">
        <label class="sv-form__label" for="sv-often">How often</label>
        <select id="sv-often" class="sv-form__select" :value="st.gate" data-testid="save-often" @change="st.gate = $event.target.value">
          <option v-for="g in SAVE_GATES[edition]" :key="g" :value="g">{{ g || 'At will' }}</option>
        </select>
      </div>
    </div>

    <div class="sv-form__line">
      <fieldset class="sv-form__who">
        <legend class="sv-form__label">Who</legend>
        <div class="sv-form__radios">
          <label class="sv-form__radio"><input type="radio" name="sv-who" value="one" :checked="st.who === 'one'" data-testid="save-who-one" @change="st.who = 'one'" /> One target</label>
          <label class="sv-form__radio"><input type="radio" name="sv-who" value="area" :checked="st.who === 'area'" data-testid="save-who-area" @change="st.who = 'area'" /> An area</label>
        </div>
      </fieldset>
      <div v-if="st.who === 'area'" class="sv-form__field">
        <label class="sv-form__label" for="sv-shape">Shape</label>
        <select id="sv-shape" class="sv-form__select" :value="st.shape" data-testid="save-shape" @change="st.shape = $event.target.value">
          <option v-for="s in shapes" :key="s" :value="s">{{ s === 'within' ? 'Each creature within' : s }}</option>
        </select>
      </div>
      <div v-if="st.who === 'area'" class="sv-form__field sv-form__field--num">
        <label class="sv-form__label" for="sv-size">{{ sizeLabel }}</label>
        <ParInput id="sv-size" type="number" min="5" step="5" :model-value="st.size" data-testid="save-size" @update:model-value="(v) => (st.size = v)" />
      </div>
      <div v-if="st.who === 'area' && st.shape === 'Line'" class="sv-form__field sv-form__field--num">
        <label class="sv-form__label" for="sv-width">Width (ft.)</label>
        <ParInput id="sv-width" type="number" min="5" step="5" :model-value="st.width" data-testid="save-width" @update:model-value="(v) => (st.width = v)" />
      </div>
      <div v-if="st.who === 'area' && st.shape === 'Cylinder'" class="sv-form__field sv-form__field--num">
        <label class="sv-form__label" for="sv-height">Height (ft.)</label>
        <ParInput id="sv-height" type="number" min="5" step="5" :model-value="st.height" data-testid="save-height" @update:model-value="(v) => (st.height = v)" />
      </div>
      <div v-if="st.who === 'one' || st.shape === 'Sphere' || st.shape === 'Cylinder'" class="sv-form__field sv-form__field--num">
        <label class="sv-form__label" for="sv-range">{{ st.who === 'one' ? 'Range (ft.)' : 'Centered within (ft.)' }}</label>
        <ParInput id="sv-range" type="number" min="5" step="5" :model-value="st.range" data-testid="save-range" @update:model-value="(v) => (st.range = v)" />
      </div>
    </div>

    <div class="sv-form__line">
      <div class="sv-form__field">
        <label class="sv-form__label" for="sv-save">Saving throw</label>
        <select id="sv-save" class="sv-form__select" :value="st.save" data-testid="save-ability" @change="st.save = $event.target.value">
          <option v-for="(label, k) in ABILITY_NAMES" :key="k" :value="k">{{ label }}</option>
        </select>
      </div>
      <div class="sv-form__field">
        <label class="sv-form__label" for="sv-dc-on">DC built on</label>
        <select id="sv-dc-on" class="sv-form__select" :value="st.dcOn" data-testid="save-dc-on" @change="setDcOn($event.target.value)">
          <option v-for="(label, k) in ABILITY_NAMES" :key="k" :value="k">{{ label }} ({{ signed(abilityModOf(sheet, k)) }})</option>
          <option value="value">A number I type</option>
        </select>
      </div>
      <div v-if="st.dcOn === 'value'" class="sv-form__field sv-form__field--num">
        <label class="sv-form__label" for="sv-dc">DC</label>
        <ParInput id="sv-dc" type="number" min="1" :model-value="st.dcValue" data-testid="save-dc-value" @update:model-value="(v) => (st.dcValue = v)" />
      </div>
    </div>
    <p class="sv-form__note" data-testid="save-dc-worked"><b>DC {{ numbers?.dc ?? '—' }}</b><template v-if="worked">, worked out: {{ worked }}</template></p>

    <div class="sv-form__group">
      <span class="sv-form__label sv-form__heading" id="sv-fail-label">On a failed save</span>
      <div class="sv-form__field" role="group" aria-labelledby="sv-fail-label">
        <span class="sv-form__sub">Damage</span>
        <div v-for="(d, i) in st.damage" :key="i" class="sv-form__dmg" role="group" :aria-label="`Damage line ${i + 1}`" :data-testid="`save-dmg-${i}`">
          <ParInput type="number" min="1" max="40" class="sv-form__n" aria-label="Number of dice" :model-value="d.n"
            :data-testid="`save-dmg-n-${i}`" @update:model-value="(v) => (d.n = v)" />
          <select class="sv-form__select sv-form__die" aria-label="Die" :value="String(d.die)" :data-testid="`save-dmg-die-${i}`" @change="d.die = Number($event.target.value)">
            <option v-for="n in DICE" :key="n" :value="String(n)">d{{ n }}</option>
          </select>
          <select class="sv-form__select sv-form__type" aria-label="Damage type" :value="d.type || ''" :data-testid="`save-dmg-type-${i}`" @change="d.type = $event.target.value">
            <option value="" disabled>Choose a type</option>
            <option v-for="t in DAMAGE_TYPES" :key="t" :value="t">{{ t }}</option>
          </select>
          <span class="sv-form__avg" aria-hidden="true">{{ numbers?.damage?.[i]?.avg ?? '' }} on average</span>
          <button type="button" class="sv-form__x" :aria-label="`Remove damage line ${i + 1}`" :data-testid="`save-dmg-remove-${i}`" @click="st.damage.splice(i, 1)">
            <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8" /></svg>
          </button>
        </div>
        <div v-if="st.damage.length < 3" class="sv-form__adds">
          <ParAddNewButton class="sv-form__add" data-testid="save-dmg-add" @click="st.damage.push({ n: 1, die: 6, type: '' })">+ Add damage</ParAddNewButton>
          <label v-if="st.damage.length" class="sv-form__radio sv-form__half">
            <input type="checkbox" :checked="st.half" data-testid="save-half" @change="st.half = $event.target.checked" /> Half on a success
          </label>
        </div>
      </div>

      <div class="sv-form__line">
        <div class="sv-form__field">
          <label class="sv-form__label" for="sv-condition">Condition</label>
          <select id="sv-condition" class="sv-form__select" :value="st.condition" data-testid="save-condition" @change="setCondition($event.target.value)">
            <option value="">None</option>
            <option v-for="c in FORM_CONDITIONS[edition]" :key="c" :value="c">{{ c }}</option>
          </select>
        </div>
        <div v-if="endOptions.length > 1" class="sv-form__field sv-form__field--grow">
          <label class="sv-form__label" for="sv-ends">Until</label>
          <select id="sv-ends" class="sv-form__select" :value="st.ends" data-testid="save-ends" @change="st.ends = $event.target.value">
            <option v-for="e in endOptions" :key="e" :value="e">{{ endLabel(e) }}</option>
          </select>
        </div>
        <div v-if="st.condition === 'Grappled'" class="sv-form__field sv-form__field--num">
          <label class="sv-form__label" for="sv-escape">Escape DC</label>
          <ParInput id="sv-escape" type="number" min="1" :model-value="st.escape" data-testid="save-escape" @update:model-value="(v) => (st.escape = v)" />
        </div>
      </div>

      <div class="sv-form__field">
        <label class="sv-form__label" for="sv-also">Anything else</label>
        <ParTextarea id="sv-also" :rows="2" :model-value="st.also" data-testid="save-also"
          placeholder="For example: The webbing can be burned away." @update:model-value="(v) => (st.also = v)" />
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * THE SAVE FORM (board 4; scripts/smoke-evidence/HANDOFF-save-form-report-2026-12-06.md). Its fields only: the panel around it (`SavePanel`)
 * holds the sentence, the balance lines and the buttons. For a NEW row only. The numbers are the writer's own
 * arithmetic; which endings a condition offers is the rules' table (`endsFor`), never the GM's words.
 */
import { reactive, computed } from 'vue';
import { ParInput, ParTextarea, ParAddNewButton } from '@/parchment';
import { SAVE_GATES, SAVE_SHAPES, fieldsOfSaveState, nameOfSaveState, saveProblem, saveNumbers } from '../format-2024/save-edit.mjs';
import { abilityModOf, editionOfSheet } from '../format-2024/attack-edit.mjs';
import { legendaryName } from '../format-2024/legendary-edit.mjs';
import { DAMAGE_TYPES, ABILITY_NAMES, FORM_CONDITIONS, endsFor, inlineForPage } from '../format-2024/row-fields.mjs';

const props = defineProps({
  /** the editor's live sheet, a snapshot: the form never writes to it */
  sheet: { type: Object, required: true },
  /** the form state to start from (`newSaveState`, or `saveStateOf` after writing by hand) */
  initial: { type: Object, required: true },
  /** opened in Legendary Actions: no How often; the edition's limit instead (2014 a cost, 2024 once a round) */
  legendary: { type: Boolean, default: false },
});

const DICE = [4, 6, 8, 10, 12];
const signed = (n) => (n < 0 ? `−${Math.abs(n)}` : `+${n}`);
const edition = editionOfSheet(props.sheet);
const inline = inlineForPage(props.sheet);
const shapes = SAVE_SHAPES[edition];

const st = reactive(JSON.parse(JSON.stringify(props.initial)));
const sizeLabel = computed(() => ({ Sphere: 'Radius (ft.)', Cylinder: 'Radius (ft.)', Line: 'Length (ft.)', within: 'Within (ft.)' }[st.shape] ?? 'Size (ft.)'));
const endOptions = computed(() => endsFor(st.condition, edition));
const END_LABELS = {
  'end-of-its-next-turn': 'the end of its next turn',
  'start-of-its-next-turn': 'the start of its next turn',
  'end-of-your-next-turn': `the end of ${inline}'s next turn`,
  'start-of-your-next-turn': `the start of ${inline}'s next turn`,
  'save-ends': 'it repeats the save and succeeds',
};
const endLabel = (e) => END_LABELS[e] ?? e;
function setCondition(c) {
  st.condition = c;
  const ends = endsFor(c, edition);
  if (!ends.includes(st.ends)) st.ends = ends[0] ?? '';
  if (c === 'Grappled' && !(Number(st.escape) > 0)) st.escape = numbers.value?.dc ?? 10;
}
function setDcOn(v) {
  // switching to a typed number starts from the DC the ability gave
  if (v === 'value') st.dcValue = numbers.value?.dc ?? st.dcValue;
  st.dcOn = v;
}

const fields = computed(() => fieldsOfSaveState(st, props.sheet));
const numbers = computed(() => { try { return saveNumbers(props.sheet, fields.value); } catch { return null; } });
const worked = computed(() => (numbers.value && st.dcOn !== 'value' && numbers.value.mod != null ? `8 + ${numbers.value.pb} + ${numbers.value.mod}` : ''));

const problem = computed(() => saveProblem(props.sheet, st, { section: props.legendary ? 'Legendary Actions' : null }));
// THE PANEL READS THESE: what Done stores, its name as it will print, and why it cannot be stored yet
// in Legendary Actions the name carries a 2014 cost, "(Costs 2 Actions)", and never a Recharge; 2024 may be once a round
const rowName = () => (props.legendary ? legendaryName(st.name, st.cost ?? 1, edition) : nameOfSaveState(st));
const value = computed(() => (problem.value ? null : { name: rowName(), fields: fields.value, once: props.legendary && edition === '2024' && !!st.once }));
const fullName = computed(() => rowName().trim());
defineExpose({ value, problem, state: st, fullName, dc: computed(() => numbers.value?.dc ?? null) });
</script>

<style scoped>
/* board 8's look, as the Attack form: labelled fields on the panel's surface, solid borders */
.sv-form { display: flex; flex-direction: column; gap: 1.4rem; font-family: var(--par-font-serif); color: var(--par-color-text); }
.sv-form__line { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 1rem 1.4rem; }
.sv-form__group { display: flex; flex-direction: column; gap: 1.2rem; padding-top: 1.2rem; border-top: 1px solid var(--par-color-border-strong); }
.sv-form__field { display: flex; flex-direction: column; gap: 0.5rem; min-width: 0; }
.sv-form__field--grow { flex: 1 1 18rem; }
.sv-form__field--num { flex: 0 0 9rem; }
.sv-form__label, .sv-form__who legend {
  padding: 0; font-family: var(--par-font-sans); font-size: 11px; font-weight: 600; letter-spacing: 0.12em;
  text-transform: uppercase; color: var(--par-color-action-primary);
}
.sv-form__heading { font-size: 12px; }
.sv-form__sub { font-family: var(--par-font-sans); font-size: 12px; color: var(--par-color-text-secondary); }
.sv-form__who { margin: 0; padding: 0; border: 0; min-width: 0; }
.sv-form__radios { display: flex; gap: 1.4rem; height: 36px; align-items: center; margin-top: 0.5rem; }
.sv-form__radio { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 15px; cursor: pointer; }
.sv-form__once { height: 36px; align-self: flex-end; }
.sv-form__radio input { accent-color: var(--par-color-title); }
.sv-form :deep(.par-input), .sv-form :deep(.par-textarea), .sv-form__select {
  box-sizing: border-box; border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md);
  background: var(--par-color-callout-bg-light); font-family: var(--par-font-serif); font-size: 15px; color: var(--par-color-text);
}
.sv-form :deep(.par-input), .sv-form__select { height: 36px; padding: 0 1rem; }
.sv-form :deep(.par-textarea) { min-height: 0; padding: 0.8rem 1rem; line-height: 1.5; width: 100%; }
.sv-form__select { min-width: 0; max-width: 100%; }
.sv-form__dmg { display: flex; flex-wrap: wrap; align-items: center; gap: 0.6rem; }
.sv-form .sv-form__n { width: 6rem; padding: 0 0.6rem; }
.sv-form__die { width: 8rem; }
.sv-form__type { flex: 1 1 14rem; }
.sv-form__avg { font-family: var(--par-font-sans); font-size: 12px; color: var(--par-color-text-secondary); }
.sv-form__x { flex-shrink: 0; width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md); background: transparent; color: var(--par-color-text-secondary); cursor: pointer; }
.sv-form__x:hover { background: var(--par-color-action-destructive-hover); color: var(--par-color-destructive); }
.sv-form__adds { display: flex; flex-wrap: wrap; align-items: center; gap: 0.6rem 1.6rem; }
.sv-form .sv-form__add { display: inline-flex; align-items: center; width: auto; height: 30px; padding: 0 1.2rem; font-size: 13px; }
.sv-form__note { margin: 0; font-family: var(--par-font-sans); font-size: 12px; line-height: 1.4; color: var(--par-color-text-secondary); }
.sv-form__note b { color: var(--par-color-text); }
/* the design system's select caret (ParSelect: a 10px lapis chevron 1rem from the right edge), in place of the
   browser's arrow, which sat on the border (Kenji, 15 December). Declared after the rule above so its `background` does not undo it. */
.sv-form__select { appearance: none; -webkit-appearance: none; padding-right: 3.2rem; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'%3E%3Cpath d='M2 4L5 7L8 4' stroke='%232A4D70' stroke-width='1' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 1rem center; background-size: 10px 10px; cursor: pointer; }
</style>
