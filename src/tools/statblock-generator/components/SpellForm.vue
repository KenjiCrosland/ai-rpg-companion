<template>
  <div class="sp-form parchment" data-testid="spell-form">
    <div class="sp-form__line">
      <div class="sp-form__field">
        <label class="sp-form__label" for="sp-ability">Casts with</label>
        <select id="sp-ability" class="sp-form__select" :value="st.ability" data-testid="spell-ability" @change="st.ability = $event.target.value">
          <option v-for="k in SPELL_ABILITIES" :key="k" :value="k">{{ ABILITY_NAMES[k] }} ({{ signed(spellNumbers(sheet, k).mod) }})</option>
        </select>
      </div>
      <p class="sp-form__note sp-form__worked" data-testid="spell-dc-worked"><b>Spell save DC {{ nums.dc }}, {{ signed(nums.atk) }} to hit</b>, worked out: 8 + {{ nums.pb }} + {{ nums.mod }}</p>
    </div>

    <!-- BOARD 10 (A): one box to add a spell, with how often beside it as four buttons; the choice stays after a spell is added -->
    <div class="sp-form__adder">
      <div class="sp-form__adder-row">
        <div class="sp-form__add">
          <label class="sp-form__label" for="sp-add">Add a spell</label>
          <input id="sp-add" ref="addBox" class="sp-form__input" type="text" autocomplete="off" role="combobox" aria-autocomplete="list"
            :aria-expanded="showList" aria-controls="sp-list" :aria-activedescendant="showList && active >= 0 ? `sp-opt-${active}` : undefined"
            :value="typed" data-testid="spell-add" :placeholder="filtered ? 'Type to narrow the list' : 'Type a few letters, then pick one'"
            @input="onType($event.target.value)" @keydown="onKey" @focus="open = true" @blur="open = false; active = -1" />
        </div>
        <fieldset class="sp-form__how">
          <legend class="sp-form__label">How often it can cast it</legend>
          <div class="sp-form__seg">
            <label v-for="u in HOW_OFTEN" :key="u" class="sp-form__segopt" :class="{ 'sp-form__segopt--on': st.how === u }">
              <input type="radio" name="sp-how" :value="u" :checked="st.how === u" :data-testid="`spell-how-${u}`" @change="st.how = u" />{{ howLabel(u) }}
            </label>
          </div>
        </fieldset>
      </div>
      <!-- a level or a school lists every spell that fits, to browse; typing narrows it -->
      <div class="sp-form__filters">
        <div class="sp-form__field">
          <label class="sp-form__label" for="sp-level">Level</label>
          <select id="sp-level" v-model="level" class="sp-form__select" data-testid="spell-filter-level">
            <option value="">Any</option>
            <option v-for="n in LEVELS" :key="n" :value="String(n)">{{ n ? `Level ${n}` : 'Cantrip' }}</option>
          </select>
        </div>
        <div class="sp-form__field">
          <label class="sp-form__label" for="sp-school">School</label>
          <select id="sp-school" v-model="school" class="sp-form__select" data-testid="spell-filter-school">
            <option value="">Any</option>
            <option v-for="x in schools" :key="x" :value="x">{{ x }}</option>
          </select>
        </div>
        <p v-if="filtered" class="sp-form__note sp-form__count" data-testid="spell-filter-count" aria-live="polite">{{ srdCount }} spell{{ srdCount === 1 ? '' : 's' }}</p>
        <button v-if="filtered" type="button" class="sp-form__clear" data-testid="spell-filter-clear" @click="level = ''; school = ''">Clear</button>
      </div>
      <div v-if="showList" id="sp-list" ref="listBox" class="sp-form__list" :class="{ 'sp-form__list--browse': filtered }" role="listbox" aria-label="Spells">
        <div v-for="(o, k) in list" :id="`sp-opt-${k}`" :key="o.key" class="sp-form__opt" role="option"
          :aria-selected="active === k" :aria-disabled="o.here || undefined"
          :class="{ 'sp-form__opt--active': active === k, 'sp-form__opt--here': o.here, 'sp-form__opt--typed': o.typed }"
          :data-testid="o.typed ? 'spell-option-typed' : `spell-option-${k}`" @mousedown.prevent="choose(o)">
          <span>{{ o.label }}</span><small>{{ o.note }}</small>
        </div>
      </div>
      <p v-if="filtered && !srdCount" class="sp-form__note sp-form__empty" data-testid="spell-filter-none">No SRD spell fits.</p>
      <p class="sp-form__note">Pick how often first, then add the spell. "2/Day" means each spell in that group can be cast twice a day. Pick a level or a school to browse. A spell that isn't in the SRD can be typed in; the balance check won't count it.</p>
    </div>

    <!-- the spells, under how often: a group shows while it has a spell -->
    <p v-if="!shown.length" class="sp-form__note sp-form__empty" data-testid="spell-empty">No spells yet.</p>
    <div v-else class="sp-form__groups">
      <div v-for="g in shown" :key="g.uses" class="sp-form__grp" role="group" :aria-label="`${usesLabel(g.uses)} spells`" :data-testid="`spell-group-${g.uses}`">
        <span class="sp-form__when">{{ usesLabel(g.uses) }}</span>
        <div class="sp-form__chips">
          <span v-for="(name, i) in g.spells" :key="name" class="sp-form__chip" :class="{ 'sp-form__chip--out': !noteOf(name).counted }"
            :data-testid="`spell-chip-${g.uses}-${i}`" :data-note="noteOf(name).text">
            <span>{{ name }}</span> <small>{{ noteOf(name).text }}</small>
            <button type="button" class="sp-form__x" :aria-label="`Remove ${name}`" :data-testid="`spell-chip-remove-${g.uses}-${i}`" @click="removeSpell(g.uses, name)">
              <svg aria-hidden="true" width="9" height="9" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8" /></svg>
            </button>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * THE SPELL BLOCK FORM (board 10, option A; scripts/smoke-evidence/HANDOFF-spell-block-layout-report-2026-12-08.md). Its fields only: the
 * panel around it (`SpellPanel`) holds the sentence, the balance lines and the buttons. For a NEW block only. One box
 * adds a spell to the group "how often" names; a group shows while it has a spell. Each spell's note is the check's own
 * read (`spellNote`); the list offers the edition's SRD spells.
 */
import { reactive, ref, computed, watch, nextTick } from 'vue';
import { SPELL_USES, HOW_OFTEN, usesLabel, howLabel, spellNumbers, spellNote, spellMatches, spellName, fieldsOfSpellState, spellProblem, spellSchools, levelSchoolLabel } from '../format-2024/spell-edit.mjs';
import { editionOfSheet } from '../format-2024/attack-edit.mjs';
import { ABILITY_NAMES, SPELL_ABILITIES } from '../format-2024/row-fields.mjs';

const props = defineProps({
  /** the editor's live sheet, a snapshot: the form never writes to it */
  sheet: { type: Object, required: true },
  /** the form state to start from (`newSpellState`, or `spellStateOf` after writing by hand) */
  initial: { type: Object, required: true },
});

const signed = (n) => (n < 0 ? `−${Math.abs(n)}` : `+${n}`);
const st = reactive({ how: 0, ...JSON.parse(JSON.stringify(props.initial)) });
st.groups = st.groups.filter((g) => g.spells.length); // a group exists only while it has a spell
const nums = computed(() => spellNumbers(props.sheet, st.ability));
const allSpells = computed(() => st.groups.flatMap((g) => g.spells));
const noteOf = (name) => spellNote(props.sheet, name);
// the groups in the order they print
const shown = computed(() => SPELL_USES.map((u) => st.groups.find((g) => g.uses === u)).filter(Boolean));

// the picker
const addBox = ref(null);
const typed = ref('');
const open = ref(false);
const active = ref(-1);
const listBox = ref(null);
// the filters: a level (cantrips are 0) and a school, of the sheet's edition
const LEVELS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const level = ref('');
const school = ref('');
const schools = computed(() => spellSchools(editionOfSheet(props.sheet)));
const filtered = computed(() => level.value !== '' || !!school.value);
const matches = computed(() => spellMatches(props.sheet, typed.value, allSpells.value, { level: level.value === '' ? null : Number(level.value), school: school.value }));
const srdCount = computed(() => matches.value.length);
const list = computed(() => {
  const t = typed.value.trim();
  if (!t && !filtered.value) return [];
  const found = matches.value.map((m) => ({ key: m.name, label: m.name, name: m.name, note: `${levelSchoolLabel(m)} · ${m.note}${m.here ? ' · already added' : ''}`, here: m.here }));
  if (!t) return found;
  const exact = found.some((m) => m.name.toLowerCase() === t.toLowerCase());
  const taken = allSpells.value.some((n) => n.toLowerCase() === t.toLowerCase());
  if (!exact && !taken) found.push({ key: '__typed__', label: `Use "${t}" as I typed it`, name: t, note: "not an SRD spell; the balance check won't count it", typed: true });
  return found;
});
// typed: a dropdown while the box has focus; filtered: the list stays open to browse
const showList = computed(() => list.value.length > 0 && (filtered.value || open.value));
watch([level, school], () => { active.value = -1; if (listBox.value) listBox.value.scrollTop = 0; });
// the option the arrow keys reach is scrolled into view in a long list
watch(active, (k) => { if (k >= 0) nextTick(() => listBox.value?.querySelector(`#sp-opt-${k}`)?.scrollIntoView({ block: 'nearest' })); });
function onType(v) { typed.value = v; open.value = true; active.value = -1; }
/** a spell goes in the group "how often" names; that group appears with its first spell */
function add(name) {
  const n = spellName(props.sheet, name);
  if (!n || allSpells.value.some((x) => x.toLowerCase() === n.toLowerCase())) return;
  let g = st.groups.find((x) => x.uses === st.how);
  if (!g) { g = { uses: st.how, spells: [] }; st.groups.push(g); }
  g.spells.push(n);
  typed.value = ''; active.value = -1;
}
function choose(o) { if (!o.here) add(o.name); }
function onKey(e) {
  const l = list.value;
  if (e.key === 'ArrowDown' && l.length) { e.preventDefault(); open.value = true; active.value = (active.value + 1) % l.length; }
  else if (e.key === 'ArrowUp' && l.length) { e.preventDefault(); active.value = active.value <= 0 ? l.length - 1 : active.value - 1; }
  else if (e.key === 'Enter') {
    e.preventDefault();
    if (active.value >= 0 && l[active.value]) choose(l[active.value]);
    else if (typed.value.trim()) add(typed.value);
  } else if (e.key === 'Escape' && typed.value.trim()) {
    // Escape with text clears the box; Escape on an empty box is the panel's Cancel
    e.stopPropagation(); e.preventDefault(); typed.value = ''; active.value = -1;
  }
}
/** a chip's ✕: the spell goes, its group with its last spell, and focus goes back to the add box */
function removeSpell(uses, name) {
  const g = st.groups.find((x) => x.uses === uses);
  if (g) g.spells = g.spells.filter((x) => x !== name);
  st.groups = st.groups.filter((x) => x.spells.length);
  addBox.value?.focus();
}

const fields = computed(() => fieldsOfSpellState(st));
const problem = computed(() => spellProblem(st));
// THE PANEL READS THESE: what Done stores, and why it cannot be stored yet
const value = computed(() => (problem.value ? null : { fields: fields.value }));
defineExpose({ value, problem, state: st });
</script>

<style scoped>
/* the editor's look (board 8), laid out as board 10 (A) */
.sp-form { display: flex; flex-direction: column; gap: 1.4rem; font-family: var(--par-font-serif); color: var(--par-color-text); }
.sp-form__line { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 1rem 1.4rem; }
.sp-form__field { display: flex; flex-direction: column; gap: 0.5rem; min-width: 0; }
.sp-form__label { padding: 0; font-family: var(--par-font-sans); font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--par-color-action-primary); }
.sp-form__select, .sp-form__input {
  box-sizing: border-box; height: 36px; padding: 0 1rem; border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md);
  background: var(--par-color-callout-bg-light); font-family: var(--par-font-serif); font-size: 15px; color: var(--par-color-text); min-width: 0; max-width: 100%;
}
.sp-form__input { width: 100%; }
.sp-form__note { margin: 0; font-family: var(--par-font-sans); font-size: 12px; line-height: 1.45; color: var(--par-color-text-secondary); }
.sp-form__note b { color: var(--par-color-text); }
.sp-form__worked { padding-bottom: 0.9rem; }
.sp-form__empty { font-style: italic; }

/* the add box: its own bordered box */
.sp-form__adder { display: flex; flex-direction: column; gap: 1rem; padding: 1.2rem; border: 1px solid var(--par-color-border-strong); border-radius: var(--par-radius-md); background: var(--par-color-surface); }
.sp-form__adder-row { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 1rem 1.4rem; }
.sp-form__add { flex: 1 1 26rem; display: flex; flex-direction: column; gap: 0.5rem; min-width: 0; }
.sp-form__how { margin: 0; padding: 0; border: 0; min-width: 0; display: flex; flex-direction: column; gap: 0.5rem; }
.sp-form__seg { display: inline-flex; height: 36px; box-sizing: border-box; border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md); overflow: hidden; }
.sp-form__segopt {
  position: relative; display: inline-flex; align-items: center; padding: 0 1.3rem; white-space: nowrap; cursor: pointer;
  font-family: var(--par-font-sans); font-size: 13px; font-weight: 500; color: var(--par-color-text);
  background: var(--par-color-callout-bg-light); border-right: 1px solid var(--par-color-border-deep);
}
.sp-form__segopt:last-child { border-right: 0; }
.sp-form__segopt input { position: absolute; opacity: 0; width: 1px; height: 1px; margin: 0; }
.sp-form__segopt--on { background: var(--par-color-action-primary); color: var(--par-color-surface); font-weight: 600; }
.sp-form__segopt:focus-within { outline: 2px solid var(--par-color-action-primary); outline-offset: -4px; }
.sp-form__segopt--on:focus-within { outline-color: var(--par-color-surface); }
.sp-form__list { padding: 0.3rem 0; border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md); background: var(--par-color-surface); box-shadow: 0 4px 12px rgba(90, 60, 30, 0.12); }
.sp-form__opt { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 0.2rem 1.2rem; padding: 0.5rem 1rem; cursor: pointer; font-size: 14px; }
.sp-form__opt small { font-family: var(--par-font-sans); font-size: 11px; color: var(--par-color-text-secondary); }
.sp-form__opt--active { background: var(--par-color-callout-bg); }
.sp-form__opt--here { cursor: default; opacity: 0.6; }
.sp-form__opt--typed { border-top: 1px solid var(--par-color-border-strong); color: var(--par-color-action-primary); }

.sp-form__list--browse { max-height: 28rem; overflow-y: auto; }
.sp-form__filters { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 0.8rem 1.4rem; }
.sp-form__filters .sp-form__select { min-width: 12rem; }
.sp-form__count { padding-bottom: 0.9rem; font-weight: 600; font-variant-numeric: tabular-nums; }
.sp-form__clear {
  height: 36px; padding: 0 1.2rem; border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md); background: transparent;
  font-family: var(--par-font-sans); font-size: 13px; font-weight: 500; color: var(--par-color-action-primary); cursor: pointer;
}
.sp-form__clear:hover { background: var(--par-color-callout-bg); }
.sp-form__clear:focus-visible { outline: 2px solid var(--par-color-action-primary); outline-offset: 2px; }

/* the spells, under how often */
.sp-form__grp { display: grid; grid-template-columns: 12rem minmax(0, 1fr); gap: 0.6rem 1.4rem; align-items: start; padding: 1rem 0; border-top: 1px solid var(--par-color-border-strong); }
.sp-form__groups > :first-child { border-top: 0; padding-top: 0; }
.sp-form__when { font-size: 15px; font-weight: 700; line-height: 30px; }
.sp-form__chips { display: flex; flex-wrap: wrap; gap: 0.6rem; }
.sp-form__chip {
  display: inline-flex; flex-wrap: wrap; align-items: center; gap: 0 0.5rem; min-height: 30px; padding: 0 0.4rem 0 0.9rem; max-width: 100%;
  border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md); background: var(--par-color-surface); font-size: 14px;
}
.sp-form__chip > span { white-space: nowrap; }
.sp-form__chip small { font-family: var(--par-font-sans); font-size: 11px; color: var(--par-color-text-secondary); }
.sp-form__chip--out { background: var(--par-color-callout-bg); }
.sp-form__chip--out small { font-style: italic; }
.sp-form__x { width: 22px; height: 22px; display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: var(--par-radius-md); background: transparent; color: var(--par-color-text-secondary); cursor: pointer; }
.sp-form__x:hover { background: var(--par-color-action-destructive-hover); color: var(--par-color-destructive); }

/* a phone: the add box above the four buttons, a group's name above its chips */
@media (max-width: 560px) {
  .sp-form__adder-row { flex-direction: column; align-items: stretch; }
  .sp-form__add { flex: 0 0 auto; }
  .sp-form__segopt { flex: 1 1 0; justify-content: center; padding: 0 0.6rem; }
  .sp-form__seg { display: flex; }
  .sp-form__grp { grid-template-columns: minmax(0, 1fr); }
}
/* the design system's select caret (ParSelect: a 10px lapis chevron 1rem from the right edge), in place of the
   browser's arrow, which sat on the border (Kenji, 15 December). Declared after the rule above so its `background` does not undo it. */
.sp-form__select { appearance: none; -webkit-appearance: none; padding-right: 3.2rem; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'%3E%3Cpath d='M2 4L5 7L8 4' stroke='%232A4D70' stroke-width='1' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 1rem center; background-size: 10px 10px; cursor: pointer; }
</style>
