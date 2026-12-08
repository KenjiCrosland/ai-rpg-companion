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

    <div v-for="(g, gi) in st.groups" :key="gi" class="sp-form__group" role="group" :aria-label="`${usesLabel(g.uses)} spells`" :data-testid="`spell-group-${gi}`">
      <div class="sp-form__group-head">
        <label class="sp-form__sr" :for="`sp-uses-${gi}`">How often</label>
        <select :id="`sp-uses-${gi}`" class="sp-form__select sp-form__when" :value="g.uses" :data-testid="`spell-group-uses-${gi}`"
          @change="g.uses = Number($event.target.value)">
          <option v-for="u in usesFor(gi)" :key="u" :value="u">{{ usesLabel(u) }}</option>
        </select>
        <button v-if="!g.spells.length && st.groups.length > 1" type="button" class="sp-form__link" :data-testid="`spell-group-remove-${gi}`"
          @click="st.groups.splice(gi, 1)">Remove this group</button>
      </div>
      <div class="sp-form__group-body">
      <div class="sp-form__chips">
        <span v-for="(name, si) in g.spells" :key="name" class="sp-form__chip" :class="{ 'sp-form__chip--out': !noteOf(name).counted }"
          :data-testid="`spell-chip-${gi}-${si}`" :data-note="noteOf(name).text">
          <span>{{ name }}</span> <small>{{ noteOf(name).text }}</small>
          <button type="button" class="sp-form__x" :aria-label="`Remove ${name}`" :data-testid="`spell-chip-remove-${gi}-${si}`" @click="removeSpell(gi, si)">
            <svg aria-hidden="true" width="9" height="9" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8" /></svg>
          </button>
        </span>
      </div>
      <!-- ADD A SPELL: a combobox over the edition's SRD spells, each with its note; Enter on text with no match uses it as typed -->
      <div class="sp-form__add">
        <label class="sp-form__label" :for="`sp-add-${gi}`">Add a spell</label>
        <input :id="`sp-add-${gi}`" class="sp-form__input" type="text" autocomplete="off" role="combobox" aria-autocomplete="list"
          :aria-expanded="open === gi && options(gi).length > 0" :aria-controls="`sp-list-${gi}`"
          :aria-activedescendant="open === gi && active >= 0 ? `sp-opt-${gi}-${active}` : undefined"
          :value="typed[gi] ?? ''" :data-testid="`spell-add-${gi}`" placeholder="Type a few letters"
          @input="onType(gi, $event.target.value)" @keydown="onKey(gi, $event)" @focus="open = gi" @blur="onBlur(gi)" />
        <div v-if="open === gi && options(gi).length" :id="`sp-list-${gi}`" class="sp-form__list" role="listbox" :aria-label="`Spells for ${usesLabel(g.uses)}`">
          <div v-for="(o, k) in options(gi)" :id="`sp-opt-${gi}-${k}`" :key="o.key" class="sp-form__opt" role="option"
            :aria-selected="active === k" :aria-disabled="o.here || undefined" :class="{ 'sp-form__opt--active': active === k, 'sp-form__opt--here': o.here }"
            :data-testid="o.typed ? `spell-option-typed-${gi}` : `spell-option-${gi}-${k}`" @mousedown.prevent="choose(gi, o)">
            <span>{{ o.label }}</span><small>{{ o.note }}</small>
          </div>
        </div>
      </div>
      </div>
    </div>

    <div v-if="unusedUses.length">
      <ParAddNewButton class="sp-form__add-group" data-testid="spell-group-add" @click="addGroup">+ Add a group ({{ unusedUses.map(usesLabel).join(', ') }})</ParAddNewButton>
    </div>
  </div>
</template>

<script setup>
/**
 * THE SPELL BLOCK FORM (board 5; the spell block order, scripts/smoke-evidence/HANDOFF-spell-block-report-2026-12-07.md).
 * Its fields only: the panel around it (`SpellPanel`) holds the sentence, the balance lines and the buttons. For a NEW
 * block only. Each spell's note is the check's own read (`spellNote`); matches come from the edition's SRD list.
 */
import { reactive, ref, computed } from 'vue';
import { ParAddNewButton } from '@/parchment';
import { SPELL_USES, usesLabel, spellNumbers, spellNote, spellMatches, spellName, fieldsOfSpellState, spellProblem } from '../format-2024/spell-edit.mjs';
import { ABILITY_NAMES, SPELL_ABILITIES } from '../format-2024/row-fields.mjs';

const props = defineProps({
  /** the editor's live sheet, a snapshot: the form never writes to it */
  sheet: { type: Object, required: true },
  /** the form state to start from (`newSpellState`, or `spellStateOf` after writing by hand) */
  initial: { type: Object, required: true },
});

const signed = (n) => (n < 0 ? `−${Math.abs(n)}` : `+${n}`);
const st = reactive(JSON.parse(JSON.stringify(props.initial)));
const nums = computed(() => spellNumbers(props.sheet, st.ability));
const allSpells = computed(() => st.groups.flatMap((g) => g.spells));
const noteOf = (name) => spellNote(props.sheet, name);

// a group's frequency: its own and any no other group has
const usesFor = (gi) => SPELL_USES.filter((u) => u === st.groups[gi].uses || !st.groups.some((g) => g.uses === u));
const unusedUses = computed(() => SPELL_USES.filter((u) => !st.groups.some((g) => g.uses === u)));
function addGroup() { st.groups.push({ uses: unusedUses.value[0], spells: [] }); }

// the picker
const typed = reactive({});
const open = ref(-1);
const active = ref(-1);
function options(gi) {
  const t = String(typed[gi] ?? '').trim();
  if (!t) return [];
  const found = spellMatches(props.sheet, t, allSpells.value).map((m) => ({ key: m.name, label: m.name, name: m.name, note: `level ${m.level} · ${m.note}${m.here ? ' · already here' : ''}`, here: m.here }));
  const exact = found.some((m) => m.name.toLowerCase() === t.toLowerCase());
  const taken = allSpells.value.some((n) => n.toLowerCase() === t.toLowerCase());
  if (!exact && !taken) found.push({ key: '__typed__', label: `Use "${t}" as I typed it`, name: t, note: 'the balance check will not count it', typed: true });
  return found;
}
function onType(gi, v) { typed[gi] = v; open.value = gi; active.value = -1; }
function add(gi, name) {
  const n = spellName(props.sheet, name);
  if (!n || allSpells.value.some((x) => x.toLowerCase() === n.toLowerCase())) return false;
  st.groups[gi].spells.push(n);
  typed[gi] = ''; active.value = -1;
  return true;
}
function choose(gi, o) { if (!o.here) add(gi, o.name); }
function onKey(gi, e) {
  const list = options(gi);
  if (e.key === 'ArrowDown' && list.length) { e.preventDefault(); open.value = gi; active.value = (active.value + 1) % list.length; }
  else if (e.key === 'ArrowUp' && list.length) { e.preventDefault(); active.value = active.value <= 0 ? list.length - 1 : active.value - 1; }
  else if (e.key === 'Enter') {
    e.preventDefault();
    if (active.value >= 0 && list[active.value]) choose(gi, list[active.value]);
    else if (String(typed[gi] ?? '').trim()) add(gi, typed[gi]);
  } else if (e.key === 'Escape' && String(typed[gi] ?? '').trim()) {
    // Escape with text clears the box; Escape on an empty box is the panel's Cancel
    e.stopPropagation(); e.preventDefault(); typed[gi] = ''; active.value = -1;
  }
}
function onBlur(gi) { if (open.value === gi) open.value = -1; active.value = -1; }
function removeSpell(gi, si) {
  st.groups[gi].spells.splice(si, 1);
  document.getElementById(`sp-add-${gi}`)?.focus();
}

const fields = computed(() => fieldsOfSpellState(st));
const problem = computed(() => spellProblem(st));
// THE PANEL READS THESE: what Done stores, and why it cannot be stored yet
const value = computed(() => (problem.value ? null : { fields: fields.value }));
defineExpose({ value, problem, state: st });
</script>

<style scoped>
/* the editor's look (board 8), as the Attack and Save forms */
.sp-form { display: flex; flex-direction: column; gap: 1.4rem; font-family: var(--par-font-serif); color: var(--par-color-text); }
.sp-form__line { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 1rem 1.4rem; }
.sp-form__field { display: flex; flex-direction: column; gap: 0.5rem; min-width: 0; }
.sp-form__label { font-family: var(--par-font-sans); font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--par-color-action-primary); }
.sp-form__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.sp-form__select, .sp-form__input {
  box-sizing: border-box; height: 36px; padding: 0 1rem; border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md);
  background: var(--par-color-callout-bg-light); font-family: var(--par-font-serif); font-size: 15px; color: var(--par-color-text); min-width: 0; max-width: 100%;
}
.sp-form__note { margin: 0; font-family: var(--par-font-sans); font-size: 12px; line-height: 1.4; color: var(--par-color-text-secondary); }
.sp-form__note b { color: var(--par-color-text); }
.sp-form__worked { padding-bottom: 0.9rem; }
/* board 5: the frequency in a left column, its spells beside it; stacked on a phone */
.sp-form__group { display: grid; grid-template-columns: 15rem minmax(0, 1fr); gap: 0.8rem 1.6rem; align-items: start; padding-top: 1.2rem; border-top: 1px solid var(--par-color-border-strong); }
.sp-form__group-head { display: flex; flex-direction: column; align-items: flex-start; gap: 0.6rem; }
.sp-form__group-body { display: flex; flex-direction: column; gap: 0.8rem; min-width: 0; }
@media (max-width: 560px) { .sp-form__group { grid-template-columns: minmax(0, 1fr); } }
.sp-form__when { font-family: var(--par-font-sans); font-size: 13px; font-weight: 600; }
.sp-form__chips { display: flex; flex-wrap: wrap; gap: 0.6rem; }
.sp-form__chips:empty { display: none; }
.sp-form__chip {
  display: inline-flex; align-items: center; gap: 0.5rem; min-height: 30px; padding: 0 0.4rem 0 0.9rem; max-width: 100%;
  border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md); background: var(--par-color-surface); font-size: 14px;
}
.sp-form__chip > span { white-space: nowrap; }
.sp-form__chip small { font-family: var(--par-font-sans); font-size: 11px; color: var(--par-color-text-secondary); }
.sp-form__chip--out small { font-style: italic; }
.sp-form__x { width: 22px; height: 22px; display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: var(--par-radius-md); background: transparent; color: var(--par-color-text-secondary); cursor: pointer; }
.sp-form__x:hover { background: var(--par-color-action-destructive-hover); color: var(--par-color-destructive); }
.sp-form__add { display: flex; flex-direction: column; gap: 0.5rem; }
.sp-form__list {
  padding: 0.3rem 0;
  border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md); background: var(--par-color-surface);
  box-shadow: 0 4px 12px rgba(90, 60, 30, 0.12);
}
.sp-form__opt { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 0.2rem 1.2rem; padding: 0.5rem 1rem; cursor: pointer; font-size: 14px; }
.sp-form__opt small { font-family: var(--par-font-sans); font-size: 11px; color: var(--par-color-text-secondary); }
.sp-form__opt--active { background: var(--par-color-callout-bg); }
.sp-form__opt--here { cursor: default; opacity: 0.6; }
.sp-form__link { padding: 0; border: 0; background: none; font-family: var(--par-font-sans); font-size: 12px; color: var(--par-color-action-primary); text-decoration: underline; cursor: pointer; }
.sp-form .sp-form__add-group { display: inline-flex; align-items: center; width: auto; height: 30px; padding: 0 1.2rem; font-size: 13px; }
</style>
