<template>
  <!-- THE STAT BLOCK MAKER (plans/PLAN-statblock-maker-2026-12-11.md): its own page, sharing the generator's library and
       sheet through the workspace, with no AI (the owner, 11 December 2026: "the maker is not an ai tool"). -->
  <StatblockWorkspace ref="workspace" :library="library" :premium="premium" :ai="false" :tool-links="false" new-label="+ New statblock" :notes="notes"
    @new-sheet="start = 'template'">
    <template #landing>
      <div class="maker-landing" data-testid="maker-landing">
        <!-- a monster from a shared link: shown, not saved, until "Save a copy" (the checker order, part 4) -->
        <SharedMonster v-if="shared" :sheet="shared" @save="saveShared" @close="closeShared" />
        <p v-if="sharedUnread" class="maker-shared-unread" role="status" data-testid="shared-unread">This link could not be read.</p>
        <header class="maker-hero parchment">
          <div class="maker-hero__brand">
            <span class="maker-hero__name">Kenji's Stat Block Maker</span>
            <span class="maker-hero__free">Free</span>
          </div>
          <h1 class="page-heading__title">Build or check a D&amp;D 5e monster stat block</h1>
          <p class="page-heading__tagline">Paste a monster to see what CR it really plays like, or build one from a blank sheet, a creature template or a published monster.</p>
          <p class="maker-hero__plain">Instant and free, with no daily limit.</p>
        </header>

        <div class="maker-starts" role="group" aria-label="How to start">
          <button v-for="s in STARTS" :key="s.id" type="button" class="maker-start" :class="{ 'maker-start--on': start === s.id }"
            :aria-pressed="start === s.id" :disabled="!s.ready" :data-testid="`maker-start-${s.id}`" @click="start = s.id">
            <span class="maker-start__title">{{ s.title }}</span>
            <span class="maker-start__line">{{ s.line }}</span>
            <span v-if="!s.ready" class="maker-start__state">Coming next</span>
            <span v-else-if="start === s.id" class="maker-start__state">Selected · choose below</span>
          </button>
        </div>

        <TemplateCatalog v-if="start === 'template'" @open="openTemplate" />
        <PasteStart v-if="start === 'paste'" @open="openPaste" />
        <BlankStart v-if="start === 'blank'" @open="openBlank" />
        <SrdPicker v-if="start === 'srd'" @open="openSrd" />
      </div>
    </template>
    <!-- the page shows SRD monsters word for word (the published-monster order): the credit the backpack carries, both documents -->
    <template #footer>
      <p class="maker-credit" data-testid="maker-srd-credit">Game content uses SRD 5.1 and SRD 5.2.1, licensed under CC-BY-4.0.</p>
    </template>
    <template #above-bar="{ sheet }">
      <PasteOrigin v-if="sheet.origin?.kind === 'paste'" :origin="sheet.origin" />
    </template>
  </StatblockWorkspace>
</template>

<script setup>
/**
 * The maker's first screen and its starts. Picking a creature template builds the sheet with no model call
 * (`sheetFromTemplate`), saves it to the shared library in the folder the GM is in, selects it and opens it in the
 * editor with the balance check beside it. A blank sheet does the same in the rules the GM picks; a paste opens in view
 * mode with the balance check's details open.
 */
import { ref, computed, nextTick, provide, markRaw, onMounted, onBeforeUnmount } from 'vue';
import SharedMonster from './components/SharedMonster.vue';
import { decodeShare } from '@/tools/statblock-generator/format-2024/share.mjs';
import StatblockWorkspace from '@/tools/statblock-generator/components/StatblockWorkspace.vue';
import { useStatblockLibrary } from '@/composables/useStatblockLibrary.js';
import TemplateCatalog from './components/TemplateCatalog.vue';
import SrdPicker from './components/SrdPicker.vue';
import { sheetFromSrd, srdOriginLine } from './templates/srd-pick.mjs';
import PasteStart from './components/PasteStart.vue';
import PasteOrigin from './components/PasteOrigin.vue';
import BlankStart from './components/BlankStart.vue';
import { blankSheet } from './templates/blank-sheet.mjs';
import { sheetFromTemplate, isTemplateSheet, blanksLeft } from './templates/template-sheet.mjs';
import { LINE_COPY, FAMILY_NAMES, TEMPLATE_ORIGINS } from './templates/template-copy.mjs';
import { builtFromOf } from './templates/template-catalog.mjs';
import { LINES } from '@/tools/statblock-generator/reskin/route.mjs';
import TemplateEditorTop from './components/TemplateEditorTop.vue';
import TemplateRowBlanks from './components/TemplateRowBlanks.vue';
import PlaceholderTag from './components/PlaceholderTag.vue';
import SignatureSlot from './components/SignatureSlot.vue';

defineProps({ premium: { type: Boolean, default: false } });

const STARTS = [
  { id: 'blank', title: 'Blank sheet', line: 'Fill in a stat block from scratch.', ready: true },
  { id: 'paste', title: 'Paste a stat block', line: 'Bring one from anywhere and check it.', ready: true },
  { id: 'template', title: 'Pick a creature template', line: 'Choose a role and style at any CR, then make it yours.', ready: true },
  { id: 'srd', title: 'Pick a published monster', line: 'Find one from the SRD and rework a copy.', ready: true },
];
// THE FIRST SCREEN OPENS ON THE PASTE CARD (the checker order, part 1; Kenji's mockup, project/Maker.dc.html): checking a
// monster is what people come for
const start = ref('paste');

const library = useStatblockLibrary();
const workspace = ref(null);

// WHAT THE MAKER ADDS TO THE EDITOR on a creature template's sheet (the order, section 5): the note and the blanks above
// the fields, a picker under each row with a blank, the placeholder tag, the signature slot after Actions, and a line
// under CR. Adding a row from the slot closes it for good once saved.
provide('sheetEditorExtras', {
  applies: isTemplateSheet,
  top: markRaw(TemplateEditorTop),
  row: markRaw(TemplateRowBlanks),
  rowTag: markRaw(PlaceholderTag),
  nameTag: markRaw(PlaceholderTag),
  actionsEnd: markRaw(SignatureSlot),
  crNote: 'To rescale it, pick the template again at another CR.',
  onAdded: (draft) => { if (draft.origin) draft.origin.slot = 'closed'; },
});

// the lines above the sheet bar on a template's sheet: where it came from, and (outside the editor) what is left to fill
const notes = computed(() => {
  const m = library.monster.value;
  // a published monster's copy: where it came from (the published-monster order)
  if (m?.origin?.kind === 'srd') return [{ id: 'srd-origin', text: srdOriginLine(m.origin) }];
  if (!isTemplateSheet(m)) return [];
  const { line, template, scaled_cr: scaled } = m.origin;
  const family = FAMILY_NAMES[LINES.find((l) => l.id === line)?.family] ?? '';
  const name = LINE_COPY[line]?.name ?? '';
  const kind = !name || name === family ? family : `${family}, ${name.toLowerCase()}`;
  const out = [{ id: 'template-origin', text: `From a creature template · ${kind} · ${builtFromOf(TEMPLATE_ORIGINS[template], scaled)}` }];
  const left = blanksLeft(m);
  if (left && !workspace.value?.cardEditing) out.push({ id: 'template-blanks-left', text: `${left} blank${left === 1 ? '' : 's'} left to fill. Edit the sheet to fill them.` });
  return out;
});

/** save a sheet to the shared library in the folder the GM is in, and select it (by identity: names can repeat) */
const folderNow = () => library.activeFolder.value || 'Uncategorized';
function saveAndSelect(sheet) {
  const folder = folderNow();
  library.monsters.value[folder] ??= [];
  library.monsters.value[folder].push(sheet);
  library.sortByCR(folder);
  library.openedFolders[folder] = true;
  library.select(folder, library.monsters.value[folder].indexOf(sheet));
  library.persist();
}

// A PASTED SHEET (the paste order, Part C): saved as the parser read it, in its own edition's shape, nothing converted;
// it keeps what was pasted, and a paste with no name is "Unnamed monster" so other tools can list it. It opens in view
// mode with the balance check's details open.
// "Save to my library" shows it with the check's details open; "Save and edit" / "Save and fill it in" opens the editor
// (plans/HANDOFF-paste-shows-the-statblock-order-2026-12-28.md)
async function openPaste({ sheet, edition, text, mode = 'view' }) {
  if (!String(sheet.name ?? '').trim()) sheet.name = 'Unnamed monster';
  sheet.origin = { kind: 'paste', edition, text };
  saveAndSelect(sheet);
  await nextTick();
  if (mode === 'edit') workspace.value?.startEdit();
  else workspace.value?.openDetails();
}

// A WORKING NAME, FREE IN ITS FOLDER: a template's sheet ("Unnamed Grappler") and a blank one ("Unnamed Monster") take the
// next free number when the name is taken ("Unnamed Grappler 2"), since other tools tell sheets apart by name and folder.
// A pasted or generated sheet keeps the name it came with.
function freeName(sheet) {
  const taken = new Set((library.monsters.value[folderNow()] ?? []).map((m) => m.name));
  const base = sheet.name;
  for (let n = 2; taken.has(sheet.name); n += 1) sheet.name = `${base} ${n}`;
  return sheet;
}

async function openTemplate({ line, cr, edition = '2024' }) {
  saveAndSelect(freeName(sheetFromTemplate(line, cr, { edition })));
  await nextTick();
  workspace.value?.startEdit();
}

// A MONSTER FROM A SHARED LINK (the checker order, part 4): "#m=1.…" is decoded on load and shown, not saved. Saving or
// closing takes the hash off the address, so a reload shows the library. A link that cannot be read says so once.
const shared = ref(null);
const sharedUnread = ref(false);
const dropHash = () => { try { history.replaceState(null, '', `${location.pathname}${location.search}`); } catch { /* the address stays */ } };
// on load, and when a link is pasted into the address bar of a page already open (only the "#…" changes, so the browser
// does not reload)
async function readSharedLink() {
  if (!String(location.hash).startsWith('#m=')) return;
  const sheet = await decodeShare(location.hash);
  sharedUnread.value = !sheet;
  if (!sheet) { shared.value = null; dropHash(); return; }
  // through the workspace's own guard: a link opened while a sheet has unsaved edits asks first, as every way out does
  const show = () => { library.newSheet(folderNow()); shared.value = sheet; };
  if (workspace.value?.leaveEditThen) workspace.value.leaveEditThen(show); else show();
}
onMounted(() => { readSharedLink(); window.addEventListener('hashchange', readSharedLink); });
onBeforeUnmount(() => window.removeEventListener('hashchange', readSharedLink));
async function saveShared() {
  const sheet = freeName(JSON.parse(JSON.stringify(shared.value)));
  sheet.origin = { kind: 'link' };
  shared.value = null; dropHash();
  saveAndSelect(sheet);
  await nextTick();
  workspace.value?.openDetails();
}
function closeShared() { shared.value = null; dropHash(); }

// A PUBLISHED MONSTER, a copy in the rules picked, opened in the editor: the GM came to change it
// (plans/HANDOFF-maker-published-monster-order-2026-12-15.md). Its printed name, the next free number when taken.
async function openSrd({ name, edition }) {
  saveAndSelect(freeName(sheetFromSrd(name, edition)));
  await nextTick();
  workspace.value?.startEdit();
}

// A BLANK SHEET, in the rules picked, opened in the editor (plans/HANDOFF-maker-blank-sheet-order-2026-12-14.md)
async function openBlank({ edition }) {
  saveAndSelect(freeName(blankSheet(edition)));
  await nextTick();
  workspace.value?.startEdit();
}
</script>

<style scoped>
.maker-landing { display: flex; flex-direction: column; gap: 2.4rem; padding-bottom: 4rem; }
.maker-shared-unread { margin: 0; padding: 1rem 1.4rem; border-radius: var(--par-radius-md); background: var(--par-color-verdict-off-bg); color: var(--par-color-verdict-off-text); font-size: 1.5rem; }
.maker-hero { display: flex; flex-direction: column; align-items: center; gap: 1rem; text-align: center; padding: 1rem 1rem 0; }
.maker-hero__brand { display: flex; align-items: center; gap: 0.8rem; font-size: 1.5rem; color: var(--color-action-hover); }
.maker-hero__free {
  font-size: 1.2rem; font-style: italic; color: var(--par-color-text-secondary);
  border: 1px solid var(--par-color-border-strong); border-radius: var(--par-radius-sm); padding: 0.1rem 0.6rem;
}
.page-heading__title { margin: 0; font-size: 3.6rem; line-height: 1.15; font-weight: 600; color: var(--color-action-hover); }
.page-heading__tagline { margin: 0; max-width: 72rem; font-size: 1.7rem; font-style: italic; color: var(--par-color-text-secondary); }
.maker-hero__plain { margin: 0; font-size: 1.5rem; font-weight: 600; }
/* four equal starts, the same weight each (Kenji, 15 December): four across, two by two when narrower, one on a phone */
.maker-starts { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.4rem; }
@media (max-width: 1100px) { .maker-starts { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 560px) { .maker-starts { grid-template-columns: minmax(0, 1fr); } }
.maker-start {
  display: flex; flex-direction: column; gap: 0.6rem; text-align: left; cursor: pointer;
  padding: 1.8rem 2rem; font: inherit; color: var(--par-color-text);
  background: var(--par-color-surface-card); border: 0.5px solid var(--par-color-border-strong); border-radius: var(--par-radius-lg);
  box-shadow: var(--par-color-card-shadow);
}
.maker-start:hover:not(:disabled) { border-color: var(--color-action-hover); }
.maker-start:focus-visible { outline: 2px solid var(--color-action-hover); outline-offset: 2px; }
.maker-start:disabled { cursor: default; }
.maker-start:disabled .maker-start__title { color: var(--par-color-text-muted); }
.maker-start--on { background: var(--par-color-callout-bg); border: 2px solid var(--color-action-hover); padding: 1.7rem 1.9rem; }
.maker-start__title { font-size: 2rem; font-weight: 600; color: var(--color-action-hover); }
.maker-start__line { color: var(--par-color-text-secondary); }
.maker-credit { margin: 2.4rem 0 0; text-align: center; font-size: 1.3rem; color: var(--par-color-text-secondary); }
.maker-start__state { margin-top: auto; font-size: 1.4rem; font-weight: 600; color: var(--color-action-hover); }
.maker-start:disabled .maker-start__state { font-weight: 400; font-style: italic; color: var(--par-color-text-muted); }
@media (max-width: 600px) { .page-heading__title { font-size: 2.8rem; } }
</style>
