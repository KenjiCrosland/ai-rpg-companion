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
          aria-controls="sheet-bar-details" data-testid="check-details-toggle" @click="detailsOpen = !detailsOpen">{{ detailsOpen ? 'Hide details' : 'Details' }}</button>
      </div>
      <!-- THE STRIP (edit mode; one row of labelled cells, the owner's read of 3 December): the live verdict, then one
           cell a stat, each a jump to its field or section, then Details and Save. Only a cell outside the band is
           tinted. "Use in encounter" and Export hide while editing: they act on the saved sheet, not the one on screen. -->
      <div v-else class="sheet-bar__strip" data-testid="check-strip">
        <span class="sheet-bar__cell sheet-bar__cell--verdict" :class="`sheet-bar__cell--${overallTone}`" data-testid="strip-verdict"
          :data-level="result.badges?.overall?.level ?? 'unknown'" :data-cr="result.cr ?? ''" :title="[`CR ${result.cr ?? '?'}`, stripVerdict, playsLikeText(result).replace(/^P/, 'p')].filter(Boolean).join(' · ')">
          <span class="sheet-bar__cell-label">CR {{ result.cr ?? '?' }}</span>
          <span class="sheet-bar__cell-reading">{{ verdictShort }}</span>
        </span>
        <span class="sheet-bar__strip-offsets" data-testid="strip-offsets">
          <button v-for="st in result.stats" :key="st.key" type="button" class="sheet-bar__cell sheet-bar__cell--stat"
            :class="`sheet-bar__cell--${toneOf(st, !!result.unflagged)}`" :data-testid="`strip-${st.key}`" :data-verdict="st.verdict"
            :data-spells-not-counted="st.spellsNotCounted ? 'true' : null" :title="st.key === 'dpr' ? damageTip(st) : null"
            @click="$emit('jump', st.key)">
            <span class="sheet-bar__cell-label">{{ STRIP_LABEL[st.key] }}</span>
            <span class="sheet-bar__cell-reading">{{ stripText(st, !!result.unflagged) }}</span>
          </button>
        </span>
        <span class="sheet-bar__strip-end">
          <!-- a toggle says what it will do (the owner, 9 December): on a wide screen it opens and closes the panel beside the
               sheet; on a phone it opens a layer that has its own way back, so there it only ever opens -->
          <button type="button" class="sheet-bar__link sheet-bar__strip-details" :aria-expanded="panelShown ? 'true' : 'false'"
            data-testid="strip-details" @click="$emit('details')">{{ panelShown ? 'Hide details' : 'Details' }}</button>
          <ParButton variant="secondary-filled" size="small" data-testid="bar-save-edit" @click="$emit('save')">Save changes</ParButton>
        </span>
        <span class="sheet-bar__sr" aria-live="polite">{{ stripVerdict }}</span>
      </div>
      <div v-if="!editing" class="sheet-bar__actions">
        <ParButton v-if="toolLinks" variant="primary" size="small" data-testid="bar-use-in-encounter" @click="$emit('use-in-encounter')">Use in encounter</ParButton>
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
        <!-- SHARE (the checker order, part 4), on the maker: the stat block and its check as text
             (plans/HANDOFF-share-as-text-order-2026-12-28.md), and a link that carries the monster itself after a "#" (no
             account, nothing stored) -->
        <div v-if="share" class="sheet-bar__menu-wrap" @keydown.esc="shareOpen = false" @focusout="onShareFocusOut">
          <ParButton variant="secondary-filled" size="small" data-testid="bar-share" aria-haspopup="true"
            :aria-expanded="shareOpen ? 'true' : 'false'" aria-controls="sheet-bar-share-menu" @click="shareOpen = !shareOpen">
            Share
            <template #icon-right><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6" /></svg></template>
          </ParButton>
          <div v-if="shareOpen" id="sheet-bar-share-menu" class="sheet-bar__menu" data-testid="share-menu">
            <button type="button" class="sheet-bar__menu-item" data-testid="share-text" @click="copyText">
              <span>Copy as text<span class="sheet-bar__menu-note"> · the stat block and its check</span></span>
              <span v-if="copied === 'text'" class="sheet-bar__menu-done" role="status">Copied</span>
            </button>
            <button v-if="linksWork" type="button" class="sheet-bar__menu-item" data-testid="share-link" :data-last-link="lastLink || null" @click="copyLink">
              <span>Copy link<span class="sheet-bar__menu-note"> · anyone with it sees this monster</span></span>
              <span v-if="copied === 'link'" class="sheet-bar__menu-done" role="status">Copied</span>
            </button>
          </div>
        </div>
        <ParButton variant="secondary-filled" size="small" data-testid="edit-statblock" @click="$emit('edit')">Edit</ParButton>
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
import { useToast } from '@/composables/useToast';
import { encodeShare, canShareLinks } from '../format-2024/share.mjs';
import { shareText } from '../format-2024/sheet-text.mjs';
import BalanceDetails from './BalanceDetails.vue';
import { toneOf, stripText, overallWord, overallShort, STRIP_LABEL, damageTip, playsLikeText, checkLineText } from './balance-words.mjs';

const props = defineProps({
  /** the sheet as saved: the 2024 shape, or the 2014 legacy shape on the 2014 tab */
  monster: { type: Object, required: true },
  /** false on the maker: no "Use in encounter", a link into another tool (the maker stands apart from the AI tools (the owner, 13 December 2026; plans/HANDOFF-maker-stands-apart-order-2026-12-13.md)) */
  toolLinks: { type: Boolean, default: true },
  columns: { type: String, default: 'two_columns' },
  /** the card is in edit mode: the bar's Edit reads "Save changes" and saves through the card */
  editing: { type: Boolean, default: false },
  /** the card's live check while editing (3 December): the bar must not show the saved sheet's verdict then */
  live: { type: Object, default: null },
  /** while editing on a wide screen: the full check is showing in the panel beside the sheet */
  panelShown: { type: Boolean, default: false },
  /** the maker's Share menu (copy result, copy link); off on the generator */
  share: { type: Boolean, default: false },
});
defineEmits(['use-in-encounter', 'edit', 'save', 'how-to-import', 'apply-fix', 'jump', 'details']);

// ONE RESULT: the card's live check while editing, the saved sheet's otherwise
const result = computed(() => (props.editing && props.live ? props.live : balanceCheck(props.monster)));
const detailsOpen = ref(false);
/** open the balance check's details (the maker shows a pasted sheet with them open) */
defineExpose({ openDetails: () => { detailsOpen.value = true; } });
const menuOpen = ref(false);
const copied = ref(null);

const clean = computed(() => !!result.value.source && (result.value.unflagged || result.value.badges.overall?.level === 'on') && !(result.value.counts.arithmetic > 0));
const checkLine = computed(() => checkLineText(result.value));
// the strip's verdict: "runs a little soft", "unbalanced: hit points far under"; its tone tints only what is off
const stripVerdict = computed(() => {
  const r = result.value;
  if (!r.source) return 'not checked';
  if (r.unflagged) return 'not flagged at CR 0';
  return overallWord(r.badges.overall).toLowerCase();
});
// the verdict cell's word: the level alone, "Unbalanced"; the stat behind it is its tinted cell
const verdictShort = computed(() => {
  const r = result.value;
  if (!r.source) return 'Not checked';
  if (r.unflagged) return 'Not flagged';
  return overallShort(r.badges.overall);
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

// SHARE (the checker order, part 4): the page's own address without its "#…", the text summary, and the link
const toast = useToast();
const shareOpen = ref(false);
const lastLink = ref('');
const linksWork = canShareLinks();
// the page alone: no "#…", and no "?…" either (a visitor's own tracking parameters, such as ?fbclid=…, are not for sharing)
const pageUrl = () => `${location.origin}${location.pathname}`;
const markCopied = (key) => { copied.value = key; clearTimeout(copiedTimer); copiedTimer = setTimeout(() => { copied.value = null; }, 2000); };
// one Discord message holds 2,000 characters: a longer copy is made all the same, and the toast says so
const DISCORD_LIMIT = 2000;
const longNote = (n, what) => `Copied. At ${n.toLocaleString('en-US')} characters ${what} is longer than one Discord message.`;
async function copyText() {
  try {
    const text = shareText(props.monster, result.value, pageUrl());
    await navigator.clipboard.writeText(text);
    markCopied('text');
    toast.success(text.length > DISCORD_LIMIT ? longNote(text.length, 'this') : 'Copied the stat block and its check.');
  } catch { toast.error('Failed to copy content.'); }
}
async function copyLink() {
  try {
    const link = `${pageUrl()}#${await encodeShare(props.monster)}`;
    lastLink.value = link;
    await navigator.clipboard.writeText(link);
    markCopied('link');
    toast.success(link.length > DISCORD_LIMIT ? longNote(link.length, 'this link') : 'Copied the link. Anyone who opens it sees this monster and its check.');
  } catch { toast.error('Failed to copy content.'); }
}
function onShareFocusOut(ev) {
  if (!ev.currentTarget.contains(ev.relatedTarget)) shareOpen.value = false;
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
/* ONE ROW (the owner, 3 December: "too much trapped white space, no differentiation between the various indicators").
   The verdict cell, the five stat cells, then Details and Save, on one line at a fixed height. Each cell is a small
   label over its reading, with a thin divider between cells; only a cell outside the band is tinted. The stat cells'
   lane scrolls sideways if a long reading runs out of room, so nothing is ever hidden. */
.sheet-bar--editing { padding-block: 0.8rem; }
.sheet-bar__strip { display: flex; align-items: stretch; gap: 0; min-width: 0; flex: 1 1 100%; height: 4.8rem; }
.sheet-bar__strip-offsets {
  display: flex; align-items: stretch; flex: 1 1 auto; min-width: 0;
  overflow-x: auto; overflow-y: hidden; scrollbar-width: thin;
}
.sheet-bar__cell {
  display: flex; flex-direction: column; justify-content: center; gap: 0.1rem; flex: none;
  padding: 0 1.2rem; border: 0; border-left: 1px solid var(--par-color-divider); border-radius: 0;
  background: none; font: inherit; text-align: left; white-space: nowrap; color: var(--par-color-text);
}
.sheet-bar__cell--verdict { padding-left: 0; border-left: 0; }
.sheet-bar__cell--stat { cursor: pointer; }
.sheet-bar__cell--stat:hover .sheet-bar__cell-reading, .sheet-bar__cell--stat:focus-visible .sheet-bar__cell-reading { text-decoration: underline; }
.sheet-bar__cell-label {
  font-size: 1.1rem; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; line-height: 1.3;
  color: var(--color-action-hover);
}
.sheet-bar__cell-reading { font-size: 1.4rem; line-height: 1.3; font-variant-numeric: tabular-nums; }
.sheet-bar__cell--verdict .sheet-bar__cell-reading { font-size: 1.5rem; font-weight: 600; }
.sheet-bar__cell--verdict.sheet-bar__cell--off .sheet-bar__cell-reading { color: var(--par-color-verdict-off-text); }
.sheet-bar__cell--verdict.sheet-bar__cell--far .sheet-bar__cell-reading { color: var(--par-color-verdict-far-text); }
/* a stat outside the band: the whole cell tinted, its reading in the verdict ink */
.sheet-bar__cell--stat.sheet-bar__cell--off { background: var(--par-color-verdict-off-bg); }
.sheet-bar__cell--stat.sheet-bar__cell--far { background: var(--par-color-verdict-far-bg); }
.sheet-bar__cell--stat.sheet-bar__cell--off .sheet-bar__cell-reading { color: var(--par-color-verdict-off-text); font-weight: 600; }
.sheet-bar__cell--stat.sheet-bar__cell--far .sheet-bar__cell-reading { color: var(--par-color-verdict-far-text); font-weight: 600; }
.sheet-bar__strip-end { display: flex; align-items: center; gap: 0.8rem; flex: none; padding-left: 1.2rem; border-left: 1px solid var(--par-color-divider); }
.sheet-bar__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
@media (max-width: 700px) {
  /* a narrow screen: two rows held at that height. The verdict cell, Details and Save on the first; the stat cells'
     lane on the second, scrolling sideways */
  .sheet-bar__strip {
    display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: 4.4rem 4.8rem;
    height: 9.4rem; row-gap: 0.2rem;
  }
  .sheet-bar__cell--verdict { overflow: hidden; }
  .sheet-bar__strip-offsets { grid-column: 1 / -1; grid-row: 2; border-top: 1px solid var(--par-color-divider); }
  .sheet-bar__strip-offsets .sheet-bar__cell:first-child { padding-left: 0; border-left: 0; }
  .sheet-bar__strip-end { grid-column: 2; grid-row: 1; border-left: 0; }
}
</style>
