<template>
  <GeneratorLayout :premium="premium" :show-footer="false" :tool-nav="toolLinks">
    <template #sidebar>
      <!-- WHILE EDITING, THE FULL CHECK TAKES THE LIBRARY'S PLACE (the owner's decision 2, 3 December): the sidebar is
           already 400 px wide and pinned, so the check sits beside the sheet on every laptop, never above it. -->
      <div v-if="checkInSidebar" class="sidebar-content parchment sidebar-check" data-testid="sidebar-check">
        <div class="sidebar-check__head">
          <h2 class="sidebar-check__title">Balance check</h2>
          <button type="button" class="sidebar-check__close" data-testid="sidebar-check-close" @click="setPanelOpen(false)">Back to library</button>
        </div>
        <div class="sidebar-scroll sidebar-check__body">
          <BalanceDetails :result="liveCheck" editing narrow id-base="side-panel" @jump="jumpTo" />
        </div>
      </div>
      <div v-else class="sidebar-content parchment">
        <div class="sidebar-scroll">
          <ParAccordionGroup>
            <ParAccordion
              v-for="(folder, folderName) in filteredMonsters"
              :key="folderName"
              :id="`sb-folder-${folderName}`"
              :label="folderName"
              :count="folder.length"
              :level="3"
              :content-spacing="false"
              :opened="!!openedFolders[folderName]"
              @accordion-toggle="openedFolders[folderName] = !openedFolders[folderName]"
            >
              <ul class="statblock-list">
                <li
                  v-for="(monsterItem, index) in folder"
                  :key="index"
                  class="statblock-row"
                  :class="{ 'statblock-row--active': activeMonsterIndex === index && activeFolder === folderName }"
                >
                  <button class="statblock-row__button" @click="selectSheet(folderName, index)">
                    <span class="statblock-row__name" :class="{ 'statblock-row__name--unnamed': !monsterItem.name }">{{ monsterItem.name || 'Unnamed monster' }}</span>
                    <span class="statblock-row__cr">
                      <span class="statblock-row__cr-label">CR</span> {{ getFirstNumber(monsterItem.challenge_rating) }}
                    </span>
                  </button>
                </li>
                <li class="statblock-row statblock-row--new">
                  <button
                    class="statblock-row__button statblock-row__new"
                    :class="{ 'statblock-row__new--active': activeMonsterIndex === null && activeFolder === folderName }"
                    @click="leaveEditThen(() => newSheet(folderName))"
                  >
                    {{ newLabel }}
                  </button>
                </li>
              </ul>
            </ParAccordion>
          </ParAccordionGroup>
        </div>

        <SidebarFooter
          :new-label="newLabel"
          data-description="Save your library to a file or restore from a backup. Your data stays on your device."
          backup-label="Backup / Restore library"
          delete-all-label="Delete all statblocks"
          confirm-title="Delete all statblocks?"
          confirm-body="This will permanently delete every saved statblock in your library. This action cannot be undone."
          confirm-suggestion="Consider backing up your library first if you might want to restore these later."
          confirm-cta="Delete all statblocks"
          @new="leaveEditThen(() => newSheet(activeFolder))"
          @open-data-manager="leaveEditThen(openDataManager)"
          @delete-all="leaveEditThen(deleteAllMonsters)"
        />
      </div>
    </template>

    <div class="generator-container" ref="sheetColumn">
      <!-- a phone: the full check opens in a layer over the sheet, below the strip, closed with one action -->
      <div v-if="layerOpen && cardEditing && liveCheck" class="check-layer" role="dialog" aria-modal="true" aria-label="Balance check" data-testid="check-layer"
        @keydown.esc="closeLayer">
        <div class="check-layer__head">
          <h2 class="sidebar-check__title">Balance check</h2>
          <button ref="layerClose" type="button" class="sidebar-check__close" data-testid="check-layer-close" @click="closeLayer">Close</button>
        </div>
        <BalanceDetails :result="liveCheck" editing narrow id-base="layer" @jump="jumpTo" />
      </div>
      <!-- the page's own first screen (the generator's form, the maker's starts) -->
      <slot v-if="!monster && !loadingPart1 && !loadingPart2" name="landing" />

      <div class="statblock-area" v-if="!hideSheet && (monster || loadingPart1 || loadingPart2)">
        <!-- One header row on the card's top edge: edition tabs left (two
             printings of the same document — burgundy content-surface
             register), compact column pill right (lapis chrome register),
             sharing a single divider baseline. Picking a not-yet-converted
             printing shows the blurred preview. -->
        <div class="statblock-tabbar">
          <ParTabToggle
            v-if="monster && !loadingPart1 && !loadingPart2 && (ai || monster.other_edition)"
            v-model="cardEdition"
            :options="EDITION_TAB_OPTIONS"
            data-testid="edition-switch"
          />
          <span v-else></span>
          <!-- hidden while editing: the sheet editor is one column whatever the card's layout (the sheet editor order, 3.2) -->
          <ParToggleGroup
            v-if="shouldDisplayInterface && canSwitchColumns && !cardEditing"
            v-model="userColumnsPreference"
            size="small"
            aria-label="Statblock column layout"
            class="column-toggle-compact"
          >
            <ParToggleButton toggleValue="one_column">1 Column</ParToggleButton>
            <ParToggleButton toggleValue="two_columns">2 Columns</ParToggleButton>
          </ParToggleGroup>
        </div>

        <!-- Preview state: the other edition doesn't exist yet. The card below
             is the DETERMINISTIC shape mapping of the real monster (numbers and
             structure are exact; only the prose is still source-edition
             phrased) — blurred, with the one-time Convert action on top. -->
        <div v-if="ai && previewEdition && monster" class="edition-preview" data-testid="edition-preview">
          <div class="edition-preview__card">
            <Statblock v-if="previewEdition === '2014'" :monster="previewMonster" :readonly="true"
              :width="850" :columns="userColumnsPreference" />
            <Statblock2024 v-else :monster="previewMonster" :loading="!previewMonster" :readonly="true"
              :width="850" :columns="userColumnsPreference" />
          </div>
          <div class="edition-preview__overlay">
            <ParButton data-testid="convert-edition" :disabled="converting || !!monster?.language" @click="convertMonsterEdition">
              {{ converting ? 'Converting…' : `Convert to ${previewEdition} rules` }}
            </ParButton>
            <p class="edition-preview__note">One-time AI conversion (counts as one generation) — the numbers stay identical; the wording is rewritten in {{ previewEdition }} style. After that the tabs flip instantly.</p>
          </div>
        </div>
        <template v-else-if="displayFormat === '2014' && (loadingPart1 || loadingPart2 || monster)">
          <div v-for="note in notes" :key="note.id" class="sb24-stage-note" :data-testid="note.id">{{ note.text }}</div>
          <slot v-if="monster && !loadingPart1" name="above-bar" :sheet="monster" />
          <SheetBar ref="barRef" :tool-links="toolLinks" :share="!ai" v-if="!loadingPart1 && !loadingPart2 && monster" :monster="monster" :columns="userColumnsPreference" :editing="cardEditing"
            @use-in-encounter="leaveEditThen(useInEncounter)" @edit="cardRef?.startEdit()" @save="cardRef?.saveEdit()" @apply-fix="updateMonster" @how-to-import="openImportHelp"
            :live="liveCheck" :panel-shown="checkInSidebar" @jump="jumpTo" @details="onStripDetails" />
          <p v-if="!loadingPart1 && !loadingPart2 && monster && notStatted.length" class="sb24-stage-note sb24-not-statted" data-testid="not-statted">Missing from this sheet: <template v-for="(r, i) in notStatted" :key="r">{{ i ? ', ' : '' }}“{{ r }}”</template>.</p>
          <Statblock ref="cardRef" :edit-key="sheetKey" :loadingPart1="loadingPart1" @live-check="liveCheck = $event" @cr-change="onCrChanged"
            :width="850" :loadingPart2="loadingPart2" :monster="monster" :columns="userColumnsPreference" :premium="premium"
            :linked-npcs-count="linkedNPCs.length" :ai="ai" :tool-links="toolLinks" @update-monster="updateMonster"
            @move-to-folder="leaveEditThen(toggleFolderMover)" @use-in-encounter="leaveEditThen(useInEncounter)" @create-npc="leaveEditThen(createNPC)"
            @delete="leaveEditThen(deleteStatblock)" @can-switch-columns="canSwitchColumns = $event"
            @toggle-export="showExports = !showExports" @toggle-regenerate="emit('toggle-regenerate')" />
        </template>
        <template v-else-if="displayFormat === '2024' && (loadingPart1 || monster)">
          <div v-for="note in notes" :key="note.id" class="sb24-stage-note" :data-testid="note.id">{{ note.text }}</div>
          <slot v-if="monster && !loadingPart1" name="above-bar" :sheet="monster" />
          <SheetBar ref="barRef" :tool-links="toolLinks" :share="!ai" v-if="!loadingPart1 && monster" :monster="monster" :columns="userColumnsPreference" :editing="cardEditing"
            @use-in-encounter="leaveEditThen(useInEncounter)" @edit="cardRef?.startEdit()" @save="cardRef?.saveEdit()" @apply-fix="updateMonster" @how-to-import="openImportHelp"
            :live="liveCheck" :panel-shown="checkInSidebar" @jump="jumpTo" @details="onStripDetails" />
          <p v-if="!loadingPart1 && monster && notStatted.length" class="sb24-stage-note sb24-not-statted" data-testid="not-statted">Missing from this sheet: <template v-for="(r, i) in notStatted" :key="r">{{ i ? ', ' : '' }}“{{ r }}”</template>.</p>
          <!-- Staged loading (owner ask, 2026-07-30): the assembled draft
               renders read-only while the audit/fix ladder polishes it;
               before that, the skeleton carries the real engine numbers. -->
          <div v-if="loadingPart1 && draft" class="sb24-draft-revising">
            <Statblock2024 :monster="draft" :readonly="true" :columns="userColumnsPreference" :width="850" />
          </div>
          <Statblock2024 v-else ref="cardRef" :edit-key="sheetKey" @live-check="liveCheck = $event" @cr-change="onCrChanged"
            :monster="monster" :columns="userColumnsPreference" :width="850" :loading="loadingPart1"
            :chassis-preview="chassisPreview" :ai="ai" :tool-links="toolLinks"
            :premium="premium" @update-monster="updateMonster"
            @move-to-folder="leaveEditThen(toggleFolderMover)" @use-in-encounter="leaveEditThen(useInEncounter)" @create-npc="leaveEditThen(createNPC)"
            @delete="leaveEditThen(deleteStatblock)" @can-switch-columns="canSwitchColumns = $event"
            @toggle-export="showExports = !showExports" @toggle-regenerate="emit('toggle-regenerate')" />
        </template>
      </div>

      <!-- the page's own controls under the sheet (the generator's Regenerate panel) -->
      <slot name="after-sheet" />

      <!-- Linked NPCs (appears when references exist) -->
      <div v-if="linkedNPCs.length > 0 && monster && !loadingPart2" class="linked-npcs">
        Linked NPCs:
        <span v-for="(npc, index) in linkedNPCs" :key="npc.npc_id">
          <a href="#" @click.prevent="leaveEditThen(() => navigateToLinkedNPC(npc.folder, npc.name))" class="linked-npc-link">{{ npc.name
          }}</a><span v-if="index < linkedNPCs.length - 1">, </span>
        </span>
      </div>

      <!-- Inline folder mover (appears when toggled) -->
      <div class="folder-mover parchment" v-if="showFolderMover && monster && !loadingPart2">
        <div class="folder-mover-inner">
          <ParField label="Destination folder" class="folder-mover__field">
            <ParSelect v-model="folderMoveTarget" :options="folderMoveOptions" placeholder="Select a folder" />
          </ParField>
          <ParField v-if="folderMoveTarget === '__new__'" label="New folder name" class="folder-mover__field">
            <ParInput v-model="newFolder" placeholder="e.g., Undead" />
          </ParField>
          <ParButton class="folder-mover__move" variant="primary" @click="handleFolderMove" :disabled="!canMove">
            Move
          </ParButton>
        </div>
      </div>

      <!-- Export options (appears when toggled) -->
      <StatblockExports v-if="showExports && monster && !loadingPart2" :monster="monster"
        :loading="loadingPart1 || loadingPart2" :columns="userColumnsPreference" />

      <slot name="footer" />
    </div>

    <DataManagerModal :opened="showDataManagerModal" @update:opened="showDataManagerModal = $event" :premium="premium"
      currentApp="monsters" />

    <!-- leaving a sheet with unsaved edits (3 December): Keep editing is the safe answer (Escape, a click outside) -->
    <ParConfirm
      :opened="!!leaving"
      title="Save your changes?"
      confirm-label="Save and continue"
      alt-label="Discard changes"
      cancel-label="Keep editing"
      @confirm="onLeaveAnswer('save')"
      @alt="onLeaveAnswer('discard')"
      @cancel="onLeaveAnswer('keep')"
    >
      You have unsaved changes to <strong>{{ monster?.name }}</strong>.
    </ParConfirm>

    <ParConfirm
      :opened="pendingStatblockDelete !== null"
      title="Delete this statblock?"
      confirm-label="Delete statblock"
      cancel-label="Cancel"
      :destructive="true"
      @confirm="performStatblockDelete"
      @cancel="pendingStatblockDelete = null"
    >
      Deleting <strong>{{ pendingStatblockDelete?.name }}</strong> can't be undone.
    </ParConfirm>
  </GeneratorLayout>
</template>

<script setup>
/**
 * THE STATBLOCK WORKSPACE, SHARED BY THE GENERATOR AND THE MAKER (the maker plan, M1;
 * plans/PLAN-statblock-maker-2026-12-11.md, decision A). Everything a page does with saved sheets that is not making
 * one: the library in the sidebar (or the balance check beside the sheet while editing), the sheet with its bar and
 * edition tabs, the phone's check layer, Use in encounter / Create NPC / Linked NPCs, moving to a folder, exports,
 * the data manager, deleting, and the guard on leaving a sheet with unsaved edits. Moved out of
 * `StatblockGenerator.vue` unchanged in what it does.
 *
 * The page owns the library (`useStatblockLibrary`) and passes it in, so its own code (the generator's save of a new
 * sheet) reads and writes the same one. The page's first screen and anything under the sheet are slots. A page with
 * `ai` false shows no control that calls a model: no Regenerate or Re-roll on the cards, no Convert to the other rules
 * (a sheet that already holds both printings still flips between them, which is free).
 */
import { ref, shallowRef, computed, reactive, watch, nextTick, onMounted, onUnmounted } from 'vue';
import { ParButton, ParAccordion, ParAccordionGroup, ParToggleGroup, ParToggleButton, ParField, ParInput, ParSelect, ParConfirm, ParTabToggle } from '@/parchment';
import { logger } from '@/util/logger.mjs';
import Statblock from '@/components/Statblock.vue';
import Statblock2024 from '@/components/Statblock2024.vue';
import GeneratorLayout from '@/components/GeneratorLayout.vue';
import SidebarFooter from '@/components/SidebarFooter.vue';
import DataManagerModal from '@/components/DataManagerModal.vue';
import SheetBar from './SheetBar.vue';
import BalanceDetails from './BalanceDetails.vue';
import StatblockExports from './StatblockExports.vue';
import { crChangeText } from './balance-words.mjs';
import { toLegacyModel, fromLegacyModel, convertEdition } from '../format-2024/generate.mjs';
import { generateGptResponse, isDegradedMode } from '@/util/ai-client.mjs';
import { canGenerateStatblock } from '@/util/can-generate-statblock.mjs';
import { getFirstNumber } from '@/composables/useStatblockLibrary.js';
import { navigateToTool, getNavigationParams } from '@/util/navigation.mjs';
import { getReferencesForEntity } from '@/util/reference-storage.mjs';
import { useToast } from '@/composables/useToast';

const props = defineProps({
  /** the page's `useStatblockLibrary()` */
  library: { type: Object, required: true },
  premium: { type: Boolean, default: false },
  /** false on a page with no AI (the maker): no control that calls a model */
  ai: { type: Boolean, default: true },
  loadingPart1: { type: Boolean, default: false },
  loadingPart2: { type: Boolean, default: false },
  /** hides the sheet area (the generator's error state) */
  hideSheet: { type: Boolean, default: false },
  /** which card to show while nothing is selected (a generation in progress) */
  fallbackFormat: { type: String, default: '2024' },
  /** the assembled draft shown read-only while a 2024 generation polishes it */
  draft: { type: Object, default: null },
  /** the engine's numbers shown on the skeleton before the draft */
  chassisPreview: { type: Object, default: null },
  /** lines above the sheet bar: [{ id (its test id), text }] */
  notes: { type: Array, default: () => [] },
  newLabel: { type: String, default: '+ New monster statblock' },
  /** false on the maker: no tool menu, no "Use in encounter" or "Create NPC" (the maker stands apart from the AI tools (the owner, 13 December 2026; plans/HANDOFF-maker-stands-apart-order-2026-12-13.md)) */
  toolLinks: { type: Boolean, default: true },
});
/**
 * new-sheet (folder): the GM chose "+ New" (the library has already cleared the selection)
 * toggle-regenerate: the card's Regenerate
 * format (edition): the sheet now shows this edition (a swap or a conversion)
 * spent: a conversion spent a generation (the page re-reads its quota)
 */
const emit = defineEmits(['new-sheet', 'toggle-regenerate', 'format', 'spent']);
const toast = useToast();

const lib = props.library;
const { monsters, activeFolder, activeMonsterIndex, monster, openedFolders, folderNames, filteredMonsters } = lib;

const displayFormat = computed(() => (monster.value ? (monster.value.format === '2024' ? '2024' : '2014') : props.fallbackFormat));

const cardRef = ref(null);
const cardEditing = computed(() => !!cardRef.value?.isEditing);

// LEAVING A SHEET WHILE EDITING IT (3 December, scripts/smoke-evidence/HANDOFF-unsaved-edit-guard-report-2026-12-03.md). The cards keep their
// own edit copy, so a switch the card did not hear about let Save write one sheet's edit over another. Every way out
// of the sheet being edited goes through `leaveEditThen`: not editing, go on; editing with nothing changed, leave edit
// mode and go on; editing with changes, ask (Save and continue / Discard changes / Keep editing). The cards also end
// edit mode themselves if the selected sheet changes under them (`editKey`), in case a way out is ever missed.
const sheetKey = computed(() => (activeMonsterIndex.value == null ? null : `${activeFolder.value}__${activeMonsterIndex.value}`));
const leaving = shallowRef(null); // the action waiting on the GM's answer
function leaveEditThen(run) {
  const card = cardRef.value;
  if (!card?.isEditing) return run();
  if (!card.hasUnsavedChanges) { card.cancelEdit(); return run(); }
  leaving.value = run;
  return undefined;
}
function onLeaveAnswer(answer) {
  const run = leaving.value;
  leaving.value = null;
  if (!run || answer === 'keep') return;
  // the card's own Save, so its floors and derived numbers apply, and it saves to the sheet it was editing. A row form
  // open with something it cannot write yet stops the save (the attack form order, section 3): the GM stays on the sheet,
  // with focus in the form, and nothing is lost
  if (answer === 'save') { if (cardRef.value?.saveEdit() === false) return; } else cardRef.value?.cancelEdit();
  run();
}
// a click on the sheet already being edited is not a way out
function selectSheet(folderName, index) {
  if (cardEditing.value && activeFolder.value === folderName && activeMonsterIndex.value === index) return;
  leaveEditThen(() => lib.select(folderName, index));
}
function newSheet(folderName) {
  lib.newSheet(folderName);
  emit('new-sheet', folderName);
}
const showDataManagerModal = ref(false);
const openDataManager = () => { showDataManagerModal.value = true; };
const showFolderMover = ref(false);
const showExports = ref(false);
const toggleFolderMover = () => { showFolderMover.value = !showFolderMover.value; };
// closing or reloading the tab with unsaved changes: the browser's own prompt
const cardDirty = computed(() => !!cardRef.value?.hasUnsavedChanges);
const onBeforeUnload = (e) => { e.preventDefault(); e.returnValue = ''; };
watch(cardDirty, (dirty) => {
  if (dirty) window.addEventListener('beforeunload', onBeforeUnload);
  else window.removeEventListener('beforeunload', onBeforeUnload);
});
// ONE LIVE RESULT WHILE EDITING (3 December): the card computes the check on its edit copy and hands it here; the strip,
// the side panel and the card's own lines all read it, so the bar never shows the saved sheet's verdict mid-edit.
const liveCheck = ref(null);
watch(cardEditing, (on) => { if (!on) { liveCheck.value = null; layerOpen.value = false; } });
// the full check beside the sheet: open by default while editing, a closed choice remembered for the session
const PANEL_KEY = 'statblock-check-panel';
const readPanel = () => { try { return sessionStorage.getItem(PANEL_KEY) !== 'closed'; } catch { return true; } };
const panelOpen = ref(readPanel());
function setPanelOpen(open) {
  panelOpen.value = open;
  try { sessionStorage.setItem(PANEL_KEY, open ? 'open' : 'closed'); } catch { /* private window: the choice lasts this page */ }
}
const windowWidth = ref(window.innerWidth);
const updateWindowWidth = () => { windowWidth.value = window.innerWidth; };
const isPhone = computed(() => windowWidth.value <= 768);
const checkInSidebar = computed(() => cardEditing.value && panelOpen.value && !isPhone.value && !!liveCheck.value);
const userColumnsPreference = ref('two_columns');
const canSwitchColumns = ref(true);
const shouldDisplayInterface = computed(() => windowWidth.value > 855);
// the phone layer: remembers where the GM was and puts them back
const layerOpen = ref(false);
const layerClose = ref(null);
const sheetColumn = ref(null);
let layerReturn = null;
function onStripDetails() {
  if (!isPhone.value) { setPanelOpen(!panelOpen.value); return; }
  layerReturn = { scroll: sheetColumn.value?.scrollTop ?? 0, focus: document.activeElement };
  layerOpen.value = true;
  nextTick(() => layerClose.value?.focus());
}
function closeLayer() {
  layerOpen.value = false;
  const back = layerReturn; layerReturn = null;
  nextTick(() => { if (sheetColumn.value && back) sheetColumn.value.scrollTop = back.scroll; back?.focus?.focus?.(); });
}
// a CR change while editing (3 December): say what moved, one toast at a time (a GM flips CR up and down to compare)
const onCrChanged = (summary) => toast.info(crChangeText(summary), 5000, 'cr-change');
// a stat in the strip or the full check: scroll to its field or section and put focus there
function jumpTo(key) {
  if (layerOpen.value) { layerOpen.value = false; layerReturn = null; }
  nextTick(() => cardRef.value?.focusStat?.(key));
}
function openImportHelp() {
  showExports.value = true;
  nextTick(() => document.getElementById('statblock-export-help')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
}
// WHAT IS MISSING FROM THIS SHEET (13 December): the engine's own list, saved on the sheet, so a sheet opened
// from the library shows it too. The card quotes the GM's own words only, never the model's, and shows only
// what no ability answers (`open`, `lack`). The check's "partly done" verdicts (`part`) stay in the record:
// the closing critic read found them a hedge it could not trust (2 or 3 false alarms in 11), so they are not shown.
const notStatted = computed(() => {
  const list = monster.value?.generation?.not_statted ?? monster.value?.other_edition?.generation?.not_statted ?? [];
  return list.filter((x) => x.from === 'open' || x.from === 'lack').map((x) => x.request);
});

function deleteAllMonsters() {
  lib.removeAll(); // keeps the daily generation count; drops every reference edge to a statblock now gone
  showDataManagerModal.value = false;
}

const newFolder = ref('');
const folderMoveTarget = ref('');
const folderMoveOptions = computed(() => {
  const current = activeFolder.value;
  const folders = folderNames.value
    .filter((name) => name !== current)
    .map((name) => ({ label: name, value: name }));
  folders.push({ label: '＋ Create new folder...', value: '__new__' });
  return folders;
});
const canMove = computed(() => {
  if (!folderMoveTarget.value) return false;
  if (folderMoveTarget.value === '__new__') return newFolder.value.trim().length > 0;
  return true;
});
function handleFolderMove() {
  const targetFolder = folderMoveTarget.value === '__new__' ? newFolder.value.trim() : folderMoveTarget.value;
  if (!lib.moveSelected(targetFolder)) return;
  showFolderMover.value = false;
  folderMoveTarget.value = '';
  newFolder.value = '';
  toast.success(`Moved to ${targetFolder}.`);
}

function updateMonster(updatedMonster) {
  const { renamed } = lib.update(updatedMonster);
  if (renamed?.updated > 0) {
    toast.success(`Renamed "${renamed.from}" to "${renamed.to}" and updated ${renamed.updated} reference${renamed.updated > 1 ? 's' : ''} in other tools`);
  }
}

// Reactive trigger that bumps when NPC storage / tool-references change in this tab or another. Read inside
// `linkedNPCs` so the computed re-evaluates when the underlying localStorage caches change (e.g., the user renamed an
// NPC in the NPC Generator and the linked-NPC display here needs to follow).
const storageVersion = ref(0);
const linkedNPCs = computed(() => {
  // eslint-disable-next-line no-unused-expressions
  storageVersion.value;
  if (!monster.value || !activeFolder.value) return [];
  const statblockId = `${monster.value.name}__${activeFolder.value}`;
  const linkedRefs = getReferencesForEntity('statblock', statblockId)
    .filter((r) => r.relationship === 'has_statblock' && r.target_type === 'statblock');
  // localStorage can be corrupted (hand-edited, a broken browser store): degrade to no folders rather than crash
  let npcGeneratorNPCs = {};
  try {
    npcGeneratorNPCs = JSON.parse(localStorage.getItem('npcGeneratorNPCs') || '{}');
  } catch (error) {
    logger.warn('Failed to parse npcGeneratorNPCs from localStorage:', error);
  }
  return linkedRefs.map((r) => {
    let npcFolder = 'Uncategorized';
    for (const [folderName, npcsInFolder] of Object.entries(npcGeneratorNPCs)) {
      if (Array.isArray(npcsInFolder) && npcsInFolder.find((npc) => npc.npc_id === r.source_id)) { npcFolder = folderName; break; }
    }
    return { name: r.source_name, folder: npcFolder, npc_id: r.source_id };
  });
});
function handleStorageChange(event) {
  if (event.key === 'tool-references' || event.key === 'npcGeneratorNPCs' || event.key === null) storageVersion.value++;
}
function handleNPCStorageUpdate() { storageVersion.value++; }

function useInEncounter() {
  if (!monster.value) return;
  navigateToTool('encounter-generator', { monster: monster.value.name });
}
function createNPC() {
  if (!monster.value) return;
  navigateToTool('npc-generator', { statblock: monster.value.name, folder: activeFolder.value || 'Uncategorized' });
}
function navigateToLinkedNPC(npcFolder, npcName) {
  navigateToTool('npc-generator', { folder: npcFolder, npc_name: npcName });
}

const pendingStatblockDelete = ref(null);
function deleteStatblock() {
  if (!monster.value) return;
  pendingStatblockDelete.value = { name: monster.value.name };
}
async function performStatblockDelete() {
  pendingStatblockDelete.value = null;
  await lib.removeSelected();
}

// ---------------------------------------------------------------- the two printings of a sheet
const previewEdition = ref(null); // '2014' | '2024' | null
const converting = ref(false);
const activeEdition = computed(() => (monster.value?.format === '2024' ? '2024' : '2014'));
const EDITION_TAB_OPTIONS = [
  { value: '2014', label: '2014 rules' },
  { value: '2024', label: '2024 rules' },
];
// v-model adapter for the edition tabs: shows the printing being viewed (preview target while previewing); picking the
// other tab toggles.
const cardEdition = computed({
  get: () => previewEdition.value ?? activeEdition.value,
  set: (v) => {
    if (v !== (previewEdition.value ?? activeEdition.value)) leaveEditThen(toggleEdition);
  },
});
// Deterministic target-shape preview of the active monster. null (→ skeleton) only if the mapping throws on a
// malformed block.
const previewMonster = computed(() => {
  if (!previewEdition.value || !monster.value) return null;
  try {
    const source = JSON.parse(JSON.stringify(monster.value));
    delete source.other_edition;
    return previewEdition.value === '2014' ? toLegacyModel(source) : fromLegacyModel(source);
  } catch (e) {
    logger.warn('Edition preview mapping failed:', e);
    return null;
  }
});
// Leaving the monster (select/new/delete/regenerate) leaves preview mode.
watch(monster, () => { previewEdition.value = null; });
function toggleEdition() {
  if (!monster.value || converting.value) return;
  if (previewEdition.value) {
    previewEdition.value = null; // flip back from an unconverted preview
    return;
  }
  if (monster.value.other_edition) swapEditions();
  else if (props.ai) previewEdition.value = activeEdition.value === '2024' ? '2014' : '2024';
}
function swapEditions() {
  const current = { ...monster.value };
  const cached = current.other_edition;
  delete current.other_edition;
  const next = { ...cached, other_edition: current };
  monster.value = next;
  monsters.value[activeFolder.value][activeMonsterIndex.value] = next;
  lib.persist();
  emit('format', next.format === '2024' ? '2024' : '2014');
}
// The one-time Convert action on the blurred preview. One LLM call rewrites the prose into the target edition
// (convertEdition); numbers never change.
async function convertMonsterEdition() {
  if (!props.ai || !monster.value || !previewEdition.value || converting.value) return;
  // Conversion is one LLM call — it meters like a generation (owner call: no premium gate; free users spend one of the
  // daily five, premium is unlimited). canGenerateStatblock also owns the incognito + limit toasts.
  const canConvert = await canGenerateStatblock(props.premium);
  emit('spent');
  if (!canConvert) return;
  const target = previewEdition.value;
  converting.value = true;
  try {
    const source = JSON.parse(JSON.stringify(monster.value));
    delete source.other_edition;
    const converted = await convertEdition(source, (p, v) => generateGptResponse(p, v, 3), { degraded: isDegradedMode() });
    // Sanctioned conversion adjustments (e.g. the 2024 B/P/S-package drop) arrive as transient notes — toast them,
    // never persist them.
    const conversionNotes = converted._conversionNotes ?? [];
    delete converted._conversionNotes;
    converted.other_edition = source;
    monster.value = converted;
    monsters.value[activeFolder.value][activeMonsterIndex.value] = converted;
    lib.persist();
    emit('format', converted.format === '2024' ? '2024' : '2014');
    previewEdition.value = null;
    toast.success(`Converted to the ${target} rules — both printings are saved; use the tabs to flip between them.`);
    for (const note of conversionNotes) toast.info(note, 8000);
  } catch (e) {
    logger.error('Edition conversion failed:', e);
    toast.error('Failed to convert this statblock. Please try again.');
  } finally {
    converting.value = false;
  }
}

onMounted(() => {
  lib.load();
  // A deep link from another tool opens its sheet (sessionStorage in dev, URL search params in prod, through the
  // navigation substrate); the URL is cleaned once it has.
  if (lib.openLinked(getNavigationParams())) window.history.replaceState({}, '', window.location.pathname);
  updateWindowWidth();
  window.addEventListener('resize', updateWindowWidth);
  // `storage` fires for changes from OTHER tabs; `npc-storage-updated` is the same-tab event the NPC helpers dispatch
  window.addEventListener('storage', handleStorageChange);
  window.addEventListener('npc-storage-updated', handleNPCStorageUpdate);
});
onUnmounted(() => {
  window.removeEventListener('beforeunload', onBeforeUnload);
  window.removeEventListener('resize', updateWindowWidth);
  window.removeEventListener('storage', handleStorageChange);
  window.removeEventListener('npc-storage-updated', handleNPCStorageUpdate);
});

/** open the selected sheet in the editor (the maker opens a sheet it has just built) */
const startEdit = () => cardRef.value?.startEdit();
/** open the sheet bar's balance check details (the maker shows a pasted sheet with them open) */
const barRef = ref(null);
const openDetails = () => barRef.value?.openDetails?.();

defineExpose({ leaveEditThen, cardEditing, startEdit, openDetails, linkedNPCs, deleteStatblock, performStatblockDelete, updateMonster });
</script>

<style lang="scss" scoped>
/* the full check in the library's place while editing (3 December) */
.sidebar-check__head { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1.2rem 1.6rem; border-bottom: 1px solid var(--par-color-divider); }
.sidebar-check__title { margin: 0; font-size: 1.8rem; color: var(--par-color-title); }
.sidebar-check__close {
  min-height: 44px; padding: 0 0.8rem; background: none; border: 0; cursor: pointer;
  font: inherit; font-size: 1.4rem; color: var(--color-action-hover); text-decoration: underline;
}
.sidebar-check__body { padding: 1.2rem 1.4rem; }
.check-layer {
  position: fixed; left: 0; right: 0; bottom: 0; top: 14rem; z-index: 1002; overflow-y: auto;
  padding: 1.2rem 1.6rem; background: var(--par-color-surface-card); border-top: 1px solid var(--par-color-border-strong);
  box-shadow: 0 -6px 18px rgba(60, 40, 20, 0.16);
}
.check-layer__head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; }
.sidebar-content {
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  font-family: var(--par-font-serif, 'Source Serif 4', Georgia, 'Times New Roman', serif);

  .sidebar-scroll {
    flex: 1;
    overflow-y: auto;
  }
}

/* ---- Statblock rows inside a ParAccordion folder ---- */
.statblock-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.statblock-row__button {
  width: 100%;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.3rem 1.6rem;
  text-align: left;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--par-color-divider, #e2dccd);
  cursor: pointer;
  font-family: inherit;
  transition: background-color 0.15s ease;
}

.statblock-row__button:hover {
  background-color: rgba(243, 235, 218, 0.4);
}

.statblock-row__button:focus-visible {
  outline: 2px solid var(--color-action-secondary-rest, #5A7A9A);
  outline-offset: -2px;
}

.statblock-row__name {
  font-size: 1.6rem;
  color: var(--par-color-text, #222);
  line-height: 1.3;
}

.statblock-row__cr {
  font-size: 1.3rem;
  color: var(--par-color-text-secondary, #555);
  white-space: nowrap;
  flex-shrink: 0;
}

.statblock-row__cr-label {
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--par-color-text-muted, #6b6b6b);
  margin-right: 0.15rem;
}

.statblock-row--active .statblock-row__button {
  background-color: var(--par-color-callout-bg, #f3ebda);
}

.statblock-row--active .statblock-row__name {
  color: var(--color-action-hover, #2A4D70);
  font-weight: 600;
}

/* Per-folder "create new" affordance — lapis (create register), quieter than
   a monster row, no CR. */
.statblock-row__new {
  display: block;
  font-size: 1.35rem;
  color: var(--color-action-rest, #365A85);
}

.statblock-row__new:hover {
  color: var(--color-action-hover, #2A4D70);
}

.statblock-row__new--active {
  background-color: var(--par-color-callout-bg, #f3ebda);
  color: var(--color-action-hover, #2A4D70);
  font-weight: 600;
}

/* ========================================
   LANDING PAGE: Three-zone layout
   ======================================== */


.sb24-draft-revising {
  position: relative;
}

.sb24-draft-revising::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    100deg,
    transparent 35%,
    rgba(212, 175, 55, 0.10) 47%,
    rgba(212, 175, 55, 0.16) 50%,
    rgba(212, 175, 55, 0.10) 53%,
    transparent 65%
  );
  background-size: 300% 100%;
  animation: sb24-revising-sweep 3.2s ease-in-out infinite;
  pointer-events: none;
}

@keyframes sb24-revising-sweep {
  0% { background-position: 120% 0; }
  100% { background-position: -80% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .sb24-draft-revising::after {
    animation: none;
    background: rgba(212, 175, 55, 0.07);
  }
}

.sb24-stage-note {
  font-family: var(--par-font-serif, Georgia, serif);
  font-style: italic;
  font-size: 1.4rem;
  color: #58180D;
  margin: 0 0 0.8rem;
}


/* RELEASE 1 (the maker brief): who does what, the folded details, the counter, the library note. Tokens only. */

.generator-container {
  height: 100vh;
  min-height: 100dvh;
  overflow-y: auto;
  overflow-x: visible;
  max-width: 940px;
  width: 100%;
  margin: 0 auto;
  padding: 2rem;
}

@media (max-width: 2080px) {
  .generator-container {
    margin-top: 3rem;
  }
}


.folder-mover {
  max-width: 850px;
  margin: 0 auto 2rem;
  background: var(--par-color-surface-card, #FEFBF4);
  border: 0.5px solid var(--par-color-border-strong, #c9b99a);
  border-radius: var(--par-radius-lg, 12px);
  padding: 1.75rem 2rem;
}

.folder-mover-inner {
  display: flex;
  align-items: flex-end;
  gap: 1rem;
  flex-wrap: wrap;
}

/* Override ParField's default bottom margin so its control aligns with the
   Move button, and let the fields grow to share the row. */
.folder-mover .folder-mover__field {
  flex: 1 1 220px;
  min-width: 0;
  margin-bottom: 0;
}

.folder-mover__move {
  flex-shrink: 0;
}

.linked-npcs {
  max-width: 850px;
  margin: 0 auto 2rem auto;
  padding: 0.75rem;
  color: #6b7280;
  font-size: 1.4rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  line-height: 1.6;
}

.linked-npc-link {
  color: #6b7280;
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover {
    color: #374151;
    text-decoration: underline;
  }
}


@media screen and (max-width: 600px) {
  .folder-mover-inner {
    flex-direction: column;
    align-items: stretch;
  }
}

.statblock-area {
  max-width: 850px;
  width: 100%;
  margin: 0 auto;
}

.statblock-tabbar {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.6rem;
  margin: 1.6rem 0 0;
  border-bottom: 1px solid var(--par-color-divider, #e2dccd);
}

/* The row owns the divider so it spans under both controls; strip the tab
   strip's internal one (the active tab's burgundy underline still overlaps
   the shared baseline via its own -1px margin). */
.statblock-tabbar :deep(.par-tab-toggle) {
  border-bottom: none;
  margin-bottom: 0;
}

/* Scaled up from the primitive's default so the tabs hold their own against
   the column pill on the same row. */
.statblock-tabbar :deep(.par-tab-toggle__btn) {
  font-size: 1.4rem;
  padding: 0.9rem 1.8rem;
}

/* ParToggleGroup fills its container by design — shrink it to content and
   lift it just off the baseline. Sized a notch below the group's own
   "small" so it reads as an accessory to the tabs, not a peer. */
.statblock-tabbar .column-toggle-compact {
  width: auto;
  margin-bottom: 0.5rem;
  padding: 0.3rem;
}

.statblock-tabbar .column-toggle-compact :deep(.par-toggle-button__item) {
  font-size: 1.1rem;
  padding: 0.35rem 1rem;
}

/* Tuck both cards up under the tabs' divider baseline so tab + card read
   as one document (the cards' own top margins assume a bare page). */
.statblock-area :deep(.container) {
  margin-top: 0.6rem;
}

.statblock-area :deep(.sb24-container) {
  margin-top: 0.6rem;
}

/* Blurred deterministic preview of the not-yet-converted edition, with the
   one-time Convert action centered on top. */
.edition-preview {
  position: relative;
}

.edition-preview__card {
  filter: blur(4px);
  opacity: 0.75;
  pointer-events: none;
  user-select: none;
}

.edition-preview__overlay {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.2rem;
  padding: 2rem;
  text-align: center;
}

.edition-preview__note {
  max-width: 42rem;
  margin: 0;
  font-size: 1.3rem;
  font-style: italic;
  color: var(--par-color-text-secondary, #555);
  background: var(--par-color-surface, #FBF7F0);
  border: 1px solid var(--par-color-border, #e8e2d4);
  border-radius: 6px;
  padding: 0.6rem 1rem;
}

/* Archetype helper line (lapis form register). */
.statblock-row__name--unnamed { font-style: italic; color: var(--par-color-text-muted); }
</style>
