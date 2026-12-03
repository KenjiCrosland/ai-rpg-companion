<template>
  <!-- THE SHEET BAR (Release 1 of the maker brief, Part C; the owner's mockup "Generator: finished sheet"). Its own
       panel between the tab row and the card: the balance check with its Details, and the three next steps. -->
  <section class="sheet-bar" aria-label="Sheet actions" data-testid="sheet-bar">
    <div class="sheet-bar__row">
      <div class="sheet-bar__check" data-testid="check-line">
        <svg v-if="clean" class="sheet-bar__icon sheet-bar__icon--in" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M8 12.5l3 3 5-6" /></svg>
        <svg v-else class="sheet-bar__icon sheet-bar__icon--off" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v6M12 16.5v.5" /></svg>
        <span>{{ checkLine }}</span>
        <button type="button" class="sheet-bar__link" :aria-expanded="detailsOpen ? 'true' : 'false'"
          aria-controls="sheet-bar-details" data-testid="check-details-toggle" @click="detailsOpen = !detailsOpen">Details</button>
      </div>
      <div class="sheet-bar__actions">
        <ParButton variant="primary" size="small" data-testid="bar-use-in-encounter" @click="$emit('use-in-encounter')">Use in encounter</ParButton>
        <div class="sheet-bar__menu-wrap" @keydown.esc="menuOpen = false" @focusout="onMenuFocusOut">
          <ParButton variant="secondary-filled" size="small" data-testid="bar-export" aria-haspopup="true"
            :aria-expanded="menuOpen ? 'true' : 'false'" aria-controls="sheet-bar-export-menu" @click="menuOpen = !menuOpen">
            Export
            <template #icon-right><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6" /></svg></template>
          </ParButton>
          <div v-if="menuOpen" id="sheet-bar-export-menu" class="sheet-bar__menu" data-testid="export-menu">
            <button v-for="item in copyItems" :key="item.key" type="button" class="sheet-bar__menu-item"
              :data-testid="`export-${item.key}`" @click="copy(item)">
              <span>{{ item.label }}<span v-if="item.note" class="sheet-bar__menu-note"> · {{ item.note }}</span></span>
              <span v-if="copied === item.key" class="sheet-bar__menu-done" role="status">Copied</span>
            </button>
            <a class="sheet-bar__menu-item" :href="ROLL20_EXTENSION_URL" target="_blank" rel="noopener noreferrer">Roll20: get the Chrome extension</a>
            <button type="button" class="sheet-bar__menu-item sheet-bar__menu-item--help" data-testid="export-how-to"
              @click="menuOpen = false; $emit('how-to-import')">How to import</button>
          </div>
        </div>
        <ParButton variant="secondary-filled" size="small" :data-testid="editing ? 'bar-save-edit' : 'edit-statblock'"
          @click="$emit(editing ? 'save' : 'edit')">{{ editing ? 'Save changes' : 'Edit' }}</ParButton>
      </div>
    </div>
    <div v-if="detailsOpen" id="sheet-bar-details" class="sheet-bar__details" data-testid="check-details">
      <div class="sheet-bar__group">
        <h3 class="sheet-bar__kicker">Arithmetic <span class="sheet-bar__kicker-note">— facts</span></h3>
        <p v-if="result.arithmetic === null" class="sheet-bar__note">The arithmetic could not be read on this sheet.</p>
        <p v-else-if="!result.arithmetic.length" class="sheet-bar__note">No arithmetic errors.</p>
        <div v-for="(a, i) in result.arithmetic ?? []" v-else :key="i" class="sheet-bar__fact" data-testid="check-arithmetic">
          <p class="sheet-bar__fact-text"><strong v-if="FACT_LABEL[a.rule]">{{ FACT_LABEL[a.rule] }}.</strong> {{ a.message }}</p>
          <div v-if="!editing && fixesFor(a).length" class="sheet-bar__fixes">
            <ParButton v-for="f in fixesFor(a)" :key="f.label" variant="primary" size="small" :data-testid="`bar-fix-${f.id}`"
              @click="$emit('apply-fix', f.sheet)">{{ f.label }}</ParButton>
          </div>
        </div>
      </div>
      <div class="sheet-bar__group">
        <div class="sheet-bar__compare-head">
          <h3 class="sheet-bar__kicker">Balance <span class="sheet-bar__kicker-note">— where this sheet sits against typical</span></h3>
          <p class="sheet-bar__legend" aria-hidden="true"><span class="sheet-bar__legend-tick" /> typical <span class="sheet-bar__legend-dot" /> this sheet</p>
        </div>
        <p v-if="result.unflagged" class="sheet-bar__note" data-testid="check-cr0">
          CR 0 runs from a {{ result.unflagged.hp[0] }} hit point creature to a {{ result.unflagged.hp[1] }} hit point one, so nothing is flagged here.
        </p>
        <p v-if="result.source" class="sheet-bar__note" data-testid="check-source">
          {{ sourceLine }}<template v-if="result.source.hpFrom"> Hit points use the 2024 card's formula here: the 2018 one runs about a third below the published monsters at this CR.</template>
          <button type="button" class="sheet-bar__link" :aria-expanded="howOpen ? 'true' : 'false'" aria-controls="sheet-bar-how"
            data-testid="check-source-toggle" @click="howOpen = !howOpen">How we arrived at these numbers</button>
        </p>
        <ol v-if="result.source && howOpen" id="sheet-bar-how" class="sheet-bar__how" data-testid="check-how">
          <template v-if="result.source.kind === 'srd'">
            <li>What was compared: the {{ result.source.n }} CR {{ result.cr }} monsters in {{ sources.srd }}, beasts left out: {{ result.source.monsters.join(', ') }}.</li>
            <li>How typical was set: the median of those monsters, stat by stat.</li>
          </template>
          <template v-else>
            <li>Why a formula: {{ result.source.n ? `only ${plural(result.source.n, 'SRD monster exists', 'SRD monsters exist')}` : 'no SRD monster exists' }} at CR {{ result.cr }} (beasts left out), too few to show what is typical.</li>
            <li>Which formula: {{ sources.card.by }}'s <a :href="sources.card.url" target="_blank" rel="noopener noreferrer">{{ sources.card.title }}</a>, fitted to the whole Monster Manual.</li>
            <li v-if="result.source.n">The SRD monsters at this CR, as examples only (they are not the source of these numbers): {{ result.source.monsters.join(', ') }}.</li>
          </template>
          <li v-if="result.source.hpFrom">Hit points: the 2024 card's formula ({{ cardHp }} at CR {{ result.cr }}), because the 2018 card's runs about a third below the published monsters at CR 21 and up.</li>
          <li>How the bar's ends were set: {{ widthText }} That is how far eight in ten published monsters sit from their own CR's typical value, measured across every CR with {{ result.source.richMin }} or more SRD monsters. Attack bonus and save DC count as normal within 2 points. The same ends are used at every CR.</li>
          <li>Damage per round: the best three rounds of a fight, divided by three. Each round is the creature's attacks, a limited ability (a Recharge, a once-a-day breath) or one use of a spell; each use counts once, legendary damage is added to every round, and an area spell or ability counts two targets. Spell damage is each spell's average at its own level, from the SRD; a cantrip grows with the caster's level.</li>
          <li v-if="result.source.kind && beyondText">Beyond the books: {{ beyondText }}. No published monster at CR 1 or higher is that far from typical, so a sheet past one of these lines reads unbalanced, whatever its other stats. Damage per round is not judged this way yet.</li>
          <li v-if="published">Outside is not wrong: {{ published.with_outside }} of {{ published.scored }} published monsters in this edition have a stat outside typical, and {{ published.with_outside_on_target }} of those read on target overall.</li>
          <li>Advisory only. Your sheet saves either way.</li>
        </ol>
        <ul class="sheet-bar__rows">
          <li v-for="st in result.stats" :key="st.key" class="sheet-bar__row-stat" :data-testid="`check-${st.key}`">
            <span class="sheet-bar__stat-label">{{ st.label }}</span>
            <span class="sheet-bar__value">{{ valueText(st) }}</span>
            <span class="sheet-bar__typical">
              <template v-if="st.band"><ParTooltip :text="typicalTip"><button type="button" class="sheet-bar__term">typical</button></ParTooltip> {{ show(st, st.band.typical) }}</template>
            </span>
            <span class="sheet-bar__track" aria-hidden="true">
              <template v-if="st.position != null">
                <span class="sheet-bar__tick" />
                <span class="sheet-bar__dot" :class="{ 'sheet-bar__dot--out': isOut(st), 'sheet-bar__dot--far': isFar(st) }" :style="{ left: `${st.position * 100}%` }" />
              </template>
            </span>
            <span class="sheet-bar__offset" :class="{ 'sheet-bar__offset--out': isOut(st), 'sheet-bar__offset--far': isFar(st), 'sheet-bar__offset--neutral': !st.offset }"
              :data-verdict="st.verdict">{{ offsetText(st) }}<span v-if="isFar(st)" class="sheet-bar__offset-note">beyond any published monster at CR 1 or higher</span></span>
            <p v-if="st.key === 'dpr' && damageRounds" class="sheet-bar__working" data-testid="damage-working">
              Best three rounds: {{ damageRounds }}
            </p>
          </li>
        </ul>
        <ul v-if="showBadges" class="sheet-bar__tiles" data-testid="check-badges">
          <li v-for="b in BADGES" :key="b.key" class="sheet-bar__tile" :class="{ 'sheet-bar__tile--off': b.key === 'overall' && result.badges.overall && result.badges.overall.level !== 'on', 'sheet-bar__tile--far': /^far-|^unbalanced$/.test(result.badges[b.key]?.level ?? '') }"
            :data-testid="`badge-${b.key}`" :data-level="result.badges[b.key]?.level ?? 'unknown'">
            <span class="sheet-bar__tile-label">{{ b.label }}</span>
            <span class="sheet-bar__tile-word">{{ badgeWord(b.key) }}</span>
          </li>
        </ul>
        <p v-if="showBadges && anyOut && published" class="sheet-bar__note" data-testid="check-outside-note">
          Published monsters do this too: {{ published.with_outside }} of {{ published.scored }} have a stat outside typical, and {{ published.with_outside_on_target }} of those read on target overall.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import { ParButton, ParTooltip } from '@/parchment';
import { SOURCES, cardTypical } from '../format-2024/expected-values.mjs';
import { hpFixes, parseHpLine, applySheetFix, modOf } from '../format-2024/edit-help.mjs';
import { balanceCheck } from '../format-2024/balance-check.mjs';
import { useStatblockExport, ROLL20_EXTENSION_URL } from './useStatblockExport.mjs';

const props = defineProps({
  /** the sheet as displayed: the 2024 shape, or the 2014 legacy shape on the 2014 tab */
  monster: { type: Object, required: true },
  columns: { type: String, default: 'two_columns' },
  /** the card is in edit mode: the bar's Edit reads "Save changes" and saves through the card */
  editing: { type: Boolean, default: false },
});
defineEmits(['use-in-encounter', 'edit', 'save', 'how-to-import', 'apply-fix']);

const result = computed(() => balanceCheck(props.monster));
const detailsOpen = ref(false);
const howOpen = ref(false);
const menuOpen = ref(false);
const copied = ref(null);

const sources = computed(() => SOURCES[result.value.edition] ?? SOURCES[2024]);
const sourceLine = computed(() => {
  const { source: src, cr } = result.value;
  if (!src) return '';
  if (src.kind === 'srd') return `Compared with ${src.n} published CR ${cr} monsters.`;
  return src.n ? `Only ${plural(src.n, 'published monster exists', 'published monsters exist')} at CR ${cr}, so these values use a formula.` : `No published monsters exist at CR ${cr}, so these values use a formula.`;
});
const typicalTip = computed(() => {
  const { source: src, cr } = result.value;
  if (!src) return '';
  return src.kind === 'srd'
    ? `The median of the ${src.n} SRD monsters at CR ${cr}, beasts left out.`
    : "From Blog of Holding's Monster Manual on a Business Card, a formula fitted to the whole Monster Manual. Used here because too few SRD monsters exist at this CR to show what is typical.";
});
const widthText = computed(() => {
  const w = result.value.source?.widths; if (!w) return '';
  const pts = (x) => (x.low === -x.high ? `within ${x.high}` : `from ${-x.low} under to ${x.high} over`);
  const pct = (x) => `from ${Math.round((1 - x.low) * 100)}% under to ${Math.round((x.high - 1) * 100)}% over typical`;
  return `hit points ${pct(w.hp)}, damage per round ${pct(w.dpr)}, and armor class ${pts(w.ac)}.`;
});
// THE ROUNDS BEHIND THE DAMAGE FIGURE, shown when a spell or a limited ability is one of them (the owner, 2 December: "is
// there a good way to show a user that spell damage is being used")
const damageRounds = computed(() => {
  const w = result.value.damageWorking;
  if (!w || w.rounds.every((r) => r.kind === 'attacks')) return '';
  return w.rounds.map((r) => (r.kind === 'attacks' ? `attacks ${r.value}` : `${r.label} ${r.value}${r.area ? ' (two targets)' : ''}`)).join(' · ');
});
const beyondText = computed(() => {
  const l = result.value.source?.beyond?.lines; if (!l) return '';
  return `hit points under a third of typical or over ${l.hp.high} times, armor class more than ${l.ac.points} points off, attack bonus or save DC more than ${l.atk.points} off`;
});
const cardHp = computed(() => (result.value.cr ? cardTypical('2024', result.value.cr).hp : null));
const published = computed(() => result.value.source?.published ?? null);

// DEFENSE, OFFENSE, OVERALL (Part B): balanceCheck gives each a level from a closed list; the page only words them
const BADGES = [{ key: 'defense', label: 'Defense' }, { key: 'offense', label: 'Offense' }, { key: 'overall', label: 'Overall' }];
const SIDE_WORDS = { on: 'On target', 'slightly-under': 'Slightly under', 'slightly-over': 'Slightly over', under: 'Under', over: 'Over', 'far-under': 'Far under', 'far-over': 'Far over' };
const OVERALL_WORDS = { on: 'On target', 'slightly-under': 'Runs a little soft', 'slightly-over': 'Runs a little hot', under: 'Runs soft', over: 'Runs hot', unbalanced: 'Unbalanced' };
const STAT_WORDS = { hp: 'hit points', ac: 'armor class', atk: 'attack bonus', dc: 'save DC' };
// zone 3 (2 December): Overall says unbalanced and names the stat furthest out ("Unbalanced: hit points far under")
const overallWord = (b) => (b.level === 'unbalanced' ? `Unbalanced: ${STAT_WORDS[b.stat]} far ${b.direction}` : OVERALL_WORDS[b.level]);
const badgeWord = (key) => { const b = result.value.badges?.[key]; return b ? (key === 'overall' ? overallWord(b) : SIDE_WORDS[b.level]) : 'Not enough info yet'; };
const showBadges = computed(() => !!result.value.source && !result.value.unflagged);
const anyOut = computed(() => result.value.stats.some((st) => isOut(st)));

// THE FIXES ON AN ARITHMETIC FACT (Part E2): hit points and their dice, and a printed average set to its dice. Each
// patches the saved sheet in its own shape; the page saves it like any edit.
const sheetHp = computed(() => (props.monster?.sections
  ? { hp: Number(props.monster.hp), formula: props.monster.hp_formula, con: props.monster.stats?.CON }
  : { ...(parseHpLine(props.monster?.hit_points) ?? {}), con: Number(/CON\s+(\d+)/.exec(props.monster?.attributes ?? '')?.[1]) }));
function fixesFor(a) {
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
const clean = computed(() => !!result.value.source && (result.value.unflagged || result.value.badges.overall?.level === 'on') && !(result.value.counts.arithmetic > 0));
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const checkLine = computed(() => {
  const r = result.value;
  if (!r.source) return 'The CR could not be read, so balance was not checked.';
  const parts = [];
  if (r.counts.arithmetic > 0) parts.push(plural(r.counts.arithmetic, 'arithmetic error', 'arithmetic errors'));
  if (r.unflagged) parts.push('not flagged at CR 0');
  else parts.push(r.badges.overall ? overallWord(r.badges.overall).toLowerCase() : 'not enough info yet');
  return `Balance at CR ${r.cr}: ${parts.join('; ')}`;
});

const show = (s, v) => (s.key === 'atk' ? `+${v}` : String(Math.round(v))); // a median of three-round averages is not a whole number
const valueText = (s) => (s.verdict === 'none' || s.value == null ? '—' : show(s, s.value));
const isFar = (s) => s.verdict === 'far-below' || s.verdict === 'far-above';
const isOut = (s) => !result.value.unflagged && (s.verdict === 'above' || s.verdict === 'below' || isFar(s));
// the brief's words: "4% under", "1 over", "on typical"; outside the band, "well under (38%)"
const offsetText = (s) => {
  if (s.verdict === 'none') return 'None on this sheet';
  if (!s.offset) return 'Not enough info yet';
  const { amount, unit, direction } = s.offset;
  if (direction === 'at') return 'On typical';
  const gap = `${amount}${unit === 'percent' ? '%' : ''}`;
  return isFar(s) ? `Far ${direction} (${gap})` : isOut(s) ? `Well ${direction} (${gap})` : `${gap} ${direction}`;
};
// The arithmetic rules by what they check (closed: the eight rule ids balanceCheck reports).
const FACT_LABEL = { 'hp-formula': 'Hit points', 'damage-dice': 'Damage', pb: 'Proficiency bonus', xp: 'XP', saves: 'Saving throws', initiative: 'Initiative', 'spell-dc-ability': 'Spell save DC', 'save-dc-unsupported': 'Save DC' };

const { copyAsMarkdown, copyAsVTT, copyAsImprovedInitiative } = useStatblockExport(() => props.monster, () => props.columns);
const copyItems = [
  { key: 'markdown', label: 'Copy as Markdown', note: 'Homebrewery', run: copyAsMarkdown },
  { key: 'foundry', label: 'Copy for Foundry VTT', run: copyAsVTT },
  { key: 'improved-initiative', label: 'Copy for Improved Initiative', run: copyAsImprovedInitiative },
];
let copiedTimer = null;
async function copy(item) {
  if (await item.run()) {
    copied.value = item.key;
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => { copied.value = null; }, 2000);
  }
}
function onMenuFocusOut(ev) {
  if (!ev.currentTarget.contains(ev.relatedTarget)) menuOpen.value = false;
}
</script>

<style scoped>
.sheet-bar {
  max-width: 850px;
  margin: 0 auto 1.2rem;
  padding: 1.2rem 1.6rem;
  background: var(--par-color-surface-card);
  border: 0.5px solid var(--par-color-border-strong);
  border-radius: var(--par-radius-lg);
  font-family: var(--par-font-serif, 'Source Serif 4', Georgia, serif);
  font-size: 1.5rem;
  color: var(--par-color-text);
  box-sizing: border-box;
}
.sheet-bar__row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 1rem 1.6rem; }
.sheet-bar__check { display: flex; flex-wrap: wrap; align-items: center; gap: 0.6rem 0.8rem; min-width: 0; }
.sheet-bar__icon { flex: none; }
.sheet-bar__icon--in { color: var(--par-color-verdict-in-text); }
.sheet-bar__icon--off { color: var(--par-color-verdict-off-text); }
.sheet-bar__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.8rem; }
.sheet-bar__link {
  min-height: 44px; padding: 0 0.6rem; background: none; border: 0; cursor: pointer;
  font: inherit; color: var(--color-action-hover); text-decoration: underline;
}
.sheet-bar__link:hover { color: var(--color-action-active); }
.sheet-bar__menu-wrap { position: relative; }
.sheet-bar__menu {
  position: absolute; right: 0; top: calc(100% + 0.6rem); z-index: 5; width: 32rem; max-width: 80vw;
  display: flex; flex-direction: column; padding: 0.6rem;
  background: var(--par-color-tooltip-bg); border: 0.5px solid var(--par-color-border-strong);
  border-radius: var(--par-radius-md); box-shadow: 0 6px 18px rgba(122, 50, 30, 0.14);
}
.sheet-bar__menu-item {
  display: flex; align-items: center; gap: 0.4rem; min-height: 44px; padding: 0 1.2rem;
  background: none; border: 0; text-align: left; cursor: pointer; text-decoration: none;
  font: inherit; color: var(--par-color-text); border-radius: var(--par-radius-sm);
}
.sheet-bar__menu-item:hover, .sheet-bar__menu-item:focus-visible { background: var(--par-color-callout-bg); }
a.sheet-bar__menu-item { color: var(--color-action-hover); }
.sheet-bar__menu-item--help { border-top: 1px solid var(--par-color-divider); border-radius: 0; color: var(--par-color-text-secondary); }
.sheet-bar__menu-note { color: var(--par-color-text-secondary); }
.sheet-bar__menu-done { margin-left: auto; font-size: 1.3rem; color: var(--par-color-verdict-in-text); font-weight: 600; }
.sheet-bar__details { margin-top: 1.2rem; padding-top: 1.2rem; border-top: 1px solid var(--par-color-divider); display: flex; flex-direction: column; gap: 1.6rem; }
.sheet-bar__group { display: flex; flex-direction: column; gap: 0.8rem; }
.sheet-bar__kicker {
  margin: 0; font-size: 1.2rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase;
  color: var(--par-color-title);
}
.sheet-bar__kicker-note { font-size: 1.4rem; font-weight: 400; font-style: italic; letter-spacing: 0; text-transform: none; color: var(--par-color-text-secondary); }
.sheet-bar__fixes { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 0.8rem; }
.sheet-bar__fact-text { margin: 0; }
.sheet-bar__tiles { list-style: none; margin: 0.8rem 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
.sheet-bar__tile { display: flex; flex-direction: column; gap: 0.2rem; padding: 1rem 1.4rem; border-radius: var(--par-radius-md); background: var(--par-color-verdict-neutral-bg); }
.sheet-bar__tile--off { background: var(--par-color-verdict-off-bg); color: var(--par-color-verdict-off-text); }
.sheet-bar__tile--far { background: var(--par-color-verdict-far-bg); color: var(--par-color-verdict-far-text); }
.sheet-bar__tile-label { font-size: 1.3rem; color: inherit; opacity: 0.85; }
.sheet-bar__tile-word { font-size: 1.7rem; font-weight: 600; }
@media (max-width: 600px) { .sheet-bar__tiles { grid-template-columns: 1fr; } }
.sheet-bar__fact {
  margin: 0; padding: 1.2rem 1.6rem; border-radius: var(--par-radius-md);
  background: var(--par-color-verdict-off-bg); color: var(--par-color-verdict-off-text);
}
.sheet-bar__compare-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 0.4rem 1.6rem; }
.sheet-bar__legend { margin: 0; display: flex; align-items: center; gap: 0.6rem; font-size: 1.3rem; color: var(--par-color-text-secondary); }
.sheet-bar__legend-tick { display: inline-block; width: 2px; height: 1.2rem; background: var(--par-color-text-secondary); }
.sheet-bar__legend-dot { display: inline-block; width: 1rem; height: 1rem; margin-left: 0.8rem; border-radius: 50%; background: var(--color-action-rest); }
.sheet-bar__rows { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
.sheet-bar__row-stat {
  display: grid; grid-template-columns: 12rem 5rem 9rem minmax(10rem, 1fr) 13rem; align-items: center;
  gap: 0.4rem 1.6rem; padding: 0.7rem 0;
}
.sheet-bar__stat-label { color: var(--par-color-text-secondary); }
.sheet-bar__working { grid-column: 1 / -1; margin: -0.2rem 0 0.2rem; font-size: 1.3rem; font-style: italic; color: var(--par-color-text-secondary); }
.sheet-bar__value { font-weight: 600; }
/* the bar: typical always at the centre; the dot's left is balanceCheck's position (each half scaled on its own) */
.sheet-bar__track { position: relative; height: 1.4rem; margin: 0 0.7rem; border-radius: 0.7rem; background: var(--par-color-verdict-neutral-bg); }
.sheet-bar__tick { position: absolute; left: 50%; top: -0.4rem; bottom: -0.4rem; width: 2px; transform: translateX(-50%); background: var(--par-color-text-secondary); }
.sheet-bar__dot {
  position: absolute; top: 50%; width: 1.4rem; height: 1.4rem; border-radius: 50%; transform: translate(-50%, -50%);
  background: var(--color-action-rest); box-shadow: 0 0 0 2px var(--par-color-surface-card);
}
.sheet-bar__dot--out { background: var(--par-color-verdict-off-text); }
.sheet-bar__dot--far { background: var(--par-color-verdict-far-text); }
.sheet-bar__offset { line-height: 1.3; }
.sheet-bar__offset--out { color: var(--par-color-verdict-off-text); font-weight: 600; }
.sheet-bar__offset--far { color: var(--par-color-verdict-far-text); }
.sheet-bar__offset-note { display: block; font-size: 1.25rem; font-weight: 400; font-style: italic; }
.sheet-bar__offset--neutral { color: var(--par-color-text-secondary); }
.sheet-bar__typical { color: var(--par-color-text-secondary); white-space: nowrap; }
.sheet-bar__term {
  padding: 0; background: none; border: 0; font: inherit; color: inherit; cursor: help;
  text-decoration: underline dotted; text-underline-offset: 0.3rem;
}
.sheet-bar__how { margin: 0; padding-left: 2rem; display: flex; flex-direction: column; gap: 0.6rem; font-size: 1.4rem; color: var(--par-color-text-secondary); }
.sheet-bar__how a { color: var(--color-action-hover); }
@media (max-width: 600px) {
  .sheet-bar__row-stat { grid-template-columns: 1fr auto; }
  .sheet-bar__track { grid-column: 1 / -1; }
  .sheet-bar__typical { grid-column: 1 / -1; }
  .sheet-bar__offset { grid-column: 1 / -1; font-size: 1.4rem; }
}
.sheet-bar__note { margin: 0; font-size: 1.4rem; color: var(--par-color-text-secondary); }

</style>
