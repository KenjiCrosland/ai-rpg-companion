<template>
  <!-- THE FULL BALANCE CHECK (lifted out of SheetBar.vue, 3 December: plans/HANDOFF-edit-mode-feedback-2026-12-03.md,
       Part E). Read mode shows it under the sheet bar from Details; edit mode shows it beside the sheet (the library
       sidebar's place) or, on a phone, in a layer. It words one `balanceCheck` result and never computes its own. -->
  <div class="bc" :class="{ 'bc--narrow': narrow }" data-testid="check-details">
    <div class="bc__group">
      <h3 class="bc__kicker">Arithmetic <span class="bc__kicker-note">— facts</span></h3>
      <p v-if="result.arithmetic === null" class="bc__note">The arithmetic could not be read on this sheet.</p>
      <p v-else-if="!result.arithmetic.length" class="bc__note">No arithmetic errors.</p>
      <div v-for="(a, i) in result.arithmetic ?? []" v-else :key="i" class="bc__fact" data-testid="check-arithmetic">
        <p class="bc__fact-text"><strong v-if="FACT_LABEL[a.rule]">{{ FACT_LABEL[a.rule] }}.</strong> {{ a.message }}</p>
        <div v-if="!editing && fixesFor(a).length" class="bc__fixes">
          <ParButton v-for="f in fixesFor(a)" :key="f.label" variant="primary" size="small" :data-testid="`bar-fix-${f.id}`"
            @click="$emit('apply-fix', f.sheet)">{{ f.label }}</ParButton>
        </div>
      </div>
    </div>
    <div class="bc__group">
      <div class="bc__compare-head">
        <h3 class="bc__kicker">Balance <span class="bc__kicker-note">— where this sheet sits against typical</span></h3>
        <p class="bc__legend" aria-hidden="true"><span class="bc__legend-tick" /> typical <span class="bc__legend-dot" /> this sheet</p>
      </div>
      <p v-if="result.unflagged" class="bc__note" data-testid="check-cr0">
        CR 0 runs from a {{ result.unflagged.hp[0] }} hit point creature to a {{ result.unflagged.hp[1] }} hit point one, so nothing is flagged here.
      </p>
      <p v-if="result.source" class="bc__note" data-testid="check-source">
        {{ sourceParts.pre }}<ParTooltip :text="srdTip"><button type="button" class="bc__term" data-testid="srd-term">SRD</button></ParTooltip>{{ sourceParts.post }}<template v-if="result.source.hpFrom"> Hit points use the 2024 card's formula here: the 2018 one runs about a third below the SRD monsters at this CR.</template>
        <button type="button" class="bc__link" :aria-expanded="howOpen ? 'true' : 'false'" :aria-controls="`${idBase}-how`"
          data-testid="check-source-toggle" @click="howOpen = !howOpen">How we arrived at these numbers</button>
      </p>
      <ol v-if="result.source && howOpen" :id="`${idBase}-how`" class="bc__how" data-testid="check-how">
        <template v-if="result.source.kind === 'srd'">
          <li>What was compared: the {{ result.source.n }} CR {{ result.cr }} monsters in {{ sources.srd }}, beasts left out: {{ result.source.monsters.join(', ') }}.</li>
          <li>How typical was set: the median of those monsters, stat by stat.</li>
        </template>
        <template v-else>
          <li>Why a formula: {{ result.source.n ? `only ${plural(result.source.n, 'SRD monster exists', 'SRD monsters exist')}` : 'no SRD monster exists' }} at CR {{ result.cr }} (beasts left out), too few to show what is typical.</li>
          <li>Which formula: {{ sources.card.by }}'s <a :href="sources.card.url" target="_blank" rel="noopener noreferrer">{{ sources.card.title }}</a>, fitted to the whole Monster Manual.</li>
          <li v-if="result.source.n">The SRD monsters at this CR, as examples only (they are not the source of these numbers): {{ result.source.monsters.join(', ') }}.</li>
        </template>
        <li v-if="result.source.hpFrom">Hit points: the 2024 card's formula ({{ cardHp }} at CR {{ result.cr }}), because the 2018 card's runs about a third below the SRD monsters at CR 21 and up.</li>
        <li>How the bar's ends were set: {{ widthText }} That is how far eight in ten SRD monsters sit from their own CR's typical value, measured across every CR with {{ result.source.richMin }} or more SRD monsters. Attack bonus and save DC count as normal within 2 points. The same ends are used at every CR.</li>
        <li>Damage per round: the best three rounds of a fight, divided by three. Each round is the creature's attacks, a limited ability (a Recharge, a once-a-day breath) or one use of a spell; each use counts once, legendary damage is added to every round, and an area spell or ability counts two targets. Spell damage is each spell's average at its own level, from the SRD; a cantrip grows with the caster's level.</li>
        <li v-if="beyondText">Beyond the books: {{ beyondText }}. No SRD monster at CR 1 or higher is that far from typical, so a sheet past one of these lines reads unbalanced, whatever its other stats. Damage per round is not judged this way yet.</li>
        <li v-if="srd">Outside is not wrong: {{ srd.with_outside }} of {{ srd.scored }} SRD monsters in this edition have a stat outside typical, and {{ srd.with_outside_on_target }} of those read on target overall.</li>
        <li>Advisory only. Your sheet saves either way.</li>
      </ol>
      <ul class="bc__rows">
        <li v-for="st in result.stats" :key="st.key" class="bc__row" :data-testid="`check-${st.key}`">
          <button v-if="editing" type="button" class="bc__stat-label bc__jump" :data-testid="`check-jump-${st.key}`" @click="$emit('jump', st.key)">{{ st.label }}</button>
          <span v-else class="bc__stat-label">{{ st.label }}</span>
          <span class="bc__value">{{ valueText(st) }}</span>
          <span class="bc__typical">
            <template v-if="st.band"><ParTooltip :text="typicalTip"><button type="button" class="bc__term">typical</button></ParTooltip> {{ show(st, st.band.typical) }}</template>
          </span>
          <span class="bc__track" aria-hidden="true">
            <template v-if="st.position != null">
              <span class="bc__tick" />
              <span class="bc__dot" :class="`bc__dot--${toneOf(st, !!result.unflagged)}`" :style="{ left: `${st.position * 100}%` }" />
            </template>
          </span>
          <span class="bc__offset" :class="`bc__offset--${toneOf(st, !!result.unflagged)}`" :data-verdict="st.verdict">{{ offsetText(st, !!result.unflagged) }}<span
            v-if="isFar(st) && !result.unflagged" class="bc__offset-note">beyond any SRD monster at CR 1 or higher</span></span>
          <p v-if="st.key === 'dpr' && damageRounds" class="bc__working" data-testid="damage-working">Best three rounds: {{ damageRounds }}</p>
        </li>
      </ul>
      <ul v-if="showBadges" class="bc__tiles" data-testid="check-badges">
        <li v-for="b in BADGES" :key="b.key" class="bc__tile" :class="tileClass(b.key)" :data-testid="`badge-${b.key}`" :data-level="result.badges[b.key]?.level ?? 'unknown'">
          <span class="bc__tile-label">{{ b.label }}</span>
          <span class="bc__tile-word">{{ b.key === 'overall' ? overallWord(result.badges.overall) : sideWord(result.badges[b.key]) }}</span>
        </li>
      </ul>
      <p v-if="showBadges && anyOut && srd" class="bc__note" data-testid="check-outside-note">
        SRD monsters do this too: {{ srd.with_outside }} of {{ srd.scored }} have a stat outside typical, and {{ srd.with_outside_on_target }} of those read on target overall.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { ParButton, ParTooltip } from '@/parchment';
import { SOURCES, cardTypical } from '../format-2024/expected-values.mjs';
import { hpFixes, parseHpLine, applySheetFix, modOf } from '../format-2024/edit-help.mjs';
import { show, isFar, isOut, toneOf, offsetText, overallWord, sideWord } from './balance-words.mjs';

const props = defineProps({
  /** one `balanceCheck` result: the saved sheet's in read mode, the live edit copy's in edit mode */
  result: { type: Object, required: true },
  /** the sheet as saved, for the one-click fixes (offered in read mode only) */
  monster: { type: Object, default: null },
  editing: { type: Boolean, default: false },
  /** keeps ids unique when the component shows twice (the bar and the side panel) */
  idBase: { type: String, default: 'balance' },
  /** the 400 px side panel: rows and tiles stack */
  narrow: { type: Boolean, default: false },
});
defineEmits(['apply-fix', 'jump']);
const howOpen = ref(false);

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const sources = computed(() => SOURCES[props.result.edition] ?? SOURCES[2024]);
const srd = computed(() => props.result.source?.srd ?? null);
// the source line, split around "SRD" so the term carries its tooltip
const sourceParts = computed(() => {
  const { source: src, cr } = props.result;
  if (!src) return { pre: '', post: '' };
  if (src.kind === 'srd') return { pre: `Compared with ${src.n} `, post: ` monsters at CR ${cr}.` };
  if (src.n) return { pre: `Only ${src.n} `, post: ` ${src.n === 1 ? 'monster exists' : 'monsters exist'} at CR ${cr}, so these values use a formula.` };
  return { pre: 'No ', post: ` monsters exist at CR ${cr}, so these values use a formula.` };
});
const srdTip = computed(() => `The System Reference Document: the monsters Wizards of the Coast released for anyone to use. ${srd.value?.count ?? 'About 330'} in this edition.`);
const typicalTip = computed(() => {
  const { source: src, cr } = props.result;
  if (!src) return '';
  return src.kind === 'srd'
    ? `The median of the ${src.n} SRD monsters at CR ${cr}, beasts left out.`
    : "From Blog of Holding's Monster Manual on a Business Card, a formula fitted to the whole Monster Manual. Used here because too few SRD monsters exist at this CR to show what is typical.";
});
const widthText = computed(() => {
  const w = props.result.source?.widths; if (!w) return '';
  const pts = (x) => (x.low === -x.high ? `within ${x.high}` : `from ${-x.low} under to ${x.high} over`);
  const pct = (x) => `from ${Math.round((1 - x.low) * 100)}% under to ${Math.round((x.high - 1) * 100)}% over typical`;
  return `hit points ${pct(w.hp)}, damage per round ${pct(w.dpr)}, and armor class ${pts(w.ac)}.`;
});
const beyondText = computed(() => {
  const l = props.result.source?.beyond?.lines; if (!l) return '';
  return `hit points under ${Math.round(l.hp.low * 100)}% of typical or over ${l.hp.high} times, armor class more than ${l.ac.under} points off, attack bonus more than ${l.atk.under} off, save DC more than ${l.dc.under} under or ${l.dc.over} over`;
});
const cardHp = computed(() => (props.result.cr ? cardTypical('2024', props.result.cr).hp : null));
// the rounds behind the damage figure, shown when a spell or a limited ability is one of them
const damageRounds = computed(() => {
  const w = props.result.damageWorking;
  if (!w || w.rounds.every((r) => r.kind === 'attacks')) return '';
  return w.rounds.map((r) => (r.kind === 'attacks' ? `attacks ${r.value}` : `${r.label} ${r.value}${r.area ? ' (two targets)' : ''}`)).join(' · ');
});
const valueText = (s) => (s.verdict === 'none' || s.value == null ? '—' : show(s, s.value));
const BADGES = [{ key: 'defense', label: 'Defense' }, { key: 'offense', label: 'Offense' }, { key: 'overall', label: 'Overall' }];
const showBadges = computed(() => !!props.result.source && !props.result.unflagged);
const anyOut = computed(() => props.result.stats.some((st) => isOut(st, !!props.result.unflagged)));
const tileClass = (key) => {
  const l = props.result.badges[key]?.level ?? '';
  return { 'bc__tile--off': key === 'overall' && l && l !== 'on', 'bc__tile--far': /^far-|^unbalanced$/.test(l) };
};

// THE FIXES ON AN ARITHMETIC FACT: hit points and their dice, and a printed average set to its dice. Each patches the
// saved sheet in its own shape; the page saves it like any edit. In edit mode the card offers them beside the row.
const sheetHp = computed(() => (props.monster?.sections
  ? { hp: Number(props.monster.hp), formula: props.monster.hp_formula, con: props.monster.stats?.CON }
  : { ...(parseHpLine(props.monster?.hit_points) ?? {}), con: Number(/CON\s+(\d+)/.exec(props.monster?.attributes ?? '')?.[1]) }));
function fixesFor(a) {
  if (!props.monster) return [];
  if (a.rule === 'hp-formula') {
    const h = sheetHp.value;
    const f = hpFixes({ hp: h.hp, formula: h.formula, conMod: modOf(Number(h.con) || 10) });
    if (!f) return [];
    const out = [];
    if (f.dice && f.dice.formula !== f.keep.formula) out.push({ id: 'hp-dice', label: `Set dice to ${f.dice.formula} (${f.dice.hp} hit points)`, sheet: applySheetFix(props.monster, { kind: 'hp', ...f.dice }) });
    out.push({ id: 'hp-keep', label: `Set hit points to ${f.keep.hp}`, sheet: applySheetFix(props.monster, { kind: 'hp', ...f.keep }) });
    return out.filter((x) => x.sheet);
  }
  if (a.rule === 'damage-dice' && a.loc) {
    const sheet = applySheetFix(props.monster, { kind: 'damage', loc: a.loc });
    return sheet ? [{ id: 'damage', label: `Set to ${a.expected}`, sheet }] : [];
  }
  return [];
}
// The arithmetic rules by what they check (closed: the eight rule ids balanceCheck reports).
const FACT_LABEL = { 'hp-formula': 'Hit points', 'damage-dice': 'Damage', pb: 'Proficiency bonus', xp: 'XP', saves: 'Saving throws', initiative: 'Initiative', 'spell-dc-ability': 'Spell save DC', 'save-dc-unsupported': 'Save DC' };
</script>

<style scoped>
.bc { display: flex; flex-direction: column; gap: 1.6rem; font-size: 1.5rem; color: var(--par-color-text); }
.bc__group { display: flex; flex-direction: column; gap: 0.8rem; }
.bc__kicker { margin: 0; font-size: 1.2rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--par-color-title); }
.bc__kicker-note { font-size: 1.4rem; font-weight: 400; font-style: italic; letter-spacing: 0; text-transform: none; color: var(--par-color-text-secondary); }
.bc__note { margin: 0; font-size: 1.4rem; color: var(--par-color-text-secondary); }
.bc__link {
  min-height: 44px; padding: 0 0.6rem; background: none; border: 0; cursor: pointer;
  font: inherit; color: var(--color-action-hover); text-decoration: underline;
}
.bc__link:hover { color: var(--color-action-active); }
.bc__term {
  padding: 0; background: none; border: 0; font: inherit; color: inherit; cursor: help;
  text-decoration: underline dotted; text-underline-offset: 0.3rem;
}
.bc__fact { margin: 0; padding: 1.2rem 1.6rem; border-radius: var(--par-radius-md); background: var(--par-color-verdict-off-bg); color: var(--par-color-verdict-off-text); }
.bc__fact-text { margin: 0; }
.bc__fixes { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 0.8rem; }
.bc__how { margin: 0; padding-left: 2rem; display: flex; flex-direction: column; gap: 0.6rem; font-size: 1.4rem; color: var(--par-color-text-secondary); }
.bc__how a { color: var(--color-action-hover); }
.bc__compare-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 0.4rem 1.6rem; }
.bc__legend { margin: 0; display: flex; align-items: center; gap: 0.6rem; font-size: 1.3rem; color: var(--par-color-text-secondary); }
.bc__legend-tick { display: inline-block; width: 2px; height: 1.2rem; background: var(--par-color-text-secondary); }
.bc__legend-dot { display: inline-block; width: 1rem; height: 1rem; margin-left: 0.8rem; border-radius: 50%; background: var(--color-action-rest); }
.bc__rows { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
.bc__row {
  display: grid; grid-template-columns: 12rem 5rem 9rem minmax(10rem, 1fr) 13rem; align-items: center;
  gap: 0.4rem 1.6rem; padding: 0.7rem 0;
}
.bc__stat-label { color: var(--par-color-text-secondary); }
.bc__jump { padding: 0; background: none; border: 0; font: inherit; text-align: left; cursor: pointer; color: var(--color-action-hover); text-decoration: underline; }
.bc__value { font-weight: 600; }
.bc__typical { color: var(--par-color-text-secondary); white-space: nowrap; }
.bc__track { position: relative; height: 1.4rem; margin: 0 0.7rem; border-radius: 0.7rem; background: var(--par-color-verdict-neutral-bg); }
.bc__tick { position: absolute; left: 50%; top: -0.4rem; bottom: -0.4rem; width: 2px; transform: translateX(-50%); background: var(--par-color-text-secondary); }
.bc__dot {
  position: absolute; top: 50%; width: 1.4rem; height: 1.4rem; border-radius: 50%; transform: translate(-50%, -50%);
  background: var(--color-action-rest); box-shadow: 0 0 0 2px var(--par-color-surface-card);
}
.bc__dot--off { background: var(--par-color-verdict-off-text); }
.bc__dot--far { background: var(--par-color-verdict-far-text); }
.bc__offset { line-height: 1.3; }
.bc__offset--off { color: var(--par-color-verdict-off-text); font-weight: 600; }
.bc__offset--far { color: var(--par-color-verdict-far-text); font-weight: 600; }
.bc__offset--neutral { color: var(--par-color-text-secondary); }
.bc__offset-note { display: block; font-size: 1.25rem; font-weight: 400; font-style: italic; }
.bc__working { grid-column: 1 / -1; margin: -0.2rem 0 0.2rem; font-size: 1.3rem; font-style: italic; color: var(--par-color-text-secondary); }
.bc__tiles { list-style: none; margin: 0.8rem 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
.bc__tile { display: flex; flex-direction: column; gap: 0.2rem; padding: 1rem 1.4rem; border-radius: var(--par-radius-md); background: var(--par-color-verdict-neutral-bg); }
.bc__tile--off { background: var(--par-color-verdict-off-bg); color: var(--par-color-verdict-off-text); }
.bc__tile--far { background: var(--par-color-verdict-far-bg); color: var(--par-color-verdict-far-text); }
.bc__tile-label { font-size: 1.3rem; opacity: 0.85; }
.bc__tile-word { font-size: 1.7rem; font-weight: 600; }
@media (max-width: 600px) {
  .bc__row { grid-template-columns: 1fr auto; }
  .bc__typical, .bc__track { grid-column: 1 / -1; }
  .bc__offset { grid-column: 1 / -1; font-size: 1.4rem; }
  .bc__tiles { grid-template-columns: 1fr; }
}
/* in the narrow side panel the rows stack the same way */
.bc--narrow .bc__row { grid-template-columns: 1fr auto; }
.bc--narrow .bc__typical, .bc--narrow .bc__track, .bc--narrow .bc__offset { grid-column: 1 / -1; }
.bc--narrow .bc__tiles { grid-template-columns: 1fr; }
</style>
