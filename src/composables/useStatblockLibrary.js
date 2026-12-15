/**
 * THE SAVED STATBLOCK LIBRARY, ONE COPY FOR BOTH PAGES (the stat block maker plan, M1; plans/PLAN-statblock-maker-2026-12-11.md).
 * The generator and the maker share the same data (the owner, 11 December 2026). This is the library logic moved out of
 * `StatblockGenerator.vue` unchanged in what it does: the folders, the selected sheet, loading, sorting by CR,
 * saving an edit (with the rename reaching other tools), moving to a folder, deleting one sheet or all, and opening a
 * sheet another tool linked to. Writes go through `writeLibrary`, which keeps the daily generation count stored on the
 * same key.
 *
 * Nothing here knows about generation. A page that keeps a form in step with the selected sheet (the generator) passes
 * `onSelected`; toasts and confirmations stay with the page, which reads what each action returns.
 */
import { ref, reactive, computed } from 'vue';
import { RESERVED_HOST_FIELDS } from '@/util/quota-storage.mjs';
import { writeLibrary, renameStatblockReferences, moveStatblockToNewFolder } from '@/util/statblock-storage.mjs';
import { sweepOrphanReferences } from '@/util/sweep-orphan-references.mjs';
import { logger } from '@/util/logger.mjs';
import { crLine2024 } from '@/tools/statblock-generator/format-2024/cr-line.mjs';

/** the first number in a CR line ("1/4", "10", "0.5"), as the sidebar shows it, or null */
export function getFirstNumber(text) {
  const parts = String(text ?? '').split(' ');
  for (const part of parts) {
    if (/^\d+\/\d+$/.test(part) || /^\d+(\.\d+)?$/.test(part)) return part;
  }
  return null;
}

function fractionToDecimal(fraction) {
  if (fraction == null) return NaN;
  if (fraction.includes('/')) {
    const [numerator, denominator] = fraction.split('/').map(Number);
    return numerator / denominator;
  }
  return parseFloat(fraction);
}

/**
 * @param onSelected (sheet, { folder, index, fillForm }) => void, after a sheet is selected (the generator fills its form)
 */
export function useStatblockLibrary({ onSelected = null } = {}) {
  const monsters = ref({ Uncategorized: [] });
  const activeFolder = ref('Uncategorized');
  const activeMonsterIndex = ref(null);
  const monster = ref(null);
  const openedFolders = reactive({ Uncategorized: true });

  // the daily count and the legacy count fields live on the same key: never shown as folders
  const folderNames = computed(() => Object.keys(monsters.value).filter((k) => !RESERVED_HOST_FIELDS.includes(k)));
  const filteredMonsters = computed(() => {
    const filtered = { ...monsters.value };
    for (const k of RESERVED_HOST_FIELDS) delete filtered[k];
    return filtered;
  });

  /** read the library from storage */
  function load() {
    let allData = null;
    try { allData = JSON.parse(localStorage.getItem('monsters')); } catch { allData = null; }
    if (!allData || typeof allData !== 'object' || Array.isArray(allData)) { monsters.value = { Uncategorized: [] }; return; }
    allData.Uncategorized = allData.Uncategorized || [];
    // The 2024 CR line the sidebar label and CR sort read, written from the sheet's own numbers: fills a line saved
    // before assembly stamped one, and heals one a CR change left behind before the editor kept it in step
    // (plans/HANDOFF-maker-known-bugs-order-2026-12-14.md, item 1). A 2014 sheet's line is its only CR and is left
    // alone. In memory only; the next save persists it.
    for (const folder of Object.values(allData)) {
      if (!Array.isArray(folder)) continue;
      for (const m of folder) {
        if (m && m.cr_str != null && (m.format === '2024' || m.sections || !m.challenge_rating)) m.challenge_rating = crLine2024(m);
        // A CREATURE TEMPLATE'S LIMITS IN ITS NAMES, AND ONLY THERE (15 December): a template sheet saved before then
        // printed "Area Nova" for a row the check counted as Recharge 5-6 (its recorded `gate`). The limit goes into the
        // name, as a fresh template sheet and print write it, and the field goes, so the next load leaves a GM's edit to
        // the name alone. Same rule as `healTemplateNames` in the maker's template-sheet.mjs.
        if (m?.origin?.kind === 'template') {
          for (const r of Object.values(m.sections ?? {}).flat()) {
            if (r?.gate == null) continue;
            if (!String(r.name ?? '').includes('(')) r.name = `${r.name} (${r.gate})`;
            delete r.gate;
          }
        }
      }
    }
    monsters.value = allData;
  }

  /** write the library (the daily count kept) */
  function persist() { writeLibrary(monsters.value); }

  function select(folderName = 'Uncategorized', index, { fillForm = true } = {}) {
    activeFolder.value = folderName;
    activeMonsterIndex.value = index;
    monster.value = monsters.value[folderName][index];
    onSelected?.(monster.value, { folder: folderName, index, fillForm });
  }

  /** a folder's sheets sorted by CR; unknowns last. Sorts in place and returns the list */
  function sortByCR(folderName) {
    // A monster's numeric `cr` (engine blocks) backstops an absent or unparsable challenge_rating string
    const crOf = (m) => {
      const parsed = fractionToDecimal(getFirstNumber(m.challenge_rating));
      if (Number.isFinite(parsed)) return parsed;
      return typeof m.cr === 'number' ? m.cr : Infinity;
    };
    return monsters.value[folderName].sort((a, b) => crOf(a) - crOf(b));
  }

  /** start a new sheet in a folder: nothing selected */
  function newSheet(folderName = 'Uncategorized') {
    activeFolder.value = folderName;
    activeMonsterIndex.value = null;
    monster.value = null;
  }

  /**
   * Save an edit to the selected sheet. A rename reaches the references other tools hold.
   * @returns { renamed: { from, to, updated } | null }
   */
  function update(updatedMonster) {
    const oldName = monsters.value[activeFolder.value][activeMonsterIndex.value]?.name;
    const newName = updatedMonster.name;
    // An edit invalidates the cached other-edition conversion: the two printings would silently diverge otherwise
    delete updatedMonster.other_edition;
    monster.value = updatedMonster;
    monsters.value[activeFolder.value][activeMonsterIndex.value] = updatedMonster;
    persist();
    if (oldName && newName && oldName !== newName) {
      const result = renameStatblockReferences(oldName, newName);
      return { renamed: { from: oldName, to: newName, updated: result.totalUpdated } };
    }
    return { renamed: null };
  }

  /**
   * Move the selected sheet to a folder (made if new); the source folder goes when emptied, Uncategorized excepted.
   * Re-selects the moved sheet by identity (two sheets may share a name).
   * @returns { name, from, to } | null
   */
  function moveSelected(targetFolder) {
    if (activeMonsterIndex.value === null || !targetFolder) return null;
    const currentMonsterName = monsters.value[activeFolder.value][activeMonsterIndex.value].name;
    const movedMonster = monsters.value[activeFolder.value][activeMonsterIndex.value];
    const previousActiveFolder = activeFolder.value;
    if (!monsters.value[targetFolder]) monsters.value[targetFolder] = [];
    monsters.value[targetFolder].push(...monsters.value[previousActiveFolder].splice(activeMonsterIndex.value, 1));
    activeFolder.value = targetFolder;
    if (monsters.value[previousActiveFolder].length === 0 && previousActiveFolder !== 'Uncategorized') {
      delete monsters.value[previousActiveFolder];
    }
    if (previousActiveFolder !== activeFolder.value) openedFolders[previousActiveFolder] = false;
    if (!openedFolders[activeFolder.value]) openedFolders[activeFolder.value] = true;
    monsters.value[activeFolder.value] = sortByCR(activeFolder.value);
    const movedIdentity = monsters.value[activeFolder.value].indexOf(movedMonster);
    const newIndex = movedIdentity !== -1 ? movedIdentity : monsters.value[activeFolder.value].findIndex((m) => m.name === currentMonsterName);
    select(activeFolder.value, newIndex);
    persist();
    // NPC links and the reference graph follow the move
    moveStatblockToNewFolder(currentMonsterName, previousActiveFolder, targetFolder);
    return { name: currentMonsterName, from: previousActiveFolder, to: targetFolder };
  }

  /** delete the selected sheet, its references and its enrichment */
  async function removeSelected() {
    if (!monster.value) return;
    const deletedName = monster.value.name;
    const folderName = activeFolder.value || 'Uncategorized';
    const statblockId = `${deletedName}__${folderName}`;
    import('@/util/reference-storage.mjs').then(({ removeReferencesForEntity }) => removeReferencesForEntity('statblock', statblockId));
    monsters.value[folderName].splice(activeMonsterIndex.value, 1);
    monster.value = null;
    activeMonsterIndex.value = null;
    if (monsters.value[folderName].length === 0 && folderName !== 'Uncategorized') {
      delete monsters.value[folderName];
      activeFolder.value = 'Uncategorized';
      if (!openedFolders.Uncategorized) openedFolders.Uncategorized = true;
    }
    persist();
    try {
      const { deleteEnrichment } = await import('@/util/statblock-enrichment.mjs');
      deleteEnrichment(deletedName);
    } catch (error) {
      logger.warn(`[ENRICHMENT] Failed to delete intelligence for ${deletedName}:`, error);
    }
  }

  /** delete every sheet; the daily count stays */
  function removeAll() {
    monsters.value = {};
    writeLibrary({});
    // the cross-tool reference graph drops every edge to a statblock now gone
    sweepOrphanReferences();
    monster.value = null;
    activeMonsterIndex.value = null;
    activeFolder.value = 'Uncategorized';
  }

  /**
   * Open the sheet another tool linked to ({ monster: name, folder? }): its folder first, then every folder.
   * @returns true when a sheet was opened
   */
  function openLinked({ monster: name, folder } = {}) {
    if (!name) return false;
    if (folder && monsters.value[folder]) {
      const index = monsters.value[folder].findIndex((m) => m.name === name);
      if (index === -1) return false;
      openedFolders[folder] = true;
      select(folder, index);
      return true;
    }
    for (const [f, list] of Object.entries(monsters.value)) {
      if (!Array.isArray(list)) continue;
      const index = list.findIndex((m) => m.name === name);
      if (index !== -1) { openedFolders[f] = true; select(f, index); return true; }
    }
    return false;
  }

  return {
    monsters, activeFolder, activeMonsterIndex, monster, openedFolders, folderNames, filteredMonsters,
    load, persist, select, sortByCR, newSheet, update, moveSelected, removeSelected, removeAll, openLinked,
  };
}
