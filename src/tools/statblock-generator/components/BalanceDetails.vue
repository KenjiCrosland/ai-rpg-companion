<template>
  <!-- THE FULL BALANCE CHECK (lifted out of SheetBar.vue, 3 December: plans/HANDOFF-edit-mode-feedback-2026-12-03.md,
       Part E). Read mode shows it under the sheet bar from Details; edit mode shows it beside the sheet (the library
       sidebar's place) or, on a phone, in a layer. It words one `balanceCheck` result and never computes its own. -->
  <!-- A COMPACT TABLE (the owner's read of 3 December: "I shouldn't have to scroll to see all the attributes … open to
       other display modes that don't require a sliding bar"). The verdict first, then an arithmetic error if there is
       one, then one row a stat: this sheet, typical, the reading. The usual range is the typical number's tooltip. -->
  <div class="bc" :class="{ 'bc--narrow': compact }" data-testid="check-details">
    <div v-if="showBadges" class="bc__verdicts" data-testid="check-badges">
      <p class="bc__verdict bc__verdict--overall" :class="tileClass('overall')" data-testid="badge-overall" :data-level="result.badges.overall?.level ?? 'unknown'">
        <!-- what CR it plays like (the checker order, part 3): on the label's line, which costs the panel no height -->
        <span class="bc__verdict-label">Overall<span v-if="playsLikeText(result)" class="bc__verdict-plays" data-testid="plays-like-overall">{{ playsLikeText(result) }}</span></span>
        <span class="bc__verdict-word">{{ overallWord(result.badges.overall) }}</span>
      </p>
      <p v-for="b in SIDES" :key="b.key" class="bc__verdict" :class="tileClass(b.key)" :data-testid="`badge-${b.key}`" :data-level="result.badges[b.key]?.level ?? 'unknown'">
        <!-- what each side does not weigh (the homebrew order's parts M and O), on its label: the full check must fit the
             side panel with no scrolling (3 December), so the sentences sit here and in "How we arrived", not at rest -->
        <span class="bc__verdict-label"><ParTooltip :text="leavesOut(b.key)"><button type="button" class="bc__term" :data-testid="`${b.key}-leaves-out`" :data-tip="leavesOut(b.key)">{{ b.label }}</button></ParTooltip><span v-if="playsLikeText(result, b.key)" class="bc__verdict-plays" :data-testid="`plays-like-${b.key}`"><!-- the 340 px panel: "roughly like CR 13" would wrap under its label, so "roughly" is read, not shown --><template v-if="compact && result.edition === '2014'"><span class="bc__sr">roughly </span>{{ playsLikeText(result, b.key).replace(/^roughly /, '') }}</template><template v-else>{{ playsLikeText(result, b.key) }}</template></span></span>
        <span class="bc__verdict-word">{{ sideWord(result.badges[b.key]) }}</span>
      </p>
    </div>
    <p v-if="result.unflagged" class="bc__note" data-testid="check-cr0">
      CR 0 runs from a {{ result.unflagged.hp[0] }} hit point creature to a {{ result.unflagged.hp[1] }} hit point one, so nothing is flagged here.
    </p>

    <div v-for="(a, i) in result.arithmetic ?? []" :key="i" class="bc__fact" data-testid="check-arithmetic">
      <p class="bc__fact-text"><strong v-if="FACT_LABEL[a.rule]">{{ FACT_LABEL[a.rule] }}.</strong> {{ a.message }}</p>
      <div v-if="!editing && fixesFor(a, i).length" class="bc__fixes">
        <ParButton v-for="f in fixesFor(a, i)" :key="f.label" variant="primary" size="small" :data-testid="`bar-fix-${f.id}`"
          @click="$emit('apply-fix', f.sheet)">{{ f.label }}</ParButton>
      </div>
    </div>

    <table class="bc__table">
      <caption class="bc__sr">Balance at CR {{ result.cr ?? 'unknown' }}: this sheet against typical</caption>
      <thead>
        <tr>
          <th scope="col"><span class="bc__sr">Stat</span></th>
          <th scope="col" class="bc__num">This sheet</th>
          <th scope="col" class="bc__num">Typical</th>
          <th scope="col"><span class="bc__sr">Against typical</span></th>
        </tr>
      </thead>
      <tbody>
        <template v-for="st in result.stats" :key="st.key">
          <tr class="bc__row" :data-testid="`check-${st.key}`" :data-value="st.value ?? ''" :data-typical="st.band?.typical ?? ''"
            :data-spells-not-counted="st.spellsNotCounted ? 'true' : null">
            <th scope="row" class="bc__stat">
              <button v-if="editing" type="button" class="bc__jump" :data-testid="`check-jump-${st.key}`" @click="$emit('jump', st.key)"><template v-if="compact"><span aria-hidden="true">{{ STRIP_LABEL[st.key] }}</span><span class="bc__sr">{{ st.label }}</span></template><template v-else>{{ st.label }}</template></button>
              <template v-else-if="compact"><span aria-hidden="true">{{ STRIP_LABEL[st.key] }}</span><span class="bc__sr">{{ st.label }}</span></template>
              <template v-else>{{ st.label }}</template>
            </th>
            <td class="bc__num bc__value">{{ valueText(st) }}</td>
            <td class="bc__num bc__typical">
              <ParTooltip v-if="st.band" :text="rangeTip(st)"><button type="button" class="bc__term">{{ show(st, st.band.typical) }}</button></ParTooltip>
              <template v-else>—</template>
            </td>
            <td class="bc__reading" :class="`bc__reading--${toneOf(st, !!result.unflagged)}`" :data-verdict="st.verdict">
              {{ readingText(st) }}
            </td>
          </tr>
          <tr v-if="isFar(st) && !result.unflagged" class="bc__note-row">
            <td colspan="4" class="bc__reading-note">Beyond any SRD monster at CR 1 or higher</td>
          </tr>
          <tr v-if="st.spellsNotCounted" class="bc__note-row">
            <td colspan="4" class="bc__caveat" data-testid="spells-not-counted">
              <ParTooltip v-if="unpricedSpellsTip(st)" :text="unpricedSpellsTip(st)"><button type="button" class="bc__term">{{ SPELLS_NOT_COUNTED }}</button></ParTooltip>
              <template v-else>{{ SPELLS_NOT_COUNTED }}</template>
            </td>
          </tr>
          <tr v-if="st.key === 'dpr' && damageLeftOutText(st)" class="bc__note-row">
            <td colspan="4" class="bc__caveat" data-testid="damage-left-out" :data-text="damageLeftOutText(st)">
              <ParTooltip v-if="compact" :text="damageLeftOutText(st)"><button type="button" class="bc__term">{{ damageLeftOutShort(st) }}</button></ParTooltip>
              <template v-else>{{ damageLeftOutText(st) }}</template>
            </td>
          </tr>
          <tr v-if="st.key === 'dpr' && damageRounds" class="bc__working-row">
            <td colspan="4" class="bc__working" data-testid="damage-working">{{ damageRounds }}</td>
          </tr>
        </template>
      </tbody>
    </table>

    <div class="bc__foot">
      <p v-if="result.arithmetic === null" class="bc__note">The arithmetic could not be read on this sheet.</p>
      <p v-else-if="!result.arithmetic.length" class="bc__note">No arithmetic errors.</p>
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
      <li>The usual range (the tooltip on each typical number): {{ widthText }} That is how far eight in ten SRD monsters sit from their own CR's typical value, measured across every CR with {{ result.source.richMin }} or more SRD monsters. Attack bonus and save DC count as normal within 2 points. The same ends are used at every CR.</li>
      <li>Damage per round: the best three rounds of a fight, divided by three. Each round is the creature's attacks, a limited ability (a Recharge, a once-a-day breath) or one use of a spell; each use counts once, legendary damage is added to every round, and an area spell or ability counts two targets. Spell damage is each spell's average at its own level, from the SRD; a cantrip grows with the caster's level. A spell the table has no damage for counts as nothing; when that leaves a caster under typical, the damage row says its spells were not counted.</li>
      <li v-if="beyondText">Beyond the books: {{ beyondText }}. No SRD monster at CR 1 or higher is that far from typical, so a sheet past one of these lines reads unbalanced, whatever its other stats. Damage per round is not judged this way yet.</li>
      <li v-if="srd">Outside is not wrong: {{ srd.with_outside }} of {{ srd.scored }} SRD monsters in this edition have a stat outside typical, and {{ srd.with_outside_on_target }} of those read on target overall.</li>
      <li v-if="playsLikeHow(result.source?.srd?.plays_like)" data-testid="check-plays-like-how">{{ playsLikeHow(result.source.srd.plays_like) }}</li>
      <li data-testid="check-defense-leaves-out">What is not weighed: {{ leavesOut('defense') }} {{ OFFENSE_LEAVES_OUT }}</li>
      <li>Advisory only. Your sheet saves either way.</li>
    </ol>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { ParButton, ParTooltip } from '@/parchment';
import { SOURCES, cardTypical } from '../format-2024/expected-values.mjs';
import { hpFixes, parseHpLine, applySheetFix, modOf } from '../format-2024/edit-help.mjs';
import { openEdit, findingFixes, sheetWithFix } from '../format-2024/sheet-edit.mjs';
import { show, isFar, toneOf, stripText, overallWord, sideWord, STRIP_LABEL, SPELLS_NOT_COUNTED, unpricedSpellsTip, damageSum, damageLeftOutText, damageLeftOutShort, defenseLeavesOutText, OFFENSE_LEAVES_OUT, playsLikeText, playsLikeHow } from './balance-words.mjs';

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
// a phone gets the side panel's compact table too (the paste screen and a shared monster show the panel full width),
// so the five rows keep to the screen instead of clipping their readings
const PHONE = '(max-width: 600px)';
const phone = ref(false);
let phoneQuery = null;
const syncPhone = () => { phone.value = !!phoneQuery?.matches; };
onMounted(() => { if (typeof window === 'undefined' || !window.matchMedia) return; phoneQuery = window.matchMedia(PHONE); syncPhone(); phoneQuery.addEventListener?.('change', syncPhone); });
onBeforeUnmount(() => phoneQuery?.removeEventListener?.('change', syncPhone));
const compact = computed(() => props.narrow || phone.value);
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
// how damage per round was worked out, shown whenever damage is read (3 December: once, where the number is)
const damageRounds = computed(() => damageSum(props.result.damageWorking));
// the reading, in the strip's words ("53% over", "far 85% under"): the tint says it is outside the usual range
const readingText = (st) => { const t = stripText(st, !!props.result.unflagged); return t.charAt(0).toUpperCase() + t.slice(1); };
const valueText = (s) => (s.verdict === 'none' || s.value == null ? '—' : show(s, s.value));
const SIDES = [{ key: 'defense', label: 'Defense' }, { key: 'offense', label: 'Offense' }];
const leavesOut = (key) => (key === 'defense' ? defenseLeavesOutText(props.result.defenseLeftOut) : OFFENSE_LEAVES_OUT);
// the typical number's tooltip: the usual range at this CR, then where typical came from
const rangeTip = (st) => `Usually ${show(st, st.band.low)} to ${show(st, st.band.high)} at CR ${props.result.cr}. ${typicalTip.value}`;
const showBadges = computed(() => !!props.result.source && !props.result.unflagged);
// only Overall is tinted when it is off; any side or Overall beyond the books takes the far tone
const tileClass = (key) => {
  const l = props.result.badges[key]?.level ?? '';
  return { 'bc__verdict--off': key === 'overall' && l && l !== 'on' && l !== 'unbalanced', 'bc__verdict--far': /^far-|^unbalanced$/.test(l) };
};

// THE FIXES ON AN ARITHMETIC FACT: hit points and their dice, and a printed average set to its dice. Each patches the
// saved sheet in its own shape; the page saves it like any edit. In edit mode the card offers them beside the row.
const sheetHp = computed(() => (props.monster?.sections
  ? { hp: Number(props.monster.hp), formula: props.monster.hp_formula, con: props.monster.stats?.CON }
  : { ...(parseHpLine(props.monster?.hit_points) ?? {}), con: Number(/CON\s+(\d+)/.exec(props.monster?.attributes ?? '')?.[1]) }));
// the other findings (a saving throw, initiative, PB, XP): the editor's own fixes, applied to the saved sheet as the editor
// would save it (the messy-block order, part 6)
const otherFixes = computed(() => {
  if (!props.monster || !props.result?.arithmetic?.length) return [];
  try { return findingFixes(openEdit(props.monster), props.result.arithmetic); } catch { return []; }
});
function fixesFor(a, i) {
  if (!props.monster) return [];
  if (['saves', 'initiative', 'pb', 'xp'].includes(a.rule)) {
    return (otherFixes.value[i] ?? []).map((x) => ({ id: x.id, label: x.label, sheet: sheetWithFix(props.monster, x.fix) }));
  }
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
.bc { display: flex; flex-direction: column; gap: 1.2rem; font-size: 1.5rem; color: var(--par-color-text); }
.bc__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
/* THE VERDICT FIRST: Overall across the top, Defense and Offense side by side under it */
.bc__verdicts { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; }
.bc__verdict {
  display: flex; flex-direction: column; gap: 0.1rem; margin: 0; padding: 0.8rem 1.2rem;
  border-radius: var(--par-radius-md); background: var(--par-color-verdict-neutral-bg);
}
.bc__verdict--overall { grid-column: 1 / -1; }
.bc__verdict-label {
  display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 0.8rem;
  font-size: 1.1rem; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; color: var(--par-color-text-secondary);
}
/* "plays like CR 12": on the label's line, in ordinary case */
.bc__verdict-plays { letter-spacing: 0; text-transform: none; font-size: 1.3rem; font-weight: 600; }
.bc__verdict-word { font-size: 1.5rem; font-weight: 600; line-height: 1.3; }
.bc__verdict--overall .bc__verdict-word { font-size: 1.8rem; }
.bc__verdict--off { background: var(--par-color-verdict-off-bg); color: var(--par-color-verdict-off-text); }
.bc__verdict--far { background: var(--par-color-verdict-far-bg); color: var(--par-color-verdict-far-text); }
.bc__verdict--off .bc__verdict-label, .bc__verdict--far .bc__verdict-label { color: inherit; }
/* an arithmetic error: above the table, with its fix */
.bc__fact { margin: 0; padding: 1rem 1.2rem; border-radius: var(--par-radius-md); background: var(--par-color-verdict-off-bg); color: var(--par-color-verdict-off-text); font-size: 1.4rem; }
.bc__fact-text { margin: 0; }
.bc__fixes { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 0.8rem; }
/* ONE ROW A STAT: label, this sheet, typical, the reading. Numbers right-aligned in tabular figures. */
.bc__table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
.bc__table thead th {
  padding: 0 0 0.4rem; font-size: 1.1rem; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase;
  color: var(--par-color-text-secondary); border-bottom: 1px solid var(--par-color-divider); text-align: left;
}
.bc__table th, .bc__table td { padding: 0.6rem 0; vertical-align: baseline; }
/* a body cell never wraps (a wrapped name doubles a row's height); the short column headers may */
.bc__table tbody th, .bc__table tbody td { white-space: nowrap; }
.bc__table tbody td[colspan] { white-space: normal; }
/* the reading may wrap: "Far under (87%)" in the narrow panel; only an outside-the-band row grows */
.bc__table tbody td.bc__reading { white-space: normal; }
/* the stat, this sheet and typical shrink to their content; the reading takes the rest */
.bc__table thead th:not(:last-child) { width: 1%; }
.bc__table .bc__num { text-align: right; padding-right: 1.6rem; }
/* the headers wrap only in the narrow panel */
.bc:not(.bc--narrow) .bc__table thead th { white-space: nowrap; }
/* a divider above each stat (its working or note line belongs to the row above) */
.bc__row:not(:first-child) th, .bc__row:not(:first-child) td { border-top: 1px solid var(--par-color-divider); }
.bc__stat { font-weight: 400; text-align: left; color: var(--par-color-text); }
.bc__table th.bc__stat { padding-right: 1.6rem; }
.bc__jump { padding: 0; background: none; border: 0; font: inherit; text-align: left; cursor: pointer; color: inherit; }
.bc__jump:hover, .bc__jump:focus-visible { text-decoration: underline; }
.bc__value { font-weight: 600; }
.bc__typical { color: var(--par-color-text-secondary); }
.bc__term {
  padding: 0; background: none; border: 0; font: inherit; color: inherit; cursor: help;
  text-decoration: underline dotted; text-underline-offset: 0.3rem;
}
.bc__reading { color: var(--par-color-text); }
.bc__reading--off { color: var(--par-color-verdict-off-text); font-weight: 600; }
.bc__reading--far { color: var(--par-color-verdict-far-text); font-weight: 600; }
.bc__reading--neutral { color: var(--par-color-text-secondary); }
/* the caster caveat: a note in the secondary ink, not the far-out tone */
.bc__table td.bc__caveat { padding-top: 0; font-size: 1.25rem; font-style: italic; color: var(--par-color-text-secondary); white-space: normal; }
.bc__table td.bc__reading-note { padding-top: 0; font-size: 1.25rem; font-style: italic; color: var(--par-color-verdict-far-text); }
.bc__table td.bc__working { padding-top: 0; font-size: 1.3rem; font-style: italic; color: var(--par-color-text-secondary); }
/* last: the quiet lines, and how typical was set (on demand) */
.bc__foot { display: flex; flex-direction: column; gap: 0.4rem; }
.bc__note { margin: 0; font-size: 1.35rem; color: var(--par-color-text-secondary); }
.bc__link {
  min-height: 44px; padding: 0 0.6rem; background: none; border: 0; cursor: pointer;
  font: inherit; color: var(--color-action-hover); text-decoration: underline;
}
.bc__link:hover { color: var(--color-action-active); }
.bc__how { margin: 0; padding-left: 2rem; display: flex; flex-direction: column; gap: 0.6rem; font-size: 1.35rem; color: var(--par-color-text-secondary); }
.bc__how a { color: var(--color-action-hover); }
/* the 340 px side panel and a phone: the same table, a little tighter, with the strip's short stat names (HP, AC,
   Attack, Save DC, Damage) so every row stays on one line; the full name is still read to a screen reader */
.bc--narrow { font-size: 1.4rem; }
.bc--narrow .bc__table { font-size: 1.4rem; }
.bc--narrow .bc__table .bc__num { padding-right: 0.8rem; }
@media (max-width: 600px) {
  .bc { font-size: 1.4rem; }
  .bc__table .bc__num { padding-right: 0.8rem; }
}
</style>
