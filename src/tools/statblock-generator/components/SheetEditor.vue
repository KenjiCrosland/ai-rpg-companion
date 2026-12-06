<template>
  <div ref="rootEl" class="sheet-editor parchment" data-testid="sheet-editor" :data-edition="ed">
    <!-- THE LAYOUT IS BOARD 1 OF THE MOCKUP (the order, sections 3 and 10): one column of lines. -->
    <!-- the header: the name as the form's title, then size, type and alignment as one italic line -->
    <header class="sheet-editor__head" data-edit-line>
      <ParInput :model-value="draft.name" aria-label="Name" data-testid="edit-name" class="sheet-editor__name"
        @update:model-value="(v) => (draft.name = v)" />
      <div class="sheet-editor__kind">
        <ParInput v-for="f in FIELDS[ed].kind" :key="f.key" :model-value="draft[f.key]" :aria-label="f.label" :placeholder="f.label"
          :class="['sheet-editor__kind-input', `sheet-editor__kind-input--${f.key}`]" @update:model-value="(v) => (draft[f.key] = v)" />
      </div>
    </header>

    <!-- armor class, hit points, speed and CR on one line; each balance note under its own input -->
    <div class="sheet-editor__vitals" data-edit-line>
      <ParField v-for="f in FIELDS[ed].vitals" :key="f.key" :label="f.label" :class="['sheet-editor__vital', `sheet-editor__vital--${ed}-${f.key}`]">
        <!-- hit points and their dice (2024): one phrase, "96 (12d10 + 30)"; the dice stay editable -->
        <template v-if="f.kind === 'hp'">
          <span class="sheet-editor__hp">
            <ParInput type="number" :min="f.floor" :model-value="draft.hp" :data-testid="f.testid"
              :aria-label="f.aria" class="sheet-editor__hp-number" @keydown="blockSignKeys"
              @update:model-value="(v) => (draft.hp = looseNumber(v))" @change="draft.hp = holdFloor(draft.hp, f.floor)" />
            <ParInput :model-value="draft.hp_formula" aria-label="HP formula" placeholder="dice" data-testid="edit-hp-formula"
              class="sheet-editor__hp-dice" @update:model-value="(v) => (draft.hp_formula = v)" />
          </span>
        </template>
        <ParInput v-else-if="f.kind === 'number'" type="number" :min="f.floor" :model-value="draft[f.key]"
          :data-testid="f.testid" :aria-label="f.aria" @keydown="blockSignKeys"
          @update:model-value="(v) => (draft[f.key] = looseNumber(v))" @change="draft[f.key] = holdFloor(draft[f.key], f.floor)" />
        <ParInput v-else-if="f.kind === 'line'" :model-value="draft[f.key]" :data-testid="f.testid"
          :aria-label="f.aria" @update:model-value="(v) => (draft[f.key] = floorLeading(v, f.floor))" />
        <!-- a new CR moves proficiency and what follows from it (format-2024/cr-change.mjs); the page says what moved -->
        <ParSelect v-else-if="f.kind === 'cr'" :model-value="crNow" :options="crOptions(ed)" :data-testid="f.testid"
          aria-label="Challenge rating" @update:model-value="onCrChange" />
        <ParInput v-else :model-value="draft[f.key]" :data-testid="f.testid" :aria-label="f.aria"
          @update:model-value="(v) => (draft[f.key] = v)" />
        <!-- the balance check under its field (3 December): quiet inside the band, tinted outside it -->
        <template v-if="f.stat && editStat(f.stat)" #hint>
          <span class="sheet-editor__fieldline" :class="`sheet-editor__fieldline--${toneOf(editStat(f.stat), unflagged)}`"
            :data-testid="`field-line-${f.stat}`" :data-verdict="editStat(f.stat).verdict">
            <ParTooltip v-if="isOut(editStat(f.stat), unflagged) && reassure" :text="reassure"><button type="button" class="sheet-editor__term">{{ fieldLine(editStat(f.stat), unflagged) }}</button></ParTooltip>
            <template v-else>{{ fieldLine(editStat(f.stat), unflagged) }}</template>
          </span>
        </template>
      </ParField>
    </div>

    <!-- hit points that do not match their dice: the two one-click fixes -->
    <div v-if="hpFinding" class="sheet-editor__finding" data-testid="hp-finding">
      <p class="sheet-editor__finding-msg">{{ hpFinding.message }}</p>
      <template v-if="hpFixNow">
        <ParCardButton v-if="hpFixNow.dice && hpFixNow.dice.formula !== hpFixNow.keep.formula" size="small" data-testid="fix-hp-dice"
          @click="applyHpFix(st, hpFixNow.dice)">Set dice to {{ hpFixNow.dice.formula }} ({{ hpFixNow.dice.hp }} hit points)</ParCardButton>
        <ParCardButton size="small" data-testid="fix-hp-keep" @click="applyHpFix(st, hpFixNow.keep)">Set hit points to {{ hpFixNow.keep.hp }}</ParCardButton>
      </template>
    </div>

    <!-- the six ability scores in a tinted panel: six across (three on a narrow screen); each modifier, and the 2024
         save, follow live -->
    <fieldset class="sheet-editor__scores" data-edit-line>
      <legend class="sheet-editor__sr">Ability scores</legend>
      <div class="sheet-editor__score-grid">
        <label v-for="k in scoreKeys(st)" :key="k" class="sheet-editor__score">
          <span class="sheet-editor__score-name">{{ k }}</span>
          <ParInput type="number" min="1" max="30" :model-value="scoreOf(st, k)" :data-testid="`edit-${k}`" :aria-label="k"
            class="sheet-editor__score-input" @keydown="blockSignKeys"
            @update:model-value="(v) => setScore(st, k, looseNumber(v))" @change="setScore(st, k, clampScore(scoreOf(st, k)))" />
          <span class="sheet-editor__score-note">mod {{ signed(scoreMod(st, k)) }}<template v-if="ed === '2024'"> · save {{ signed(liveSave(k)) }}</template></span>
        </label>
      </div>
      <p v-if="ed === '2024'" class="sheet-editor__score-foot" data-testid="edit-initiative">Initiative {{ signed(liveInitiative) }} ({{ 10 + liveInitiative }})</p>
    </fieldset>

    <!-- the detail lines, two across -->
    <div class="sheet-editor__details" data-edit-line>
      <ParField v-for="f in detailFields" :key="f.key" :label="f.label">
        <ParInput :model-value="draft[f.key]" :aria-label="f.label" @update:model-value="(v) => (draft[f.key] = v)" />
      </ParField>
    </div>

    <!-- an arithmetic finding with no place of its own -->
    <div v-if="unplacedFindings.length" class="sheet-editor__finding" data-testid="unplaced-findings">
      <p v-for="m in unplacedFindings" :key="m" class="sheet-editor__finding-msg">{{ m }}</p>
    </div>

    <section v-for="sec in SECTIONS[ed]" :key="sec.id" class="sheet-editor__section" data-edit-line>
      <div class="sheet-editor__section-head">
        <h3 tabindex="-1" class="sheet-editor__section-title"
          :data-testid="`section-${sec.id}`">{{ sec.id }}</h3>
        <ParCardButton v-if="sec.rerollAll && (sec.generateWhenEmpty || rowsOf(st, sec).length)" variant="affirmative" size="small"
          :disabled="busySections.has(sec.id)" :data-testid="`reroll-section-${sec.id}`" @click="rerollAll(sec)">
          {{ busySections.has(sec.id) ? '…' : rowsOf(st, sec).length ? 'Re-roll all' : 'Generate' }}</ParCardButton>
      </div>
      <p v-if="sec.emptyNote && !rowsOf(st, sec).length" class="sheet-editor__note">
        Adding legendary actions makes this creature stronger than its CR says. Add them one at a time, or generate them.
      </p>
      <div class="sheet-editor__rows">
      <template v-for="(row, i) in rowsOf(st, sec)" :key="i">
        <!-- the Multiattack is its sentence, Edit and ✕: the dialog holds the form and writing it by hand -->
        <MultiattackRow v-if="sec.id === 'Actions' && i === ma.index" :state="ma.state" :text="row[tk]"
          @edit="openMa(false)" @remove="removeRow(sec, i)" />
        <div v-else class="sheet-editor__row" :data-testid="`row-${sec.id}-${i}`">
          <div class="sheet-editor__row-bar">
            <ParInput :model-value="row.name" :aria-label="`${sec.id} ${i + 1}: name`" :data-testid="`row-name-${sec.id}-${i}`"
              class="sheet-editor__row-name" @update:model-value="(v) => (row.name = v)" />
            <ParCardButton variant="muted" size="small" class="sheet-editor__row-btn" :disabled="busyRows.has(`${sec.id}:${i}`)"
              :data-testid="`reroll-${sec.id}-${i}`" @click="rerollRow(sec, i)">{{ busyRows.has(`${sec.id}:${i}`) ? '…' : 'Re-roll' }}</ParCardButton>
            <!-- the icon ✕ the Multiattack row has (MultiattackRow.vue) -->
            <button type="button" class="sheet-editor__x" :aria-label="`Remove ${row.name || 'this row'}`"
              :data-testid="`row-remove-${sec.id}-${i}`" @click="removeRow(sec, i)">
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8" /></svg>
            </button>
          </div>
          <ParTextarea :key="row._link?.flashes ?? 0" :model-value="row[tk]" :rows="2" :aria-label="`${sec.id} ${i + 1}: text`"
            :data-testid="`row-text-${sec.id}-${i}`" :class="{ 'edit-flash': row._link?.flashes }"
            @update:model-value="(v) => (row[tk] = v)" />
          <!-- an attack row's ability: its numbers follow that score (Part E3) -->
          <div v-if="row._link" class="sheet-editor__inline" :data-testid="`attack-link-${sec.id}-${i}`">
            <span class="sheet-editor__inline-label">Built on</span>
            <ParSelect :model-value="row._link.ability ?? (row._link.none ? 'none' : '')" :options="abilityOptions(row)"
              :data-testid="`attack-ability-${sec.id}-${i}`" aria-label="Built on" class="sheet-editor__ability"
              @update:model-value="(v) => setAbility(row, v)" />
            <span v-if="row._link.note" :key="row._link.flashes" class="sheet-editor__inline-note edit-flash" :data-testid="`attack-note-${sec.id}-${i}`">{{ row._link.note }}</span>
          </div>
          <p v-for="f in findingsFor(sec, row)" :key="f.message" class="sheet-editor__finding sheet-editor__finding-msg"
            :data-testid="`entry-finding-${sec.id}-${i}`">{{ f.message }}
            <ParCardButton v-if="f.rule === 'damage-dice'" size="small" @click="row[tk] = fixDamageAverages(row[tk])">Set to {{ f.expected }}</ParCardButton></p>
          <!-- a row's part in the numbers, as a note: nothing on the line is pressable (3 December) -->
          <p v-if="rowTags(sec, row).length" class="sheet-editor__tags" :data-testid="`row-tags-${sec.id}-${i}`">
            <template v-for="(t, ti) in rowTags(sec, row)" :key="t.kind">{{ ti ? ' ' : '' }}<span :data-tag="t.kind">{{ tagText(t).text }}</span></template>
          </p>
        </div>
      </template>
      </div>
      <div class="sheet-editor__adds">
        <ParAddNewButton class="sheet-editor__add" :data-testid="`add-${sec.id}`" @click="rowsOf(st, sec).push(newRow(ed))">+ Add to {{ sec.id }}</ParAddNewButton>
        <ParAddNewButton v-if="sec.id === 'Actions' && ma.state === 'none'" class="sheet-editor__add" data-testid="ma-add" @click="openMa(true)">+ Add multiattack</ParAddNewButton>
        <ParCardButton v-if="sec.clearAll && rowsOf(st, sec).length" variant="muted" size="small" :data-testid="`clear-${sec.id}`"
          @click="setRows(st, sec, [])">Remove all {{ sec.id.toLowerCase() }}</ParCardButton>
      </div>
    </section>

    <div class="sheet-editor__footer">
      <ParCardButton variant="muted" data-testid="cancel-edit" @click="$emit('cancel')">Cancel</ParCardButton>
      <ParCardButton variant="primary" data-testid="save-edit" @click="save">Save changes</ParCardButton>
    </div>

    <MultiattackDialog v-if="maOpen" :opened="maOpen" :sheet="maSheet" :initial="maInitial" :ask-inline="!draft.inline"
      :inline-prefill="maPrefill" :can-remove="ma.state !== 'none'" :text="maText" :start-hand="maStartHand"
      @save="onMaSave" @save-text="onMaSaveText" @cancel="maOpen = false" @remove="onMaRemove" />
    <ParConfirm :opened="!!maDrop" :title="maDrop ? `Remove ${maDrop.row.name}?` : ''" destructive confirm-label="Remove"
      :message="maDrop ? (maDrop.info.empties ? 'The Multiattack uses only this attack, so the Multiattack is removed too.' : 'The Multiattack uses it. It will be taken out of the Multiattack, and the Multiattack\'s sentence written again.') : ''"
      @confirm="onMaDropConfirm" @cancel="maDrop = null" />
  </div>
</template>

<script setup>
/**
 * THE SHEET EDITOR (plans/HANDOFF-sheet-editor-2026-12-06.md): the whole sheet in edit mode, one column of labelled
 * fields, the same for a 2024 sheet and a 2014 sheet. Both cards mount it in place of their body while editing; it
 * edits a copy of the sheet in the sheet's own shape (`format-2024/sheet-edit.mjs` holds the fields per edition) and
 * emits `save` with the sheet to store, or `cancel`. The live balance check goes up as `live-check` (the bar above the
 * sheet and the Balance check panel read it); a CR change goes up as `cr-change` (the page's toast).
 */
import { ref, computed, watch, defineAsyncComponent } from 'vue';
import { ParField, ParInput, ParSelect, ParTextarea, ParCardButton, ParAddNewButton, ParTooltip, ParConfirm } from '@/parchment';
import { logger } from '@/util/logger.mjs';
import { generateGptResponse, isDegradedMode } from '@/util/ai-client.mjs';
import { rerollEntry, rerollSection } from '../format-2024/generate.mjs';
import { balanceCheck } from '../format-2024/balance-check.mjs';
import { inferAbilities, relinkText, fixDamageAverages, clampScore, ABILITIES, holdFloor, floorLeading, blockSignKeys } from '../format-2024/edit-help.mjs';
import { modOf } from '../format-2024/row-numbers.mjs';
import { FIELDS, SECTIONS, openEdit, finishEdit, liveSheet, editSignature, rowsOf, setRows, textKey, newRow, rowFromReroll, rowsFromReroll,
  scoreKeys, scoreOf, setScore, scoreMod, pbOf, placeOf, hasSpellcasting, crOptions, crValue, changeCr, hpFix, applyHpFix } from '../format-2024/sheet-edit.mjs';
import { multiattackState, applyMultiattack, removeMultiattack, refreshSentences, pointersTo, dropPointer, isMultiattackRow, setMultiattackText } from '../format-2024/multiattack-edit.mjs';
import { inlineForPage } from '../format-2024/row-fields.mjs';
import { isOut, toneOf, fieldLine, tagText, tagsAt } from './balance-words.mjs';
import MultiattackRow from './MultiattackRow.vue';
// the dialog loads when a GM first opens it
const MultiattackDialog = defineAsyncComponent(() => import('./MultiattackDialog.vue'));

const props = defineProps({
  /** the saved sheet, in its own shape; the editor works on a copy */
  monster: { type: Object, required: true },
  premium: { type: Boolean, default: false },
});
const emit = defineEmits(['save', 'cancel', 'live-check', 'cr-change']);

const st = ref(openEdit(props.monster));
const ed = st.value.edition;
const tk = textKey(ed);
const draft = computed(() => st.value.draft);
const detailFields = FIELDS[ed].details.filter((f) => !f.when || f.when(st.value.open));
const signed = (n) => (n >= 0 ? `+${n}` : `${n}`);
// a number field's value as the card's v-model.number gave it: a number when it reads as one, else what was typed
const looseNumber = (v) => { const n = parseFloat(v); return Number.isNaN(n) ? v : n; };

// ---------------------------------------------------------------- the balance check, live
const editCheck = computed(() => { try { return balanceCheck(liveSheet(st.value), { edition: ed }); } catch { return null; } });
watch(editCheck, (r) => emit('live-check', r), { immediate: true });
const unflagged = computed(() => !!editCheck.value?.unflagged);
const editStat = (key) => editCheck.value?.stats?.find((s) => s.key === key) ?? null;
const reassure = computed(() => {
  const n = editCheck.value?.source?.srd;
  return n ? `SRD monsters do this too: ${n.with_outside} of ${n.scored} have a stat outside typical, and ${n.with_outside_on_target} of those read on target overall.` : '';
});
const hpFinding = computed(() => editCheck.value?.arithmetic?.find((f) => f.rule === 'hp-formula') ?? null);
const hpFixNow = computed(() => (hpFinding.value ? hpFix(st.value) : null));
const unplacedFindings = computed(() => (editCheck.value?.arithmetic ?? []).filter((x) => !x.loc && x.rule !== 'hp-formula').map((x) => x.message));
const rowTags = (sec, row) => tagsAt(editCheck.value, placeOf(st.value, sec, row));
const findingsFor = (sec, row) => {
  const at = placeOf(st.value, sec, row);
  return (editCheck.value?.arithmetic ?? []).filter((f) => f.loc?.section === at.section && f.loc?.entry === at.entry);
};
// the 2024 save and initiative as Save would store them
const live = computed(() => liveSheet(st.value));
const liveSave = (k) => live.value.saves?.[k] ?? modOf(live.value.stats?.[k] ?? 10);
const liveInitiative = computed(() => live.value.initiative_bonus ?? modOf(live.value.stats?.DEX ?? 10));

// ---------------------------------------------------------------- challenge rating
const crNow = computed(() => crValue(st.value));
function onCrChange(value) {
  const summary = changeCr(st.value, value);
  if (summary) emit('cr-change', summary);
}

// ---------------------------------------------------------------- an attack row's ability (Part E3; edit-help.mjs)
const allRows = () => SECTIONS[ed].flatMap((sec) => rowsOf(st.value, sec));
const scoresNow = () => Object.fromEntries(scoreKeys(st.value).map((k) => [k, Number(scoreOf(st.value, k))]));
function linkAttackRows() {
  const rows = allRows().map((e) => ({ id: e, text: e[tk], recorded: e.ability }));
  const links = inferAbilities({ rows, scores: scoresNow(), pb: pbOf(st.value), hasSpellcasting: hasSpellcasting(st.value) });
  for (const [e, l] of links) e._link = { ability: l.ability, none: !!l.none, mod: l.ability ? scoreMod(st.value, l.ability) : null, userSet: false, note: '', first: null };
}
const abilityOptions = (row) => [
  ...(!row._link.ability && !row._link.none ? [{ value: '', label: 'pick one' }] : []),
  ...ABILITIES.map((a) => ({ value: a, label: a })),
  { value: 'none', label: 'none' },
];
// a short note of what moved, from the row's numbers when editing began to now: "+6 to +7, 16 to 17"
function noteFor(link, r) {
  link.first ??= { atk: r.note.atk[0], avg: r.note.avg?.[0] ?? null };
  const atk = `+${link.first.atk} to +${r.note.atk[1]}`;
  return r.note.avg ? `${atk}, ${link.first.avg} to ${r.note.avg[1]}` : atk;
}
function relinkRow(e, toMod) {
  const r = relinkText(e[tk], { fromMod: e._link.mod, toMod, pb: pbOf(st.value) });
  if (!r) { e._link.note = "This row isn't in the attack form, so its numbers were left as they are."; return; }
  e[tk] = r.text;
  e._link.mod = toMod;
  e._link.note = noteFor(e._link, r);
  e._link.flashes = (e._link.flashes ?? 0) + 1; // re-keys the row's box and note, so the change flashes once
}
function setAbility(e, value) {
  if (!value) return;
  if (value === 'none') { Object.assign(e._link, { ability: null, none: true, mod: null, userSet: true }); return; }
  e._link.ability = value; e._link.none = false; e._link.userSet = true;
  relinkRow(e, scoreMod(st.value, value));
}
// a linked row follows its ability score as it changes; nothing is saved until Save changes
watch(() => scoreKeys(st.value).map((k) => scoreOf(st.value, k)).join(','), () => {
  for (const e of allRows()) {
    if (!e._link?.ability) continue;
    const toMod = scoreMod(st.value, e._link.ability);
    if (toMod !== e._link.mod) relinkRow(e, toMod);
  }
});

// ---------------------------------------------------------------- rows
function removeRow(sec, i) {
  const rows = rowsOf(st.value, sec);
  const row = rows[i];
  // a row the Multiattack uses asks first; the Multiattack itself goes without a question
  const info = !isMultiattackRow(row) && pointersTo(st.value.draft, row);
  if (info) { maDrop.value = { sec, row, info }; return; }
  rows.splice(i, 1);
}
const busyRows = ref(new Set());
const busySections = ref(new Set());
const notPremium = () => {
  if (props.premium) return false;
  alert('AI re-rolls in edit mode are available to premium supporters.');
  return true;
};
async function rerollRow(sec, i) {
  if (notPremium()) return;
  const key = `${sec.id}:${i}`;
  busyRows.value.add(key);
  try {
    const rows = rowsOf(st.value, sec);
    const r = await rerollEntry(st.value.draft, { kind: sec.reroll, current: rows[i], degraded: isDegradedMode() }, (p, v) => generateGptResponse(p, v, 3));
    rows[i] = rowFromReroll(ed, r);
  } catch (e) {
    logger.error('Error re-rolling entry:', e);
    alert('Failed to re-roll this entry. Please try again.');
  } finally {
    busyRows.value.delete(key);
  }
}
async function rerollAll(sec) {
  if (notPremium()) return;
  busySections.value.add(sec.id);
  try {
    const entries = await rerollSection(st.value.draft, { kind: sec.rerollAll, degraded: isDegradedMode() }, (p, v) => generateGptResponse(p, v, 3));
    setRows(st.value, sec, rowsFromReroll(ed, entries));
  } catch (e) {
    logger.error('Error re-rolling section:', e);
    alert('Failed to re-roll this section. Please try again.');
  } finally {
    busySections.value.delete(sec.id);
  }
}

// ---------------------------------------------------------------- the Multiattack (action forms, stage 1; section 5)
const ma = computed(() => multiattackState(live.value));
const maOpen = ref(false);
const maSheet = ref(null);
const maInitial = ref(null);
const maText = ref('');
const maStartHand = ref(false);
const maDrop = ref(null); // the row waiting on "Remove it from the Multiattack too?"
const maPrefill = computed(() => inlineForPage(live.value));
function openMa(empty) {
  maSheet.value = liveSheet(st.value);
  maInitial.value = empty ? null : (ma.value.fields ?? null);
  maText.value = empty ? '' : (ma.value.text ?? '');
  maStartHand.value = !empty && ma.value.state === 'unread';
  maOpen.value = true;
}
function onMaSave({ fields, inline }) {
  applyMultiattack(st.value.draft, fields, { inline });
  maOpen.value = false;
}
function onMaSaveText({ text }) {
  setMultiattackText(st.value.draft, text);
  maOpen.value = false;
}
function onMaRemove() {
  removeMultiattack(st.value.draft);
  maOpen.value = false;
}
function onMaDropConfirm() {
  const { sec, row } = maDrop.value;
  dropPointer(st.value.draft, row);
  const list = rowsOf(st.value, sec);
  const i = list.indexOf(row); // by the row, not its place: removing the Multiattack moves the rows after it
  if (i >= 0) list.splice(i, 1);
  maDrop.value = null;
}
// a rename keeps the sentence true: a Multiattack with fields is written again (its price does not change)
const actionsSection = SECTIONS[ed].find((s) => s.id === 'Actions');
watch(() => rowsOf(st.value, actionsSection).map((e) => e.name).join('\u0000'), (now, was) => {
  if (now !== was && ma.value.state === 'fields') refreshSentences(st.value.draft);
});

// ---------------------------------------------------------------- unsaved changes, save, and the jumps
linkAttackRows();
const snapshot = editSignature(st.value);
const hasUnsavedChanges = computed(() => editSignature(st.value) !== snapshot);
function save() { emit('save', finishEdit(st.value)); }

// the balance check's jumps: armor class and hit points to their fields, the stats read off the rows to Actions. Found
// by test id inside the editor: a component's `$el` is not its input in development (a leading comment makes a fragment)
const rootEl = ref(null);
const statField = Object.fromEntries(FIELDS[ed].vitals.filter((f) => f.stat).map((f) => [f.stat, f.testid]));
function focusStat(key) {
  const id = statField[key] ?? 'section-Actions';
  const el = rootEl.value?.querySelector(`[data-testid="${id}"]`);
  if (!el) return;
  el.scrollIntoView?.({ block: 'center', behavior: 'smooth' });
  el.focus?.({ preventScroll: true });
}

defineExpose({ save, hasUnsavedChanges, focusStat });
</script>

<style scoped>
/* BOARD 1 OF THE MOCKUP (the owner, 6 December: "it doesn't look like the mockup"; the order, section 10). One column
   of lines, at most 760 px, centred where the card was, on a cream editorial surface with the system's form parts. A
   container query, not the window, decides when a line stacks. */
.sheet-editor {
  container-type: inline-size;
  box-sizing: border-box;
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
  padding: 2.8rem 3.2rem 2.4rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  background: var(--par-color-surface-card);
  border: 1px solid var(--par-color-border);
  border-radius: var(--par-radius-md);
  font-family: var(--par-font-serif);
  color: var(--par-color-text);
}
@container (max-width: 480px) { .sheet-editor { padding: 2rem 1.6rem; } }
/* the editor's gaps space the lines, so a field brings no margin of its own */
.sheet-editor :deep(.par-field) { margin: 0; }
.sheet-editor__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

/* the header: the name as the title, the kind line in italics, a burgundy rule under both */
.sheet-editor__head { display: flex; flex-direction: column; gap: 0.8rem; padding-bottom: 1.6rem; border-bottom: 2px solid var(--par-color-title); }
.sheet-editor .sheet-editor__name { width: 100%; box-sizing: border-box; height: 4.6rem; font-size: 2.8rem; font-weight: 600; color: var(--par-color-title); }
.sheet-editor__kind { display: flex; flex-wrap: wrap; gap: 0.6rem; }
.sheet-editor .sheet-editor__kind-input { flex: 1 1 12rem; min-width: 0; box-sizing: border-box; height: 3.4rem; font-style: italic; color: var(--par-color-text-secondary); }
.sheet-editor .sheet-editor__kind-input--size { flex: 0 1 11rem; }

/* armor class, hit points, speed and CR on one line; speed takes what is left; the line wraps when it cannot fit */
.sheet-editor__vitals { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 1rem 1.6rem; }
.sheet-editor__vital { flex: 0 0 auto; min-width: 0; }
/* AC is wide enough for its note on one line ("typical 21 · on typical"); a 2014 sheet's armor class and hit points
   are text lines ("17 (splint)", "110 (15d8 + 45)"); CR reads "20 (PB +6)" */
.sheet-editor__vital--2024-ac { flex-basis: 11rem; }
.sheet-editor__vital--2024-hp { flex-basis: 20rem; }
.sheet-editor__vital--2014-armor_class { flex-basis: 13rem; }
.sheet-editor__vital--2014-hit_points { flex-basis: 15rem; }
.sheet-editor__vital--2024-speed, .sheet-editor__vital--2014-speed { flex: 1 1 16rem; }
.sheet-editor__vital--2024-cr, .sheet-editor__vital--2014-challenge_rating { flex-basis: 12rem; }
.sheet-editor__vital :deep(.par-input) { width: 100%; box-sizing: border-box; }
@container (max-width: 480px) { .sheet-editor__vital { flex: 1 1 100%; } }
.sheet-editor__hp { display: flex; gap: 0.6rem; }
.sheet-editor .sheet-editor__hp-number { flex: 0 0 8rem; }
.sheet-editor .sheet-editor__hp-dice { flex: 1 1 auto; min-width: 0; }

/* the note under a field: the form hint's place and style, its tone outside the band */
.sheet-editor__fieldline { font-style: italic; }
.sheet-editor__fieldline--off { color: var(--par-color-verdict-off-text); font-weight: 600; }
.sheet-editor__fieldline--far { color: var(--par-color-verdict-far-text); font-weight: 600; }
.sheet-editor__term { padding: 0; background: none; border: 0; font: inherit; color: inherit; cursor: help; text-decoration: underline dotted; text-underline-offset: 0.3rem; }

.sheet-editor__finding { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem 0.8rem; margin: 0; }
.sheet-editor__finding-msg { margin: 0; padding: 0.3rem 0.6rem; border-radius: var(--par-radius-sm); background: var(--par-color-verdict-off-bg); color: var(--par-color-verdict-off-text); font-size: 1.4rem; }

/* the six scores in a tinted panel */
.sheet-editor__scores { margin: 0; padding: 1.2rem; border: 0; min-width: 0; border-radius: var(--par-radius-md); background: var(--par-color-callout-bg-light); }
.sheet-editor__score-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 0.8rem; }
@container (max-width: 480px) { .sheet-editor__score-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.sheet-editor__score { display: flex; flex-direction: column; align-items: center; gap: 0.4rem; min-width: 0; }
.sheet-editor__score-name {
  font-family: var(--par-font-sans); font-size: 11px; font-weight: 500; letter-spacing: 0.12em;
  text-transform: uppercase; color: var(--par-color-action-primary);
}
.sheet-editor .sheet-editor__score-input { width: 100%; box-sizing: border-box; text-align: center; }
.sheet-editor__score-note, .sheet-editor__score-foot { font-family: var(--par-font-sans); font-size: 12px; color: var(--par-color-text-secondary); }
.sheet-editor__score-note { text-align: center; }
.sheet-editor__score-foot { margin: 0.8rem 0 0; }

/* the detail lines, two across (one on a phone) */
.sheet-editor__details { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem 1.6rem; }
@container (max-width: 480px) { .sheet-editor__details { grid-template-columns: 1fr; } }

/* a section: the system's small label as its heading, a divider above each row */
.sheet-editor__section { display: flex; flex-direction: column; gap: 0.6rem; }
.sheet-editor__section-head { display: flex; align-items: center; justify-content: space-between; gap: 0.8rem; }
.sheet-editor__section-title {
  margin: 0; font-family: var(--par-font-sans); font-size: 11px; font-weight: 600; letter-spacing: 0.18em;
  text-transform: uppercase; color: var(--par-color-title);
}
.sheet-editor__section-title:focus { outline: 2px solid var(--par-color-action-primary); outline-offset: 2px; }
.sheet-editor__note { margin: 0; font-family: var(--par-font-sans); font-size: 13px; color: var(--par-color-text-secondary); }
.sheet-editor__rows { display: flex; flex-direction: column; }
.sheet-editor__row { display: flex; flex-direction: column; gap: 0.8rem; padding: 1.2rem 0; border-top: 1px solid var(--par-color-divider); }
.sheet-editor__row-bar { display: flex; align-items: center; gap: 0.8rem; }
.sheet-editor .sheet-editor__row-name { flex: 1; min-width: 0; box-sizing: border-box; height: 3.4rem; }
.sheet-editor .sheet-editor__row-btn { height: 30px; }
.sheet-editor__x { flex-shrink: 0; width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--par-color-border-strong); border-radius: var(--par-radius-sm); background: transparent; color: var(--par-color-text-secondary); cursor: pointer; }
.sheet-editor__x:hover { background: var(--par-color-action-destructive-hover); color: var(--par-color-destructive); }
.sheet-editor__row :deep(.par-textarea) { width: 100%; box-sizing: border-box; line-height: 1.5; resize: vertical; }
.sheet-editor__inline { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem 0.8rem; font-size: 1.3rem; }
.sheet-editor__inline-label { color: var(--par-color-text-secondary); }
.sheet-editor__ability { width: 10rem; }
.sheet-editor__inline-note { font-style: italic; color: var(--par-color-text-secondary); }
.sheet-editor__tags { margin: 0; font-size: 1.2rem; font-style: italic; line-height: 1.35; color: var(--par-color-text-secondary); }
.sheet-editor__adds { display: flex; flex-wrap: wrap; gap: 1rem; padding-top: 0.4rem; }
/* the system's dashed "+ Add" button, sized to its words beside the others */
.sheet-editor .sheet-editor__add { display: inline-block; width: auto; padding: 0.8rem 1.4rem; }
.sheet-editor__footer { display: flex; justify-content: flex-end; gap: 0.6rem; padding-top: 1.2rem; border-top: 1px solid var(--par-color-divider); }

/* a row whose numbers just followed its ability score flashes once (the owner, 2 December) */
.edit-flash { animation: edit-flash 1.2s ease-out; }
@keyframes edit-flash { from { background-color: var(--par-color-verdict-off-bg); } to { background-color: transparent; } }
@media (prefers-reduced-motion: reduce) { .edit-flash { animation: none; } }
</style>
