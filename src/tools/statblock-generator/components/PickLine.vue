<template>
  <!-- ONE PICKED LINE OF THE SHEET (the board "pick it, don't type it", Kenji's "as drawn", 14 December): skills, senses or
       speed as chips. A skill's number is worked out from its score and the proficiency bonus, with an expertise switch;
       a sense's range and a speed step with − and +; any number can be typed over. A part no chip can hold stays as
       text, editable. The line is written back in the sheet's own words (format-2024/pick-lines.mjs). -->
  <ParPickInput v-model:query="query" :options="options" :label="label" :add-label="`Add to ${label}`" :input-id="inputId"
    :slot-attrs="{ 'data-testid': `pick-${kind}-add` }" class="pick-line" :data-testid="`pick-${kind}`" @pick="onPick" @enter="onText" @leave="onText">
    <!-- skills -->
    <template v-if="kind === 'skills'">
      <span v-for="(it, i) in items" :key="`${it.name ?? it.text}-${i}`" class="pick-line__chip" :data-testid="`pick-skills-chip-${i}`"
        :data-name="it.name ?? ''" :data-level="it.name ? (level(it) ?? 'off') : 'text'">
        <template v-if="it.name">
          <span class="pick-line__name">{{ it.name }}</span>
          <!-- a number off the rules: its dashed box, and on hover or focus (a tap on a phone) why the rules give what they
               give (Kenji, 14 December: a tooltip, not a note under the line) -->
          <ParTooltip :text="ruleNote(it)" placement="bottom">
            <input class="pick-line__num" :class="{ 'pick-line__num--off': level(it) === null }" :value="signed(it.value)" inputmode="numeric"
              :aria-label="`${it.name} bonus`" :aria-description="ruleNote(it) || undefined" :data-testid="`pick-skills-value-${i}`"
              @change="(e) => setValue(i, e.target.value, e.target)" @keydown.enter.prevent="(e) => e.target.blur()" />
          </ParTooltip>
          <ParCheckbox :model-value="level(it) === 2" class="pick-line__check" :data-testid="`skill-expertise-${i}`"
            @update:model-value="emitLine(toggleExpertise(modelValue, it.name, scores, pb))">expertise<span class="pick-line__sr">{{ ` in ${it.name}` }}</span></ParCheckbox>
        </template>
        <input v-else class="pick-line__text" :value="it.text" :size="Math.max(8, String(it.text).length + 1)" :aria-label="`${label}: kept as written`" :data-testid="`pick-skills-text-${i}`"
          @change="(e) => setText(i, e.target.value, e.target)" @keydown.enter.prevent="(e) => e.target.blur()" />
        <button type="button" class="pick-line__x" :aria-label="`Remove ${it.name ?? it.text}`" :data-testid="`pick-skills-remove-${i}`" @click="remove(i)">×</button>
      </span>
    </template>
    <!-- senses, then Passive Perception (worked out, never typed) -->
    <template v-else-if="kind === 'senses'">
      <span v-for="(it, i) in items" :key="`${it.sense ?? it.text}-${i}`" class="pick-line__chip" :data-testid="`pick-senses-chip-${i}`" :data-name="it.sense ?? ''">
        <template v-if="it.sense">
          <span class="pick-line__name">{{ cap(it.sense) }}</span>
          <span class="pick-line__stepper">
            <button type="button" class="pick-line__step" :aria-label="`Shorter ${it.sense}`" :data-testid="`pick-senses-less-${i}`" @click="setValue(i, stepRange(it.range, -1))">−</button>
            <input class="pick-line__step-num" :value="`${it.range} ft.`" inputmode="numeric" :aria-label="`${cap(it.sense)} range in feet`" :data-testid="`pick-senses-value-${i}`"
              @change="(e) => setValue(i, e.target.value, e.target)" @keydown.enter.prevent="(e) => e.target.blur()" />
            <button type="button" class="pick-line__step" :aria-label="`Longer ${it.sense}`" :data-testid="`pick-senses-more-${i}`" @click="setValue(i, stepRange(it.range, 1))">+</button>
          </span>
          <span v-if="it.note" class="pick-line__note">{{ it.note }}</span>
        </template>
        <input v-else class="pick-line__text" :value="it.text" :size="Math.max(8, String(it.text).length + 1)" :aria-label="`${label}: kept as written`" :data-testid="`pick-senses-text-${i}`"
          @change="(e) => setText(i, e.target.value, e.target)" @keydown.enter.prevent="(e) => e.target.blur()" />
        <button type="button" class="pick-line__x" :aria-label="`Remove ${it.sense ?? it.text}`" :data-testid="`pick-senses-remove-${i}`" @click="remove(i)">×</button>
      </span>
      <span class="pick-line__chip pick-line__chip--fixed" data-testid="senses-passive">Passive Perception <b>{{ passive }}</b></span>
    </template>
    <!-- speed: walking first and always there; Fly can hover -->
    <template v-else>
      <span v-for="(it, i) in items" :key="`${it.mode ?? it.text}-${i}`" class="pick-line__chip" :data-testid="`pick-speed-chip-${i}`" :data-name="it.mode ?? ''">
        <template v-if="it.mode">
          <span class="pick-line__name">{{ it.mode === 'walk' ? 'Walk' : cap(it.mode) }}</span>
          <span class="pick-line__stepper">
            <button type="button" class="pick-line__step" :aria-label="`Slower ${modeName(it)}`" :data-testid="`pick-speed-less-${i}`" @click="setValue(i, stepSpeed(it.value, -1))">−</button>
            <input class="pick-line__step-num" :value="`${it.value} ft.`" inputmode="numeric" :aria-label="`${modeName(it)} speed in feet`" :data-testid="`pick-speed-value-${i}`"
              @change="(e) => setValue(i, e.target.value, e.target)" @keydown.enter.prevent="(e) => e.target.blur()" />
            <button type="button" class="pick-line__step" :aria-label="`Faster ${modeName(it)}`" :data-testid="`pick-speed-more-${i}`" @click="setValue(i, stepSpeed(it.value, 1))">+</button>
          </span>
          <ParCheckbox v-if="it.mode === 'fly'" :model-value="!!it.hover" class="pick-line__check" :data-testid="`speed-hover-${i}`"
            @update:model-value="emitLine(toggleHover(modelValue, i))">hover</ParCheckbox>
          <span v-if="it.note" class="pick-line__note">{{ it.note }}</span>
        </template>
        <input v-else class="pick-line__text" :value="it.text" :size="Math.max(8, String(it.text).length + 1)" :aria-label="`${label}: kept as written`" :data-testid="`pick-speed-text-${i}`"
          @change="(e) => setText(i, e.target.value, e.target)" @keydown.enter.prevent="(e) => e.target.blur()" />
        <button v-if="i > 0 || it.mode !== 'walk'" type="button" class="pick-line__x" :aria-label="`Remove ${it.mode ? modeName(it) : it.text}`"
          :data-testid="`pick-speed-remove-${i}`" @click="remove(i)">×</button>
      </span>
    </template>
  </ParPickInput>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue';
import ParPickInput from '@/parchment/ParPickInput.vue';
import { ParCheckbox, ParTooltip } from '@/parchment';
import {
  readSkills, writeSkills, skillLevel, skillRuleValues, skillOptions, addSkill, toggleExpertise, setSkillValue, removeSkillAt,
  readSenses, writeSenses, senseOptions, addSense, setSenseRange, removeSenseAt, stepRange, passiveOf,
  readSpeed, writeSpeed, speedOptions, addMode, setSpeedValue, toggleHover, removeSpeedAt, stepSpeed, addText,
} from '../format-2024/pick-lines.mjs';

const props = defineProps({
  /** 'skills' | 'senses' | 'speed' */
  kind: { type: String, required: true },
  modelValue: { type: String, default: '' },
  edition: { type: String, required: true },
  label: { type: String, required: true },
  inputId: { type: String, default: undefined },
  /** the live ability scores, { STR: 16, … }, and the proficiency bonus: a skill's number is worked out from them */
  scores: { type: Object, default: () => ({}) },
  pb: { type: Number, default: 2 },
  /** the sheet's skills line, for Passive Perception when the senses line has none */
  skills: { type: String, default: '' },
});
const emit = defineEmits(['update:modelValue']);

const query = ref('');
const signed = (n) => (n < 0 ? `−${-n}` : `+${n}`);
const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
const modeName = (it) => (it.mode === 'walk' ? 'walking' : it.mode);
const emitLine = (line) => emit('update:modelValue', line);
const number = (v) => Number(String(v).replace(/[−–]/g, '-').replace(/[^\d-]/g, ''));

const items = computed(() => (props.kind === 'skills' ? readSkills(props.modelValue)
  : props.kind === 'senses' ? readSenses(props.modelValue).items : readSpeed(props.modelValue)));
const level = (it) => skillLevel(it, props.scores, props.pb);
/** why the rules give what they give, for a skill whose number is neither: shown only then */
function ruleNote(it) {
  if (!it?.name || level(it) !== null) return '';
  const [prof, exp] = skillRuleValues(it.name, props.scores, props.pb);
  return `The rules give ${signed(prof)}: ${it.ability} ${signed(prof - props.pb)} plus proficiency ${signed(props.pb)}. With expertise, ${signed(exp)}.`;
}
const passive = computed(() => passiveOf(props.modelValue, props.skills, props.scores.WIS));

const options = computed(() => {
  if (props.kind === 'skills') return skillOptions(props.modelValue, query.value, props.scores, props.pb).map((o) => ({ value: o.name, text: o.name, detail: `${o.ability} · would be ${signed(o.value)}` }));
  if (props.kind === 'senses') return senseOptions(props.modelValue, query.value).map((o) => ({ value: o.name, text: cap(o.name), detail: `${o.range} ft.`, n: o.range }));
  return speedOptions(props.modelValue, query.value).map((o) => ({ value: o.name, text: cap(o.name), detail: `${o.value} ft.`, n: o.value }));
});
function onPick(o) {
  const line = props.modelValue;
  if (props.kind === 'skills') emitLine(addSkill(line, o.value, props.scores, props.pb));
  else if (props.kind === 'senses') emitLine(addSense(line, o.value, o.n, props.edition));
  else emitLine(addMode(line, o.value, o.n, props.edition));
  query.value = '';
}
/** what a chip's box shows: the number the line holds */
const shown = (it) => (!it ? '' : it.name ? signed(it.value) : it.sense ? `${it.range} ft.` : it.mode ? `${it.value} ft.` : it.text);
/** after a change, each box shows what the line holds, even when the change was refused ("abc", an emptied box) */
const showStored = (el, i) => nextTick(() => { if (el?.isConnected) el.value = shown(items.value[i]); });
function setValue(i, v, el) {
  const n = number(v);
  if (Number.isFinite(n) && /\d/.test(String(v))) {
    if (props.kind === 'skills') emitLine(setSkillValue(props.modelValue, items.value[i].name, n));
    else if (props.kind === 'senses') emitLine(setSenseRange(props.modelValue, i, n, props.edition));
    else emitLine(setSpeedValue(props.modelValue, i, n));
  }
  showStored(el, i);
}
/** text that is nothing the list offers, added as written (Enter, or the box left with it): the picks fix order, item 1 */
function onText(typed) {
  emitLine(addText(props.modelValue, props.kind, typed, props.edition));
  query.value = '';
}
/** a kept part, typed over: the whole line is read again, so a part typed into a chip's shape becomes that chip */
function setText(i, text, el) {
  showStored(el, i);
  if (props.kind === 'senses') {
    const r = readSenses(props.modelValue);
    r.items[i] = { text: text.trim(), src: text.trim() };
    emitLine(writeSenses({ ...r, items: r.items.filter((x) => x.text !== '') }, props.edition));
    return;
  }
  const list = (props.kind === 'skills' ? readSkills : readSpeed)(props.modelValue);
  list[i] = { text: text.trim(), src: text.trim() };
  emitLine((props.kind === 'skills' ? writeSkills : writeSpeed)(list.filter((x) => x.text !== '')));
}
function remove(i) {
  if (props.kind === 'skills') emitLine(removeSkillAt(props.modelValue, i));
  else if (props.kind === 'senses') emitLine(removeSenseAt(props.modelValue, i, props.edition));
  else emitLine(removeSpeedAt(props.modelValue, i));
}
</script>

<style scoped>
.pick-line__chip {
  max-width: 100%;
  display: inline-flex; align-items: center; gap: 7px; min-height: 32px; padding: 0 4px 0 10px; box-sizing: border-box;
  border: 1px solid var(--par-color-border-strong); border-radius: var(--par-radius-md); background: var(--par-color-surface-card);
  font-family: var(--par-font-serif); font-size: 14.5px; color: var(--par-color-text); white-space: nowrap;
}
.pick-line__chip--fixed { border-style: dashed; background: transparent; color: var(--par-color-text-secondary); padding-right: 10px; }
.pick-line__chip--fixed b { color: var(--par-color-text); }
.pick-line__name { font-family: var(--par-font-serif); }
.pick-line__num {
  width: 2.7em; height: 24px; padding: 0 1px; border: 1px solid transparent; border-radius: var(--par-radius-sm); background: transparent;
  font-family: var(--par-font-serif); font-size: 14.5px; font-weight: 700; color: var(--par-color-text); text-align: center;
}
.pick-line__num:hover, .pick-line__num:focus { border-color: var(--color-action-rest); background: var(--par-color-surface-card); outline: none; }
.pick-line__num--off { border-color: var(--par-color-border-strong); border-style: dashed; }
/* expertise and hover: a small checkbox with its word, quieter than the chip's name (Kenji, 14 December: the pills
   were too prominent) */
.pick-line__check { gap: 4px; font-size: 12px; color: var(--par-color-text-secondary); }
.pick-line__check :deep(.par-checkbox__field) { width: 13px; height: 13px; }
.pick-line__x:focus-visible, .pick-line__step:focus-visible { outline: 2px solid var(--par-color-action-primary); outline-offset: 1px; }
.pick-line__x {
  display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; padding: 0; border: 0; border-radius: var(--par-radius-sm);
  background: transparent; color: var(--par-color-text-secondary); font-size: 16px; cursor: pointer;
}
.pick-line__x:hover { background: var(--par-color-action-destructive-hover, rgba(122, 31, 31, 0.06)); color: var(--par-color-destructive, #A03333); }
.pick-line__stepper { display: inline-flex; align-items: stretch; border: 1px solid var(--par-color-border-strong); border-radius: var(--par-radius-md); overflow: hidden; background: var(--par-color-field-bg); }
.pick-line__step {
  width: 26px; height: 24px; padding: 0; border: 0; background: var(--par-color-surface-card); color: var(--par-color-action-primary);
  font-family: var(--par-font-sans); font-size: 16px; font-weight: 600; cursor: pointer;
}
.pick-line__step-num {
  width: 4.6em; height: 24px; padding: 0 4px; border: 0; border-left: 1px solid var(--par-color-border-strong); border-right: 1px solid var(--par-color-border-strong);
  background: transparent; font-family: var(--par-font-serif); font-size: 14px; font-weight: 600; color: var(--par-color-text); text-align: center;
}
.pick-line__step-num:focus { outline: 2px solid var(--color-action-rest); outline-offset: -2px; }
.pick-line__note { font-size: 13px; font-style: italic; color: var(--par-color-text-secondary); white-space: normal; }
.pick-line__text {
  /* as wide as its text (the size attribute), never wider than the line: print's Swarm of Insects keeps "Climb or Fly
     20 ft. (GM's choice)" whole (the gate order, 1.1) */
  width: auto; max-width: 100%; min-width: 0; flex: 0 1 auto; box-sizing: border-box; height: 26px; padding: 0 6px;
  border: 1px dashed var(--par-color-border-strong); border-radius: var(--par-radius-sm);
  background: transparent; font-family: var(--par-font-serif); font-size: 14.5px; color: var(--par-color-text);
}
.pick-line__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
/* thumb-sized on a phone: every button at least 36 px tall inside a 44 px chip (the board) */
@media (max-width: 600px) {
  .pick-line__chip { min-height: 44px; max-width: 100%; flex-wrap: wrap; row-gap: 4px; font-size: 15.5px; padding-left: 12px; white-space: normal; }
  .pick-line__x { width: 36px; height: 36px; font-size: 18px; }
  .pick-line__check { min-height: 36px; font-size: 13px; }
  .pick-line__check :deep(.par-checkbox__field) { width: 16px; height: 16px; }
  .pick-line__step { width: 40px; height: 36px; font-size: 20px; }
  .pick-line__step-num { width: 4.2em; height: 36px; font-size: 15px; }
  .pick-line__num { height: 36px; }
  .pick-line__text { height: 36px; }
}
</style>
