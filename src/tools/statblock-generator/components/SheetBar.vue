<template>
  <!-- THE SHEET BAR (Release 1 of the maker brief, Part C; the owner's mockup "Generator: finished sheet"). Its own
       panel between the tab row and the card: the balance check with its Details, and the three next steps. -->
  <section class="sheet-bar" :class="{ 'sheet-bar--editing': editing }" aria-label="Sheet actions" data-testid="sheet-bar">
    <div class="sheet-bar__row">
      <div v-if="!editing" class="sheet-bar__check" data-testid="check-line">
        <svg v-if="clean" class="sheet-bar__icon sheet-bar__icon--in" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M8 12.5l3 3 5-6" /></svg>
        <svg v-else class="sheet-bar__icon sheet-bar__icon--off" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v6M12 16.5v.5" /></svg>
        <span>{{ checkLine }}</span>
        <button type="button" class="sheet-bar__link" :aria-expanded="detailsOpen ? 'true' : 'false'"
          aria-controls="sheet-bar-details" data-testid="check-details-toggle" @click="detailsOpen = !detailsOpen">Details</button>
      </div>
      <!-- THE STRIP (edit mode, 3 December): the live verdict and the five offsets in one line, pinned while the GM edits.
           Each offset jumps to its field or section. Only what is outside the band is tinted. -->
      <div v-else class="sheet-bar__strip" data-testid="check-strip">
        <span class="sheet-bar__strip-verdict" :class="`sheet-bar__strip-verdict--${overallTone}`" data-testid="strip-verdict"
          :data-level="result.badges?.overall?.level ?? 'unknown'" :title="`CR ${result.cr ?? '?'} · ${stripVerdict}`">CR {{ result.cr ?? '?' }} · {{ stripVerdict }}</span>
        <span class="sheet-bar__strip-offsets" data-testid="strip-offsets">
          <button v-for="st in result.stats" :key="st.key" type="button" class="sheet-bar__strip-item"
            :class="`sheet-bar__strip-item--${toneOf(st, !!result.unflagged)}`" :data-testid="`strip-${st.key}`" :data-verdict="st.verdict"
            @click="$emit('jump', st.key)">{{ stripText(st, !!result.unflagged) }}</button>
        </span>
        <button type="button" class="sheet-bar__link sheet-bar__strip-details" data-testid="strip-details" @click="$emit('details')">Details</button>
        <span class="sheet-bar__sr" aria-live="polite">{{ stripVerdict }}</span>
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
    <div v-if="detailsOpen && !editing" id="sheet-bar-details" class="sheet-bar__details">
      <BalanceDetails :result="result" :monster="monster" id-base="sheet-bar" @apply-fix="$emit('apply-fix', $event)" />
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import { ParButton } from '@/parchment';
import { balanceCheck } from '../format-2024/balance-check.mjs';
import { useStatblockExport, ROLL20_EXTENSION_URL } from './useStatblockExport.mjs';
import BalanceDetails from './BalanceDetails.vue';
import { toneOf, stripText, overallWord } from './balance-words.mjs';

const props = defineProps({
  /** the sheet as saved: the 2024 shape, or the 2014 legacy shape on the 2014 tab */
  monster: { type: Object, required: true },
  columns: { type: String, default: 'two_columns' },
  /** the card is in edit mode: the bar's Edit reads "Save changes" and saves through the card */
  editing: { type: Boolean, default: false },
  /** the card's live check while editing (3 December): the bar must not show the saved sheet's verdict then */
  live: { type: Object, default: null },
});
defineEmits(['use-in-encounter', 'edit', 'save', 'how-to-import', 'apply-fix', 'jump', 'details']);

// ONE RESULT: the card's live check while editing, the saved sheet's otherwise
const result = computed(() => (props.editing && props.live ? props.live : balanceCheck(props.monster)));
const detailsOpen = ref(false);
const menuOpen = ref(false);
const copied = ref(null);

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const clean = computed(() => !!result.value.source && (result.value.unflagged || result.value.badges.overall?.level === 'on') && !(result.value.counts.arithmetic > 0));
const checkLine = computed(() => {
  const r = result.value;
  if (!r.source) return 'The CR could not be read, so balance was not checked.';
  const parts = [];
  if (r.counts.arithmetic > 0) parts.push(plural(r.counts.arithmetic, 'arithmetic error', 'arithmetic errors'));
  if (r.unflagged) parts.push('not flagged at CR 0');
  else parts.push(r.badges.overall ? overallWord(r.badges.overall).toLowerCase() : 'not enough info yet');
  return `Balance at CR ${r.cr}: ${parts.join('; ')}`;
});
// the strip's verdict: "runs a little soft", "unbalanced: hit points far under"; its tone tints only what is off
const stripVerdict = computed(() => {
  const r = result.value;
  if (!r.source) return 'not checked';
  if (r.unflagged) return 'not flagged at CR 0';
  return overallWord(r.badges.overall).toLowerCase();
});
const overallTone = computed(() => {
  const l = result.value.badges?.overall?.level;
  return l === 'unbalanced' ? 'far' : l && l !== 'on' ? 'off' : 'quiet';
});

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
.sheet-bar__details { margin-top: 1.2rem; padding-top: 1.2rem; border-top: 1px solid var(--par-color-divider); }
/* THE STRIP: pinned to the top of the sheet column while editing; fixed height, values change in place */
.sheet-bar--editing { position: sticky; top: 0; z-index: 20; box-shadow: 0 4px 12px rgba(60, 40, 20, 0.08); }
/* its own full-width row above the buttons, held at a fixed height whatever the words say. The verdict and Details
   always show; the five offsets have a lane between them that scrolls sideways when it runs out of room (a far-out
   verdict is long), so nothing is ever hidden behind the buttons. */
.sheet-bar__strip {
  display: flex; align-items: center; gap: 0.4rem; min-width: 0; flex: 1 1 100%; height: 4.4rem;
}
.sheet-bar__strip-verdict { flex: none; font-weight: 600; margin-right: 0.4rem; white-space: nowrap; font-size: 1.4rem; }
.sheet-bar__strip-offsets {
  display: flex; align-items: center; gap: 0.2rem; flex: 1 1 auto; min-width: 0;
  overflow-x: auto; overflow-y: hidden; scrollbar-width: thin;
}
.sheet-bar__strip-details { flex: none; }
.sheet-bar--editing .sheet-bar__actions { margin-left: auto; }
.sheet-bar__strip-verdict--off { color: var(--par-color-verdict-off-text); }
.sheet-bar__strip-verdict--far { color: var(--par-color-verdict-far-text); }
.sheet-bar__strip-item {
  min-height: 3.2rem; padding: 0.2rem 0.6rem; border: 0; border-radius: var(--par-radius-md); cursor: pointer;
  font: inherit; font-size: 1.3rem; white-space: nowrap; background: none; color: var(--par-color-text-secondary);
}
.sheet-bar__strip-item:hover, .sheet-bar__strip-item:focus-visible { text-decoration: underline; }
.sheet-bar__strip-item--off { background: var(--par-color-verdict-off-bg); color: var(--par-color-verdict-off-text); font-weight: 600; }
.sheet-bar__strip-item--far { background: var(--par-color-verdict-far-bg); color: var(--par-color-verdict-far-text); font-weight: 600; }
.sheet-bar__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
@media (max-width: 700px) {
  /* a narrow screen: two lines held at that height. The verdict and Details on the first (a long verdict ends in an
     ellipsis; its full text is the tooltip, the announcement and the layer's Overall), the offsets' lane on the second */
  .sheet-bar__strip {
    display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: 4.4rem 4rem;
    height: 8.6rem; row-gap: 0.2rem;
  }
  .sheet-bar__strip-verdict { overflow: hidden; text-overflow: ellipsis; margin-right: 0; }
  .sheet-bar__strip-offsets { grid-column: 1 / -1; grid-row: 2; height: 4rem; }
  .sheet-bar__strip-details { grid-column: 2; grid-row: 1; }
}
</style>
