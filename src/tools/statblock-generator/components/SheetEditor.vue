<template>
  <div ref="rootEl" class="sheet-editor parchment" data-testid="sheet-editor" :data-edition="ed">
    <!-- THE LAYOUT IS BOARD 1 OF THE MOCKUP, THE LOOK IS BOARD 8 (the sheet editor report, sections 10 and 11): one column of
         lines. The header: the name as the form's title; size, type and alignment labelled, with suggestions. -->
    <!-- what a page adds to the editor (the maker's creature templates: the note, the blanks); none on the generator -->
    <component :is="extras.top" v-if="extrasOn && extras.top" :draft="draft" :inert="held" />
    <header class="sheet-editor__head" data-edit-line :inert="held">
      <div class="sheet-editor__name-line">
        <!-- THE NAME WRAPS, AT ONE SIZE (Kenji, 14 December: wrap, never scale). A box that grows a line when the name
             needs one, so a long name is never cut off on a phone; still one line of text (Enter adds none). -->
        <textarea ref="nameEl" :value="draft.name" rows="1" aria-label="Name" data-testid="edit-name" class="sheet-editor__name parchment"
          spellcheck="false" @keydown.enter.prevent @input="onNameInput" />
        <component :is="extras.nameTag" v-if="extrasOn && extras.nameTag" :draft="draft" />
      </div>
      <div class="sheet-editor__kind">
        <ParField v-for="f in FIELDS[ed].kind" :key="f.key" :label="f.label" :class="['sheet-editor__kind-field', `sheet-editor__kind-field--${f.key}`]">
          <ParInput :model-value="draft[f.key]" :list="KIND_LISTS[f.key] ? `sheet-editor-${f.key}s` : undefined" :data-testid="`edit-${f.key}`"
            class="sheet-editor__kind-input" @update:model-value="(v) => (draft[f.key] = v)" />
        </ParField>
      </div>
      <!-- suggestions as the GM types, from print's closed lists; free text stays allowed -->
      <datalist v-for="(list, key) in KIND_LISTS" :id="`sheet-editor-${key}s`" :key="key">
        <option v-for="o in list" :key="o" :value="o" />
      </datalist>
    </header>

    <!-- armor class, hit points, speed and CR on one line; each balance note under its own input -->
    <div class="sheet-editor__vitals" data-edit-line :inert="held">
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
        <template v-if="f.kind === 'cr' && extrasOn && extras.crNote" #hint>
          <span class="sheet-editor__note" data-testid="cr-extra-note">{{ extras.crNote }}</span>
        </template>
        <template v-else-if="f.stat && editStat(f.stat)" #hint>
          <span :class="`sheet-editor__fieldline--${toneOf(editStat(f.stat), unflagged)}`"
            :data-testid="`field-line-${f.stat}`" :data-verdict="editStat(f.stat).verdict">
            <ParTooltip v-if="isOut(editStat(f.stat), unflagged) && reassure" :text="reassure"><button type="button" class="sheet-editor__term">{{ fieldLine(editStat(f.stat), unflagged) }}</button></ParTooltip>
            <template v-else>{{ fieldLine(editStat(f.stat), unflagged) }}</template>
          </span>
        </template>
      </ParField>
    </div>

    <!-- the speed, on its own line: walking first and always there, other modes picked and stepped (the board) -->
    <div class="sheet-editor__motion" data-edit-line :inert="held">
      <div v-for="f in FIELDS[ed].motion" :key="f.key" class="sheet-editor__chips">
        <label class="sheet-editor__label" :for="`sheet-editor-pick-${f.key}`">{{ f.label }}</label>
        <PickLine kind="speed" :model-value="draft.speed ?? ''" :edition="ed" :label="f.label" :input-id="`sheet-editor-pick-${f.key}`"
          @update:model-value="(v) => (draft.speed = v)" />
      </div>
    </div>

    <!-- hit points that do not match their dice: the two one-click fixes -->
    <div v-if="hpFinding" class="sheet-editor__finding" data-testid="hp-finding" :inert="held">
      <p class="sheet-editor__finding-msg">{{ hpFinding.message }}</p>
      <template v-if="hpFixNow">
        <ParCardButton v-if="hpFixNow.dice && hpFixNow.dice.formula !== hpFixNow.keep.formula" size="small" data-testid="fix-hp-dice"
          @click="applyHpFix(st, hpFixNow.dice)">Set dice to {{ hpFixNow.dice.formula }} ({{ hpFixNow.dice.hp }} hit points)</ParCardButton>
        <ParCardButton size="small" data-testid="fix-hp-keep" @click="applyHpFix(st, hpFixNow.keep)">Set hit points to {{ hpFixNow.keep.hp }}</ParCardButton>
      </template>
    </div>

    <!-- the six ability scores alone in a tinted panel (the owner: set apart from AC and hit points), six across (three
         on a narrow screen); each modifier, and the 2024 save, follow live -->
    <div class="sheet-editor__scores" role="group" aria-labelledby="sheet-editor-scores-title" data-edit-line :inert="held">
      <h3 id="sheet-editor-scores-title" class="sheet-editor__group-title">Ability scores</h3>
      <p class="sheet-editor__score-hint" data-testid="save-hint">Tick a save to make the creature proficient in it.</p>
      <div class="sheet-editor__score-grid">
        <div v-for="k in scoreKeys(st)" :key="k" class="sheet-editor__score">
          <span class="sheet-editor__score-name" aria-hidden="true">{{ k }}</span>
          <ParInput type="number" min="1" max="30" :model-value="scoreOf(st, k)" :data-testid="`edit-${k}`" :aria-label="k"
            class="sheet-editor__score-input" @keydown="blockSignKeys"
            @update:model-value="(v) => setScore(st, k, looseNumber(v))" @change="setScore(st, k, clampScore(scoreOf(st, k)))" />
          <span class="sheet-editor__score-note">mod <b>{{ signed(scoreMod(st, k)) }}</b></span>
          <!-- the saving throw: ticked is proficient, and the number is worked out (the board, 14 December; a checkbox
               on Kenji's note that a pill gave no sign it could be clicked); a number off the rules (a pasted one) is
               kept, ticked, and underlined dashed, and the balance check says so -->
          <ParCheckbox :model-value="!!saves[k]?.pressed" class="sheet-editor__save" :data-rules="saves[k]?.rules ? 'true' : 'false'"
            :data-testid="`save-prof-${k}`" @update:model-value="toggleSave(k)">
            <span class="sheet-editor__sr">{{ `${k} ` }}</span>save <b>{{ signed(saves[k]?.value ?? 0) }}</b>
          </ParCheckbox>
        </div>
      </div>
      <p v-if="ed === '2024'" class="sheet-editor__score-foot" data-testid="edit-initiative">Initiative <b>{{ signed(liveInitiative) }}</b> ({{ 10 + liveInitiative }})</p>
    </div>

    <!-- the detail lines, two across; an optional line the sheet has nothing in waits behind its own small button -->
    <div class="sheet-editor__details" data-edit-line :inert="held">
      <template v-for="f in detailFields" :key="f.key">
        <!-- a list of damage types or conditions as chips (the chips order): a label pointing at the slot, not ParField,
             whose <label> would wrap the chips' buttons -->
        <div v-if="chipKeys.has(f.key)" class="sheet-editor__chips" :data-testid="`chips-${f.key}`">
          <label class="sheet-editor__label" :for="`sheet-editor-chips-${f.key}`">{{ f.label }}</label>
          <ParChipInput :model-value="listItems(chipLine(draft[f.key]))" :label="f.label" :input-id="`sheet-editor-chips-${f.key}`"
            :suggestions="listSuggestions(ed, listKindOf(ed, f.key))" :slot-attrs="{ 'data-testid': `edit-${f.key}` }"
            @add="(item) => (draft[f.key] = addListItem(chipLine(draft[f.key]), item, { edition: ed, kind: listKindOf(ed, f.key) }))"
            @remove="(item) => (draft[f.key] = removeListItem(draft[f.key], item))" />
        </div>
        <div v-else-if="f.kind === 'skills' || f.kind === 'senses'" class="sheet-editor__chips sheet-editor__chips--wide">
          <label class="sheet-editor__label" :for="`sheet-editor-pick-${f.key}`">{{ f.label }}</label>
          <PickLine :kind="f.kind" :model-value="chipLine(draft[f.key]) ?? ''" :edition="ed" :label="f.label" :input-id="`sheet-editor-pick-${f.key}`"
            :scores="scoresNow()" :pb="pbOf(st)" :skills="chipLine(draft.skills) ?? ''"
            @update:model-value="(v) => (f.key === 'skills' ? setSkills(st, v) : (draft[f.key] = v))" />
        </div>
        <ParField v-else :label="f.label">
          <ParInput :model-value="draft[f.key]" :data-testid="`edit-${f.key}`" @update:model-value="(v) => (draft[f.key] = v)" />
        </ParField>
      </template>
      <div v-if="hiddenFields.length" class="sheet-editor__more">
        <ParAddNewButton v-for="f in hiddenFields" :key="f.key" class="sheet-editor__add sheet-editor__add--line"
          :data-testid="`add-line-${f.key}`" @click="addLine(f)">+ {{ f.label }}</ParAddNewButton>
      </div>
    </div>

    <!-- an arithmetic finding with no place of its own -->
    <div v-if="unplacedFindings.length" class="sheet-editor__findings" data-testid="unplaced-findings" :inert="held">
      <div v-for="u in unplacedFindings" :key="u.message" class="sheet-editor__finding">
        <p class="sheet-editor__finding-msg">{{ u.message }}</p>
        <ParCardButton v-for="x in u.fixes" :key="x.id" size="small" :data-testid="`fix-${x.id}`"
          @click="applyFindingFix(st, x.fix)">{{ x.label }}</ParCardButton>
      </div>
    </div>

    <section v-for="sec in SECTIONS[ed]" :key="sec.id" class="sheet-editor__section" data-edit-line
      :inert="(panel && panel.secId !== sec.id) || undefined">
      <div class="sheet-editor__section-head" :inert="held">
        <h3 tabindex="-1" class="sheet-editor__section-title"
          :data-testid="`section-${sec.id}`">{{ sec.id }}</h3>
        <ParCardButton v-if="ai && sec.rerollAll && (sec.generateWhenEmpty || rowsOf(st, sec).length)" variant="affirmative" size="small"
          class="sheet-editor__reroll-all" :disabled="busySections.has(sec.id)" :data-testid="`reroll-section-${sec.id}`" @click="rerollAll(sec)">
          {{ busySections.has(sec.id) ? '…' : rowsOf(st, sec).length ? 'Re-roll all' : 'Generate' }}</ParCardButton>
      </div>
      <p v-if="sec.emptyNote && !rowsOf(st, sec).length" class="sheet-editor__note" :inert="held">
        Adding legendary actions makes this creature stronger than its CR says. Add them one at a time{{ ai ? ', or generate them' : '' }}.
      </p>
      <div class="sheet-editor__rows">
      <!-- a new Multiattack opens where it will go: the top of Actions -->
      <MultiattackPanel v-if="panel?.kind === 'ma' && panel.isNew && sec.id === 'Actions'" :ref="setPanel" :sheet="panel.sheet" :initial="null"
        :ask-inline="!draft.inline" :inline-prefill="maPrefill" :text="''" @apply="onPanelApply" @cancel="closePanel" />
      <template v-for="(row, i) in rowsOf(st, sec)" :key="i">
        <!-- a row form open in place (board 9): the panel takes the row's place -->
        <MultiattackPanel v-if="panel?.kind === 'ma' && !panel.isNew && panel.row === row" :ref="setPanel" :sheet="panel.sheet"
          :initial="panel.initial" :ask-inline="!draft.inline" :inline-prefill="maPrefill" :can-remove="true" :text="panel.text"
          :start-hand="panel.startHand" @apply="onPanelApply" @cancel="closePanel" @remove="onPanelRemove" />
        <!-- the Multiattack is its sentence, Edit and ✕ -->
        <MultiattackRow v-else-if="sec.id === 'Actions' && i === ma.index" :inert="held" :state="ma.state" :text="row[tk]"
          @edit="openMa(false)" @remove="removeRow(sec, i)" />
        <!-- EVERY ROW BUT THE MULTIATTACK IS EDITED DIRECTLY (the owner, 6 December: "if we are editing we just directly
             edit"; a form opens only for a new attack). An attack a form made keeps its fields until its text is typed in;
             then the text is the truth again. -->
        <!-- a row whose declare box is open (stage 5) stays pressable for the box; its own name and text wait -->
        <div v-else class="sheet-editor__row" :class="{ 'sheet-editor__row--declaring': declaring(row) }" :inert="(held && !declaring(row)) || undefined"
          :data-testid="`row-${sec.id}-${i}`" :data-row-name="row.name" :data-state="atkState(sec, i)?.state">
          <div class="sheet-editor__row-bar" :inert="declaring(row) || undefined">
            <ParInput :model-value="row.name" :aria-label="`${sec.id} ${i + 1}: name`" :data-testid="`row-name-${sec.id}-${i}`"
              class="sheet-editor__row-name" @update:model-value="(v) => (row.name = v)" />
            <component :is="extras.rowTag" v-if="extrasOn && extras.rowTag" :draft="draft" :row="row" />
            <!-- no Re-roll on a row a form made (the owner's ruling): a click must not replace the GM's own choices -->
            <ParCardButton v-if="ai && !row.fields" variant="muted" size="small" class="sheet-editor__row-btn" :disabled="busyRows.has(`${sec.id}:${i}`)"
              :data-testid="`reroll-${sec.id}-${i}`" @click="rerollRow(sec, i)">{{ busyRows.has(`${sec.id}:${i}`) ? '…' : 'Re-roll' }}</ParCardButton>
            <!-- the icon ✕ the Multiattack row has (MultiattackRow.vue) -->
            <button type="button" class="sheet-editor__x" :aria-label="`Remove ${row.name || 'this row'}`"
              :data-testid="`row-remove-${sec.id}-${i}`" @click="removeRow(sec, i)">
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8" /></svg>
            </button>
          </div>
          <ParTextarea :key="row._link?.flashes ?? 0" :inert="declaring(row) || undefined" :model-value="row[tk]" :rows="2" :aria-label="`${sec.id} ${i + 1}: text`"
            :data-testid="`row-text-${sec.id}-${i}`" :class="{ 'edit-flash': row._link?.flashes }"
            @update:model-value="(v) => typeRowText(row, v)" />
          <component :is="extras.row" v-if="extrasOn && extras.row" :draft="draft" :row="row" :api="extrasApi" :inert="declaring(row) || undefined" />
          <!-- an attack row's ability: its numbers follow that score (Part E3) -->
          <div v-if="row._link" class="sheet-editor__inline" :inert="declaring(row) || undefined" :data-testid="`attack-link-${sec.id}-${i}`">
            <!-- a label around it names the select (ParSelect puts attributes on its wrapper, not on the select) -->
            <label class="sheet-editor__inline-label"><span class="sheet-editor__note">Built on</span>
              <ParSelect :model-value="row._link.ability ?? (row._link.none ? 'none' : '')" :options="abilityOptions(row)"
                :data-testid="`attack-ability-${sec.id}-${i}`" class="sheet-editor__ability"
                @update:model-value="(v) => setAbility(row, v)" /></label>
            <span v-if="row._link.note" :key="row._link.flashes" class="sheet-editor__inline-note edit-flash" :data-testid="`attack-note-${sec.id}-${i}`">{{ row._link.note }}</span>
          </div>
          <p v-for="f in findingsFor(sec, row)" :key="f.message" class="sheet-editor__finding sheet-editor__finding-msg"
            :data-testid="`entry-finding-${sec.id}-${i}`">{{ f.message }}
            <ParCardButton v-if="f.rule === 'damage-dice'" size="small" @click="row[tk] = fixDamageAverages(row[tk])">Set to {{ f.expected }}</ParCardButton></p>
          <!-- what the GM said a row the check can't read counts as (stage 5, board 11): the box in place of the note -->
          <DeclareBox v-if="declaring(row)" :ref="setPanel" :st="st" :section="sec" :index="i" :row="row" :place="placeOf(st, sec, row)"
            @apply="onPanelApply" @cancel="closePanel" />
          <template v-else>
            <p v-if="declaredHere(sec, row)" class="sheet-editor__tags sheet-editor__declared" :data-testid="`declared-${sec.id}-${i}`">
              {{ declaredLine(declaredHere(sec, row), rowLimit(sec, row)).lead }}<b>{{ declaredLine(declaredHere(sec, row), rowLimit(sec, row)).bold }}</b>{{ declaredLine(declaredHere(sec, row), rowLimit(sec, row)).tail }}
              <button type="button" class="sheet-editor__link" :data-testid="`declare-change-${sec.id}-${i}`" @click="openDeclare(sec, i, row)">Change</button>
              <button type="button" class="sheet-editor__link" :data-testid="`declare-stop-${sec.id}-${i}`" @click="stopDeclared(sec, i, row)">Stop counting it</button>
            </p>
            <!-- a row's part in the numbers, as a note (3 December); a row the check can't read gets one link beside it (stage 5) -->
            <p v-if="rowTags(sec, row).length" class="sheet-editor__tags" :data-testid="`row-tags-${sec.id}-${i}`">
              <template v-for="(t, ti) in rowTags(sec, row)" :key="t.kind">{{ ti ? ' ' : '' }}<span :data-tag="t.kind">{{ tagText(t).text }}</span><template
                v-if="canDeclare(t) && !declaredHere(sec, row)"> <button type="button" class="sheet-editor__link" :data-testid="`declare-${sec.id}-${i}`"
                  @click="openDeclare(sec, i, row)">Say what it counts as</button></template></template>
            </p>
          </template>
        </div>
      </template>
      <!-- a new attack or save opens where it will go: the end of its section -->
      <AttackPanel v-if="panel?.kind === 'attack' && panel.secId === sec.id" :ref="setPanel" :sheet="panel.sheet" :section="sec.id"
        :initial="panel.initial" @apply="onPanelApply" @cancel="closePanel" />
      <SavePanel v-if="panel?.kind === 'save' && panel.secId === sec.id" :ref="setPanel" :sheet="panel.sheet" :section="sec.id"
        :initial="panel.initial ?? null" @apply="onPanelApply" @cancel="closePanel" />
      <SpellPanel v-if="panel?.kind === 'spell' && panel.secId === sec.id" :ref="setPanel" :sheet="panel.sheet"
        @apply="onPanelApply" @cancel="closePanel" />
      <UseAttackPanel v-if="panel?.kind === 'use' && panel.secId === sec.id" :ref="setPanel" :sheet="panel.sheet"
        @apply="onPanelApply" @cancel="closePanel" />
      </div>
      <component :is="extras.actionsEnd" v-if="extrasOn && extras.actionsEnd && sec.id === 'Actions'" :draft="draft" :api="extrasApi" :inert="held" />
      <div class="sheet-editor__adds" :inert="held">
        <ParAddNewButton class="sheet-editor__add" :data-testid="`add-${sec.id}`" @click="rowsOf(st, sec).push(newRow(ed))">+ Add to {{ sec.id }}</ParAddNewButton>
        <ParAddNewButton v-if="isAttackSection(sec)" class="sheet-editor__add" :data-testid="`add-attack-${sec.id}`" @click="openAttack(sec)">+ Add attack</ParAddNewButton>
        <!-- Legendary Actions (the legendary actions order): a legendary action that uses an attack the monster has, or a save -->
        <ParAddNewButton v-if="sec.id === 'Legendary Actions' && useAttackChoices(live).length" class="sheet-editor__add" :data-testid="`add-use-attack-${sec.id}`"
          @click="openUseAttack(sec)">+ Use an attack</ParAddNewButton>
        <ParAddNewButton v-if="isAttackSection(sec) || sec.id === 'Legendary Actions'" class="sheet-editor__add" :data-testid="`add-save-${sec.id}`" @click="openSave(sec)">+ Add save</ParAddNewButton>
        <ParAddNewButton v-if="sec.id === 'Actions' && ma.state === 'none'" class="sheet-editor__add" data-testid="ma-add" @click="openMa(true)">+ Add multiattack</ParAddNewButton>
        <!-- a spell block is added once (the owner, 3 December): the button shows only while the sheet has none -->
        <ParAddNewButton v-if="sec.id === 'Actions' && !hasSpellBlock(live)" class="sheet-editor__add" data-testid="add-spell-Actions" @click="openSpell(sec)">+ Add spell block</ParAddNewButton>
        <ParCardButton v-if="sec.clearAll && rowsOf(st, sec).length" variant="muted" size="small" :data-testid="`clear-${sec.id}`"
          @click="setRows(st, sec, [])">Remove all {{ sec.id.toLowerCase() }}</ParCardButton>
      </div>
    </section>

    <div class="sheet-editor__footer" :inert="held">
      <ParCardButton variant="muted" class="sheet-editor__foot-btn sheet-editor__foot-btn--quiet" data-testid="cancel-edit" @click="$emit('cancel')">Cancel</ParCardButton>
      <ParCardButton variant="primary" class="sheet-editor__foot-btn" data-testid="save-edit" @click="save">Save changes</ParCardButton>
    </div>

    <ParConfirm :opened="!!maDrop" :title="maDrop ? `Remove ${maDrop.row.name}?` : ''" destructive confirm-label="Remove"
      :message="maDrop ? dropMessage(maDrop.info) : ''"
      @confirm="onMaDropConfirm" @cancel="maDrop = null" />
  </div>
</template>

<script setup>
/**
 * THE SHEET EDITOR (scripts/smoke-evidence/HANDOFF-sheet-editor-report-2026-12-06.md): the whole sheet in edit mode, one column of labelled
 * fields, the same for a 2024 sheet and a 2014 sheet. Both cards mount it in place of their body while editing; it
 * edits a copy of the sheet in the sheet's own shape (`format-2024/sheet-edit.mjs` holds the fields per edition) and
 * emits `save` with the sheet to store, or `cancel`. The live balance check goes up as `live-check` (the bar above the
 * sheet and the Balance check panel read it); a CR change goes up as `cr-change` (the page's toast).
 */
import { ref, computed, watch, nextTick, inject, onMounted, onBeforeUnmount } from 'vue';
import { ParField, ParInput, ParSelect, ParTextarea, ParCardButton, ParAddNewButton, ParChipInput, ParTooltip, ParConfirm, ParCheckbox } from '@/parchment';
import { logger } from '@/util/logger.mjs';
import { generateGptResponse, isDegradedMode } from '@/util/ai-client.mjs';
import { rerollEntry, rerollSection } from '../format-2024/generate.mjs';
import { balanceCheck } from '../format-2024/balance-check.mjs';
import { inferAbilities, relinkText, fixDamageAverages, clampScore, ABILITIES, holdFloor, floorLeading, blockSignKeys } from '../format-2024/edit-help.mjs';
import { modOf } from '../format-2024/row-numbers.mjs';
import { SIZES, TYPES, ALIGNMENTS } from '../reskin/facts.mjs';
import { FIELDS, SECTIONS, shownAtOpen, LIST_FIELDS, listKindOf, listSuggestions, isChipLine, listItems, addListItem, removeListItem, openEdit, finishEdit, liveSheet, editSignature, rowsOf, setRows, textKey, newRow, rowFromReroll, rowsFromReroll,
  scoreKeys, scoreOf, setScore, scoreMod, pbOf, placeOf, hasSpellcasting, crOptions, crValue, changeCr, hpFix, applyHpFix, findingFixes, applyFindingFix, saveOf, setSaveProficient, setSkills, scoreNow } from '../format-2024/sheet-edit.mjs';
import { multiattackState, applyMultiattack, previewMultiattack, removeMultiattack, refreshSentences, pointersTo, dropPointer, isMultiattackRow, setMultiattackText } from '../format-2024/multiattack-edit.mjs';
import { inlineForPage, rowsOfSheet, ensureRowIds } from '../format-2024/row-fields.mjs';
import { isOut, toneOf, fieldLine, tagText, tagsAt, canDeclare, declaredLine } from './balance-words.mjs';
import DeclareBox from './DeclareBox.vue';
import { storedDeclaration, limitOf, applyDeclared, removeDeclared } from '../format-2024/declare-edit.mjs';
import MultiattackRow from './MultiattackRow.vue';
import MultiattackPanel from './MultiattackPanel.vue';
import AttackPanel from './AttackPanel.vue';
import SavePanel from './SavePanel.vue';
import { applySave } from '../format-2024/save-edit.mjs';
import SpellPanel from './SpellPanel.vue';
import PickLine from './PickLine.vue';
import UseAttackPanel from './UseAttackPanel.vue';
import { useAttackChoices, applyLegendary, LEGENDARY } from '../format-2024/legendary-edit.mjs';
import { applySpellBlock, hasSpellBlock, SPELL_ROW } from '../format-2024/spell-edit.mjs';
import { attackStates, applyAttack, setAttackText, newAttackFields, applyMultiattackWithQuick, ATTACK_SECTIONS } from '../format-2024/attack-edit.mjs';

const props = defineProps({
  /** the saved sheet, in its own shape; the editor works on a copy */
  monster: { type: Object, required: true },
  premium: { type: Boolean, default: false },
  /** false on a page with no AI (the maker): no Re-roll, Re-roll all or Generate */
  ai: { type: Boolean, default: true },
});
const emit = defineEmits(['save', 'cancel', 'live-check', 'cr-change']);

const st = ref(openEdit(props.monster));
const ed = st.value.edition;
const tk = textKey(ed);
const draft = computed(() => st.value.draft);
// the detail lines: what shows now (an optional line the GM added in this edit stays shown), and what waits behind a button
const added = ref(new Set());
const detailFields = computed(() => FIELDS[ed].details.filter((f) => shownAtOpen(f, st.value.open) || added.value.has(f.key)));
const hiddenFields = computed(() => FIELDS[ed].details.filter((f) => !shownAtOpen(f, st.value.open) && !added.value.has(f.key)));
async function addLine(f) {
  added.value = new Set([...added.value, f.key]);
  await nextTick();
  rootEl.value?.querySelector(`[data-testid="edit-${f.key}"]`)?.focus();
}
// the list lines shown as chips: each a list field whose line, as opened, reads and writes back to itself and holds only
// items from the field's list (any other stays a text box for this edit, as print 2014's "… and Slashing from
// Nonmagical Attacks" does)
// "None" is a 2014 sheet's empty line: no chip, and the first item added replaces it
const chipLine = (v) => (v === 'None' ? '' : v);
const chipKeys = new Set(Object.keys(LIST_FIELDS[ed]).filter((k) => isChipLine(chipLine(st.value.open[k]), listKindOf(ed, k))));
// the header's suggestions (2024 only: a 2014 sheet keeps size, type and alignment in one line)
const KIND_LISTS = ed === '2024' ? { size: SIZES, type: TYPES, alignment: ALIGNMENTS } : {};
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
// the findings with no place of their own, each with its fix buttons (a saving throw, initiative, PB, XP; the messy-block order, part 6)
const unplacedFindings = computed(() => {
  const all = editCheck.value?.arithmetic ?? [];
  const fixes = findingFixes(st.value, all);
  return all.map((x, i) => ({ ...x, fixes: fixes[i] })).filter((x) => !x.loc && x.rule !== 'hp-formula');
});
const rowTags = (sec, row) => tagsAt(editCheck.value, placeOf(st.value, sec, row));
const findingsFor = (sec, row) => {
  const at = placeOf(st.value, sec, row);
  return (editCheck.value?.arithmetic ?? []).filter((f) => f.loc?.section === at.section && f.loc?.entry === at.entry);
};
// the 2024 save and initiative as Save would store them
const live = computed(() => liveSheet(st.value));
// the save buttons under the scores: each save's number, whether it is pressed, whether it is a rules number
const saves = computed(() => Object.fromEntries(scoreKeys(st.value).map((k) => [String(k).toUpperCase(), saveOf(st.value, String(k).toUpperCase(), live.value)])));
const toggleSave = (k) => setSaveProficient(st.value, String(k).toUpperCase(), !saves.value[String(k).toUpperCase()]?.pressed);
const liveInitiative = computed(() => live.value.initiative_bonus ?? modOf(live.value.stats?.DEX ?? 10));

// ---------------------------------------------------------------- challenge rating
const crNow = computed(() => crValue(st.value));
function onCrChange(value) {
  const summary = changeCr(st.value, value);
  if (summary) emit('cr-change', summary);
}

// ---------------------------------------------------------------- an attack row's ability (Part E3; edit-help.mjs)
const allRows = () => SECTIONS[ed].flatMap((sec) => rowsOf(st.value, sec));
const scoresNow = () => Object.fromEntries(scoreKeys(st.value).map((k) => [k, Number(scoreNow(st.value, k))])); // the held score while a box is empty
function linkAttackRows() {
  const rows = allRows().filter((e) => !e.fields).map((e) => ({ id: e, text: e[tk], recorded: e.ability }));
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
// typing in a row's text: a row a form made becomes a row of text, its fields dropped (the sentence is the truth again)
function typeRowText(row, v) {
  if (row.fields && row.fields.kind !== 'multiattack') delete row.fields;
  row[tk] = v;
}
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

// ---------------------------------------------------------------- the row forms, open in place (board 9)
// scripts/smoke-evidence/HANDOFF-attack-form-report-2026-12-06.md: one panel at a time, in the row's place; the rest of the editor
// is inert while it is open; Done applies the form to this copy of the sheet; the sheet's Save applies an open form.
const ma = computed(() => multiattackState(live.value));
const maDrop = ref(null); // the row waiting on "Remove it from the Multiattack too?"
/** what removing an attack in use does: the Multiattack loses it, and a legendary action that uses it goes too */
function dropMessage(info) {
  const ma = !info.multiattack ? '' : info.empties ? 'The Multiattack uses only this attack, so the Multiattack is removed too.'
    : 'The Multiattack uses it. It will be taken out of the Multiattack, and the Multiattack\'s sentence written again.';
  const leg = !info.legendary?.length ? '' : info.legendary.length === 1 ? `The legendary action ${info.legendary[0]} uses it, and is removed too.`
    : `The legendary actions ${info.legendary.join(' and ')} use it, and are removed too.`;
  return [ma, leg].filter(Boolean).join(' ');
}
const maPrefill = computed(() => inlineForPage(live.value));
// which rows are attack rows: the reader's answer, by section and place
const attackRows = computed(() => Object.fromEntries(ATTACK_SECTIONS[ed].map((id) => [id, attackStates(live.value, id)])));
const atkState = (sec, i) => attackRows.value[sec.id]?.[i] ?? null;
const isAttackSection = (sec) => ATTACK_SECTIONS[ed].includes(sec.id);

const panel = ref(null);

// WHAT A PAGE ADDS TO THE EDITOR (the maker's creature templates, 13 December 2026; plans/HANDOFF-maker-creature-templates-order-2026-12-13.md,
// section 5). A page may provide 'sheetEditorExtras': { applies(draft), top, row, rowTag, nameTag, actionsEnd (components), crNote,
// onAdded(draft) }. Each component gets the draft (and 'api' where it acts); none is shown on a sheet 'applies' turns
// down, and the generator provides none, so it is unchanged.
const extras = inject('sheetEditorExtras', null);

// THE NAME BOX GROWS WITH THE NAME (plans/HANDOFF-maker-name-wrap-and-switch-order-2026-12-14.md, Part 1). A name is one
// line of text: a line break pasted in becomes a space. The box is sized to its content whenever the name or the box's
// width changes, so nothing of the name is hidden and no scrollbar shows.
const nameEl = ref(null);
const oneLineName = (v) => String(v ?? '').replace(/\s*[\r\n]+\s*/g, ' ');
function fitName() {
  const el = nameEl.value;
  if (!el) return;
  el.style.height = 'auto';
  el.style.height = `${el.scrollHeight + el.offsetHeight - el.clientHeight}px`;
}
function onNameInput(e) {
  const v = oneLineName(e.target.value);
  if (v !== e.target.value) e.target.value = v;
  st.value.draft.name = v;
  fitName();
}
let nameObserver = null;
// THE FONT CAN ARRIVE AFTER THE BOX IS SIZED (the audit of 14 December, 2.3): measured with the wider fallback, the box
// is a line too tall until the next keystroke. Refit when the page's fonts are ready, and whenever a font finishes
// loading (the bold face is asked for only once the name is drawn, after `ready` may already have resolved).
const fonts = typeof document !== 'undefined' ? document.fonts : null;
const refitOnFont = () => fitName();
onMounted(() => {
  fitName();
  fonts?.ready?.then(refitOnFont);
  fonts?.addEventListener?.('loadingdone', refitOnFont);
  if (typeof ResizeObserver !== 'undefined' && nameEl.value) {
    let width = nameEl.value.clientWidth;
    nameObserver = new ResizeObserver(() => { const w = nameEl.value?.clientWidth; if (w !== width) { width = w; fitName(); } });
    nameObserver.observe(nameEl.value);
  }
});
onBeforeUnmount(() => { nameObserver?.disconnect(); fonts?.removeEventListener?.('loadingdone', refitOnFont); });
watch(() => st.value?.draft?.name, () => nextTick(fitName));
const extrasOn = computed(() => !!extras && !!extras.applies?.(st.value.draft));
const sectionById = (id) => SECTIONS[ed].find((s) => s.id === id);
const rowNameInput = (secId, i) => rootEl.value?.querySelector('[data-testid="row-name-' + secId + '-' + i + '"]');
const extrasApi = {
  /** the sheet as it stands, derived numbers worked out */
  live: () => liveSheet(st.value),
  /** a new empty row at the end of a section, its name in focus */
  async addRow(secId) {
    const rows = rowsOf(st.value, sectionById(secId));
    rows.push(newRow(ed));
    extras?.onAdded?.(st.value.draft);
    await nextTick();
    const el = rowNameInput(secId, rows.length - 1);
    (el?.querySelector?.('input') ?? el)?.focus?.();
  },
  /** the Attack form for a new attack, starting from these fields */
  openAttack(secId, fields) { openAttack(sectionById(secId)); if (fields) panel.value.initial = { name: '', fields }; panel.value.fromPage = true; },
  /** the Save form for a new save, starting from this state */
  openSave(secId, initial) { openSave(sectionById(secId)); if (initial) panel.value.initial = initial; panel.value.fromPage = true; },
  /** the spell block form for an existing Spellcasting row: Done replaces that row where it stands */
  openSpellOn(row) {
    const snap = liveSheet(st.value);
    // either page shape: a 2014 template's Spellcasting row is in its actions list (the 2014 templates order)
    if (snap.sections) snap.sections.Actions = (snap.sections.Actions ?? []).filter((r) => r.id !== row.id);
    else snap.actions = (snap.actions ?? []).filter((r) => r.id !== row.id);
    panel.value = { kind: 'spell', secId: 'Actions', isNew: true, sheet: snap, row: null, replace: row, back: 'section-Actions' };
  },
};
const panelRef = ref(null);
// a function ref: a template ref inside the sections' v-for would collect into a list. One panel is open at a time; an
// unmounting panel clears it only if it is still the one held
const setPanel = (el) => { if (el) panelRef.value = el; else if (!panel.value) panelRef.value = null; };
const held = computed(() => (panel.value ? true : undefined)); // `inert` on everything but the open panel
function openMa(empty) {
  const snap = liveSheet(st.value);
  panel.value = {
    kind: 'ma', secId: 'Actions', isNew: empty, sheet: snap,
    row: empty ? null : rowsOf(st.value, actionsSection)[ma.value.index],
    initial: empty ? null : (ma.value.fields ?? null), text: empty ? '' : (ma.value.text ?? ''),
    startHand: !empty && ma.value.state === 'unread', back: empty ? 'ma-add' : 'ma-edit',
  };
}
// "+ Add attack": the Attack form opens for a new attack only; an existing attack is edited directly (the owner, 6 December)
function openAttack(sec) {
  const snap = liveSheet(st.value);
  panel.value = {
    kind: 'attack', secId: sec.id, isNew: true, sheet: snap, row: null, index: -1,
    initial: { name: '', fields: newAttackFields(snap) }, text: '', startHand: false, back: `add-attack-${sec.id}`,
  };
}
// "+ Use an attack": a new legendary action that uses one of the monster's attacks (the legendary actions order)
function openUseAttack(sec) {
  panel.value = { kind: 'use', secId: sec.id, isNew: true, sheet: liveSheet(st.value), row: null, back: `add-use-attack-${sec.id}` };
}
// "+ Add spell block": the spell block form, for a new block only (the spell block order); afterwards it is edited directly
function openSpell(sec) {
  panel.value = { kind: 'spell', secId: sec.id, isNew: true, sheet: liveSheet(st.value), row: null, back: 'add-spell-Actions' };
}
// "+ Add save": the Save form, for a new save only (scripts/smoke-evidence/HANDOFF-save-form-report-2026-12-06.md); afterwards it is edited directly
function openSave(sec) {
  panel.value = { kind: 'save', secId: sec.id, isNew: true, sheet: liveSheet(st.value), row: null, back: `add-save-${sec.id}` };
}
// "Say what it counts as" (stage 5): the declare box opens under the row, one of the editor's forms
const declaring = (row) => panel.value?.kind === 'declare' && panel.value.row === row;
const declaredHere = (sec, row) => storedDeclaration(row, placeOf(st.value, sec, row));
const rowLimit = (sec, row) => limitOf(row, placeOf(st.value, sec, row), ed);
function openDeclare(sec, i, row) {
  panel.value = { kind: 'declare', secId: sec.id, isNew: false, row, index: i, back: declaredHere(sec, row) ? `declare-change-${sec.id}-${i}` : `declare-${sec.id}-${i}` };
}
async function stopDeclared(sec, i, row) {
  removeDeclared(row);
  await nextTick();
  (rootEl.value?.querySelector(`[data-testid="declare-${sec.id}-${i}"]`) ?? rootEl.value?.querySelector(`[data-testid="row-name-${sec.id}-${i}"]`))?.focus?.();
}
async function closePanel() {
  const back = panel.value?.back;
  panel.value = null;
  await nextTick();
  const el = rootEl.value?.querySelector(`[data-testid="${back}"]`) ?? rootEl.value?.querySelector('[data-testid="section-Actions"]');
  el?.focus?.();
}
function onPanelApply(r) {
  const p = panel.value;
  if (!p) return;
  // a spell form opened on an existing Spellcasting row (the maker's template blanks) replaces that row where it stood
  const replaceAt = p.kind === 'spell' && p.replace ? rowsOf(st.value, actionsSection).indexOf(p.replace) : -1;
  if (replaceAt >= 0) rowsOf(st.value, actionsSection).splice(replaceAt, 1);
  if (p.kind === 'declare') { applyDeclared(p.row, r.value); p.back = `declare-change-${p.secId}-${p.index}`; closePanel(); return; }
  if (p.kind === 'ma') {
    if (r.mode === 'fields') applyMultiattackWithQuick(st.value.draft, r.fields, r.quick ?? [], { inline: r.inline });
    else setMultiattackText(st.value.draft, r.text);
  } else if (p.kind === 'save' && r.mode === 'fields') applySave(st.value.draft, p.secId, { name: r.name, fields: r.fields, once: r.once });
  else if (p.kind === 'use') {
    if (r.mode === 'fields') applyLegendary(st.value.draft, { name: r.name, fields: r.fields, once: r.once });
    else setAttackText(st.value.draft, LEGENDARY, null, { name: r.name, text: r.text });
  }
  else if (p.kind === 'spell') {
    if (r.mode === 'fields') applySpellBlock(st.value.draft, r.fields);
    else setAttackText(st.value.draft, 'Actions', null, { name: SPELL_ROW, text: r.text });
  }
  else if (r.mode === 'fields') applyAttack(st.value.draft, p.secId, p.row, { name: r.name, fields: r.fields });
  // an attack or a save written by hand: a row of text at the end of its section
  else setAttackText(st.value.draft, p.secId, p.row, { name: r.name, text: r.text });
  if (replaceAt >= 0) { const rows = rowsOf(st.value, actionsSection); rows.splice(replaceAt, 0, rows.pop()); }
  rewriteFieldRows();
  if (p.fromPage) extras?.onAdded?.(st.value.draft);
  closePanel();
}
function onPanelRemove() {
  const p = panel.value;
  if (!p) return;
  if (p.kind === 'ma') removeMultiattack(st.value.draft);
  else {
    const sec = SECTIONS[ed].find((x) => x.id === p.secId);
    const i = rowsOf(st.value, sec).indexOf(p.row);
    if (i >= 0) removeRow(sec, i);
  }
  panel.value = null;
}
function onMaDropConfirm() {
  const { sec, row } = maDrop.value;
  dropPointer(st.value.draft, row);
  const list = rowsOf(st.value, sec);
  const i = list.indexOf(row); // by the row, not its place: removing the Multiattack moves the rows after it
  if (i >= 0) list.splice(i, 1);
  rewriteFieldRows();
  maDrop.value = null;
}
/**
 * EVERY ROW WITH FIELDS WRITTEN AGAIN, from the live sheet (its 2014 scores and floors applied) and copied back by id:
 * after a form is applied, a rename, or a change of score or CR. The writer works the numbers out from the fields, so a
 * change and back gives the same sentence.
 */
function rewriteFieldRows() {
  const live = liveSheet(st.value);
  refreshSentences(live);
  const byId = new Map(rowsOfSheet(live).filter((r) => r.id && r.fields).map((r) => [r.id, r]));
  for (const r of rowsOfSheet(st.value.draft)) if (r.id && r.fields && byId.has(r.id)) r[tk] = byId.get(r.id)[tk];
}
const actionsSection = SECTIONS[ed].find((s) => s.id === 'Actions');
/**
 * A RENAME FOLLOWS INTO A MULTIATTACK WITH NO FIELDS (stage 6, Part C2; scripts/smoke-evidence/HANDOFF-generator-fills-fields-order-2026-12-11.md
 * section 11). Read the Multiattack on the sheet as it was before the rename; when the page reads it, the writer gives
 * its sentence back exactly, and it names a row that was renamed, the Multiattack takes those fields in the edit copy,
 * and the rewrite below writes its sentence with the new name. Otherwise nothing changes: a Multiattack the page does
 * not read, or reads but would word differently (25 recorded 2014 ones with capital attack names), keeps its sentence.
 * The Multiattack only; a legendary action that names the attack is left as it is.
 */
function followRename(wasNames) {
  const draft = st.value.draft;
  const rows = rowsOfSheet(draft);
  if (rows.length !== wasNames.length) return; // a row added or removed, not a rename
  const ma = rows.find(isMultiattackRow);
  if (!ma || ma.fields) return; // a Multiattack with fields already follows (`rewriteFieldRows`)
  const renamed = rows.map((r, i) => (r.name !== wasNames[i] ? i : -1)).filter((i) => i >= 0);
  if (!renamed.length || renamed.includes(rows.indexOf(ma))) return;
  const before = JSON.parse(JSON.stringify(draft));
  rowsOfSheet(before).forEach((r, i) => { r.name = wasNames[i]; });
  const beforeLive = liveSheet({ ...st.value, draft: before });
  const read = multiattackState(beforeLive);
  if (read.state !== 'read') return;
  let exact = false;
  try { exact = previewMultiattack(beforeLive, read.fields).text === read.text; } catch { exact = false; }
  if (!exact) return;
  // the ids the read pointed at: `multiattackState` gave them on a copy of the same rows, so a copy of the edit copy
  // given ids the same way names them; the edit copy itself is given ids only when the Multiattack takes its fields
  const withIds = ensureRowIds(JSON.parse(JSON.stringify(draft)));
  const ids = rowsOfSheet(withIds).map((r) => r.id);
  const named = new Set([...(read.fields.lines ?? []).flatMap((l) => l.rows ?? []), read.fields.replace, read.fields.also].filter(Boolean));
  if (!renamed.some((i) => named.has(ids[i]))) return;
  ensureRowIds(draft);
  applyMultiattack(draft, read.fields);
}
// a rename keeps the sentences true (the Multiattack names its attacks); its price does not change
watch(() => rowsOfSheet(st.value.draft).map((e) => e.name).join('\u0000'), (now, was) => {
  if (now === was) return;
  followRename(String(was ?? '').split('\u0000'));
  rewriteFieldRows();
});
// a score or CR change moves every attack with fields (its bonus and the damage that follows its ability)
watch(() => `${scoreKeys(st.value).map((k) => scoreOf(st.value, k)).join(',')}|${pbOf(st.value)}`, () => rewriteFieldRows());

// ---------------------------------------------------------------- unsaved changes, save, and the jumps
linkAttackRows();
const snapshot = editSignature(st.value);
const hasUnsavedChanges = computed(() => editSignature(st.value) !== snapshot || (!!panel.value && !!panelRef.value?.dirty?.()));
/** the sheet's Save: an open form is applied first; one that cannot be written yet stops the save, with focus in it */
function save() {
  if (panel.value && !panelRef.value?.tryApply()) return false;
  emit('save', finishEdit(st.value));
  return true;
}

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
/* THE SHEET EDITOR'S LOOK IS BOARD 8 OF THE MOCKUP ("The sheet editor, tightened"; the owner, 6 December: "looks much
   more crisp"; the sheet editor report, section 11). Board 1 laid it out; board 8 made the parts distinct: solid field edges, larger
   headings, the scores set apart in a tinted panel, bold numbers. Board 8's colours map to tokens:
     card edge #c9b99a → --par-color-border-strong · field edge #b8a685 → --par-color-border-deep
     field fill #F7F1E3 → --par-color-callout-bg-light (#F8F2E3) · score panel #f3ebda → --par-color-callout-bg
     score boxes and chips #FEFBF4 → --par-color-surface-card · row divider #d9cfb8 → --par-color-border-strong
     panel edge #e0d3b4 → --par-color-callout-bg-deep · burgundy #7a1f1f → --par-color-title
     lapis #2A4D70 → --par-color-action-primary · notes #555 → --par-color-text-secondary · strong notes #333 → --par-color-text
   The serif weight 700 is a real font file since 6 December (the owner loaded it for this pass; App.vue and the
   WordPress theme). A container query, not the window, decides when a line stacks. */
.sheet-editor {
  container-type: inline-size;
  box-sizing: border-box;
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
  padding: 2.8rem 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 2.2rem;
  background: var(--par-color-surface-card);
  border: 1px solid var(--par-color-border-strong);
  border-radius: var(--par-radius-md);
  box-shadow: 0 2px 6px rgba(90, 60, 30, 0.1);
  font-family: var(--par-font-serif);
  color: var(--par-color-text);
}
@container (max-width: 480px) { .sheet-editor { padding: 2rem 1.6rem; } }

/* ---- the system's form parts, tightened here only (ParInput, ParSelect, ParTextarea and ParField are unchanged) ---- */
.sheet-editor :deep(.par-field) { margin: 0; display: flex; flex-direction: column; gap: 0.5rem; min-width: 0; }
.sheet-editor :deep(.par-field__label) {
  margin: 0; font-family: var(--par-font-sans); font-size: 11px; font-weight: 600; letter-spacing: 0.12em;
  text-transform: uppercase; color: var(--par-color-action-primary);
}
.sheet-editor :deep(.par-field__hint) { margin: 0; font-family: var(--par-font-sans); font-size: 12px; font-style: normal; line-height: 1.4; color: var(--par-color-text-secondary); }
.sheet-editor :deep(.par-input),
.sheet-editor :deep(.par-select),
.sheet-editor :deep(.par-textarea) {
  box-sizing: border-box; border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md);
  background: var(--par-color-callout-bg-light); font-family: var(--par-font-serif); font-size: 15px; color: var(--par-color-text);
}
.sheet-editor :deep(.par-input), .sheet-editor :deep(.par-select) { height: 36px; padding: 0 1rem; }
.sheet-editor :deep(.par-select) { padding-right: 2.8rem; }
.sheet-editor :deep(.par-textarea) { padding: 0.8rem 1rem; line-height: 1.5; min-height: 0; } /* the rows asked for, not ParTextarea's 8rem floor */
.sheet-editor :deep(.par-input:focus), .sheet-editor :deep(.par-select:focus), .sheet-editor :deep(.par-textarea:focus) {
  border-color: var(--par-color-action-primary); outline: 2px solid var(--par-color-action-primary-hover-bg); outline-offset: 0;
}
.sheet-editor__note { margin: 0; font-family: var(--par-font-sans); font-size: 12px; line-height: 1.4; color: var(--par-color-text-secondary); }

/* ---- the header: the name as the title, size / type / alignment labelled under it, a burgundy rule ---- */
.sheet-editor__head { display: flex; flex-direction: column; gap: 1.2rem; padding-bottom: 1.8rem; border-bottom: 2px solid var(--par-color-title); }
.sheet-editor__name-line { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; }
.sheet-editor .sheet-editor__name {
  flex: 1 1 36rem; min-width: 0; width: 100%; box-sizing: border-box; display: block; margin: 0;
  min-height: 48px; padding: 6px 1rem; overflow: hidden; resize: none; overflow-wrap: anywhere;
  border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md); background: var(--par-color-callout-bg-light);
  font-family: var(--par-font-serif); font-size: 28px; line-height: 34px; font-weight: 700; color: var(--par-color-title);
}
.sheet-editor .sheet-editor__name:focus { border-color: var(--par-color-action-primary); outline: 2px solid var(--par-color-action-primary-hover-bg); outline-offset: 0; }
.sheet-editor__kind { display: flex; gap: 1rem; }
.sheet-editor__kind-field { flex: 1 1 0; }
.sheet-editor__kind-field--size { flex: 0 0 12rem; }
.sheet-editor .sheet-editor__kind-input { width: 100%; height: 34px; font-style: italic; color: var(--par-color-text-secondary); }
@container (max-width: 480px) { .sheet-editor__kind { flex-wrap: wrap; } .sheet-editor__kind-field, .sheet-editor__kind-field--size { flex: 1 1 100%; } }

/* ---- AC, hit points, speed and CR: one line on the plain card ---- */
.sheet-editor__vitals { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 1rem 1.4rem; }
.sheet-editor__vital { flex: 0 0 auto; }
/* AC is wide enough for its note on one line ("typical 21 · on typical"); a 2014 sheet's armor class and hit points
   are text lines ("17 (splint)", "110 (15d8 + 45)"); CR reads "20 (PB +6)"; speed takes the rest */
.sheet-editor__vital--2024-ac { flex-basis: 13rem; }
.sheet-editor__vital--2024-hp { flex-basis: 19rem; }
.sheet-editor__vital--2014-armor_class { flex-basis: 13rem; }
.sheet-editor__vital--2014-hit_points { flex-basis: 15rem; }
.sheet-editor__vital--2024-speed, .sheet-editor__vital--2014-speed { flex: 1 1 16rem; }
.sheet-editor__vital--2024-cr, .sheet-editor__vital--2014-challenge_rating { flex-basis: 12rem; }
.sheet-editor__vital :deep(.par-input) { width: 100%; }
@container (max-width: 480px) { .sheet-editor__vital { flex: 1 1 100%; } }
.sheet-editor__hp { display: flex; gap: 0.6rem; }
.sheet-editor .sheet-editor__hp-number { flex: 0 0 7rem; }
.sheet-editor .sheet-editor__hp-dice { flex: 1 1 auto; min-width: 0; }

/* the note under a field: upright, quiet; its tone outside the band */
.sheet-editor__fieldline--off { color: var(--par-color-verdict-off-text); font-weight: 600; }
.sheet-editor__fieldline--far { color: var(--par-color-verdict-far-text); font-weight: 600; }
.sheet-editor__term { padding: 0; background: none; border: 0; font: inherit; color: inherit; cursor: help; text-decoration: underline dotted; text-underline-offset: 0.3rem; }

.sheet-editor__findings { display: flex; flex-direction: column; gap: 0.6rem; }
.sheet-editor__finding { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem 0.8rem; margin: 0; }
.sheet-editor__finding-msg { margin: 0; padding: 0.3rem 0.6rem; border-radius: var(--par-radius-sm); background: var(--par-color-verdict-off-bg); color: var(--par-color-verdict-off-text); font-family: var(--par-font-sans); font-size: 13px; }

/* ---- the ability scores, alone in a tinted panel under their own heading ---- */
.sheet-editor__scores {
  padding: 1.6rem; min-width: 0; display: flex; flex-direction: column; gap: 1.4rem;
  border: 1px solid var(--par-color-callout-bg-deep); border-radius: var(--par-radius-md); background: var(--par-color-callout-bg);
}
.sheet-editor__group-title { margin: 0; font-family: var(--par-font-serif); font-size: 18px; font-weight: 700; font-variant: small-caps; letter-spacing: 0.04em; color: var(--par-color-title); }
.sheet-editor__score-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 1rem; }
@container (max-width: 480px) { .sheet-editor__score-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.sheet-editor__score { display: flex; flex-direction: column; align-items: center; gap: 0.5rem; min-width: 0; }
.sheet-editor__score-name {
  font-family: var(--par-font-sans); font-size: 12px; font-weight: 700; letter-spacing: 0.12em;
  text-transform: uppercase; color: var(--par-color-action-primary);
}
.sheet-editor .sheet-editor__score-input { width: 100%; height: 44px; padding: 0 0.4rem; text-align: center; font-size: 20px; font-weight: 600; background: var(--par-color-surface-card); }
.sheet-editor__score-note, .sheet-editor__score-foot { font-family: var(--par-font-sans); font-size: 13.5px; line-height: 1.45; color: var(--par-color-text); }
.sheet-editor__score-note { text-align: center; }
.sheet-editor__score-note b, .sheet-editor__score-foot b { font-weight: 700; }
.sheet-editor__score-foot { margin: 0; }

/* ---- the detail lines, two across (one on a phone); an empty optional line waits behind a small button ---- */
.sheet-editor__details { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.2rem 1.6rem; }
@container (max-width: 480px) { .sheet-editor__details { grid-template-columns: 1fr; } }
.sheet-editor__details :deep(.par-input) { width: 100%; }
.sheet-editor__more { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 0.8rem; }
/* a chip field: the field family's label, and board 8's chip box (its chips on cream with a tan edge) */
.sheet-editor__chips { display: flex; flex-direction: column; gap: 0.5rem; min-width: 0; }
.sheet-editor__label {
  font-family: var(--par-font-sans); font-size: 11px; font-weight: 600; letter-spacing: 0.12em;
  text-transform: uppercase; color: var(--par-color-action-primary);
}
.sheet-editor :deep(.par-chip-input) { min-height: 36px; border: 1px solid var(--par-color-border-deep); background: var(--par-color-callout-bg-light); }
.sheet-editor :deep(.par-chip-input:focus-within) { border-color: var(--par-color-action-primary); }
/* a picked line (skills, senses, speed: the board of 14 December) takes the whole width its chips need */
.sheet-editor__chips--wide { grid-column: 1 / -1; }
.sheet-editor :deep(.par-pick-input) { border: 1px solid var(--par-color-border-deep); background: var(--par-color-callout-bg-light); }
.sheet-editor :deep(.par-pick-input:focus-within) { border-color: var(--par-color-action-primary); }
.sheet-editor__motion { display: flex; flex-direction: column; gap: 0.5rem; }
/* the saving throw under each score: the design system's checkbox, its label the save; a number off the rules is
   underlined dashed */
.sheet-editor__save { min-height: 28px; font-size: 13.5px; white-space: nowrap; }
.sheet-editor__save b { font-weight: 700; }
.sheet-editor__save[data-rules='false'] b { text-decoration: underline dashed var(--par-color-verdict-off-text); text-underline-offset: 3px; }
.sheet-editor__score-hint { margin: -0.6rem 0 0; font-family: var(--par-font-sans); font-size: 12px; color: var(--par-color-text-secondary); }
@container (max-width: 480px) { .sheet-editor__save { min-height: 40px; font-size: 14px; } }
.sheet-editor__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

/* ---- a section: a serif small-caps heading over a rule; a divider between rows, none above the first ---- */
.sheet-editor__section { display: flex; flex-direction: column; gap: 0.6rem; }
.sheet-editor__section-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 1.2rem; padding-bottom: 0.6rem; border-bottom: 2px solid var(--par-color-border-deep); }
.sheet-editor__section-title {
  margin: 0; font-family: var(--par-font-serif); font-size: 20px; font-weight: 700; font-variant: small-caps;
  letter-spacing: 0.04em; line-height: 1.1; color: var(--par-color-title);
}
.sheet-editor__section-title:focus { outline: 2px solid var(--par-color-action-primary); outline-offset: 2px; }
.sheet-editor__rows { display: flex; flex-direction: column; }
.sheet-editor__row { display: flex; flex-direction: column; gap: 0.8rem; padding: 1.2rem 0; border-top: 1px solid var(--par-color-border-strong); }
.sheet-editor__rows > :first-child { border-top: 0; }
.sheet-editor__row-bar { display: flex; align-items: center; gap: 0.8rem; }
/* while a row form is open the rest of the editor waits: still readable, not pressable */
.sheet-editor [inert] { opacity: 0.5; }
.sheet-editor [inert] [inert] { opacity: 1; }
.sheet-editor .sheet-editor__row-name { flex: 1; min-width: 0; height: 34px; font-size: 16px; font-weight: 600; }
.sheet-editor .sheet-editor__row-btn { height: 30px; }
/* the buttons at rest, as board 8 draws them (ParCardButton itself is unchanged): Re-roll all outlined burgundy; a row's
   Re-roll and the footer's Cancel on the deeper tan, as the ✕ beside them */
.sheet-editor .sheet-editor__reroll-all { border-color: var(--par-color-title); color: var(--par-color-title); }
.sheet-editor .sheet-editor__row-btn, .sheet-editor .sheet-editor__foot-btn--quiet { border-color: var(--par-color-border-deep); color: var(--par-color-text-secondary); }
.sheet-editor__x { flex-shrink: 0; width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--par-color-border-deep); border-radius: var(--par-radius-md); background: transparent; color: var(--par-color-text-secondary); cursor: pointer; }
.sheet-editor__x:hover { background: var(--par-color-action-destructive-hover); color: var(--par-color-destructive); }
.sheet-editor__x:focus-visible { outline: 2px solid var(--par-color-action-primary); outline-offset: 2px; }
.sheet-editor__row :deep(.par-textarea) { width: 100%; resize: vertical; }
.sheet-editor__inline { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem 0.8rem; }
.sheet-editor__inline-label { display: inline-flex; align-items: center; gap: 0.8rem; }
.sheet-editor__ability { width: 9rem; }
.sheet-editor__ability :deep(.par-select) { height: 30px; font-size: 14px; }
.sheet-editor__inline-note { font-family: var(--par-font-sans); font-size: 12px; color: var(--par-color-text-secondary); }
.sheet-editor__tags { margin: 0; font-family: var(--par-font-sans); font-size: 12px; line-height: 1.4; color: var(--par-color-text-secondary); }
/* the declared line reads a shade stronger than a note (board 11); its links and the note's link in the actions' blue */
.sheet-editor__declared { color: var(--par-color-text); }
.sheet-editor__declared b { font-weight: 700; }
.sheet-editor__link { margin-left: 0.6rem; padding: 0; border: 0; background: none; font: inherit; color: var(--par-color-action-primary); text-decoration: underline; text-underline-offset: 0.2rem; cursor: pointer; }
.sheet-editor__link:focus-visible { outline: 2px solid var(--par-color-action-primary); outline-offset: 2px; }
/* a row with its declare box open: its name and text wait, but are not dimmed (board 11 draws them as they are) */
.sheet-editor .sheet-editor__row--declaring [inert] { opacity: 1; }
.sheet-editor__adds { display: flex; flex-wrap: wrap; gap: 1rem; padding-top: 0.4rem; }
/* the system's dashed "+ Add" button, sized to its words beside the others */
.sheet-editor .sheet-editor__add { display: inline-flex; align-items: center; width: auto; height: 34px; padding: 0 1.2rem; font-size: 13px; }
.sheet-editor .sheet-editor__add--line { height: 30px; }

.sheet-editor__footer { display: flex; justify-content: flex-end; gap: 0.8rem; padding-top: 1.6rem; border-top: 1px solid var(--par-color-border-strong); }
.sheet-editor .sheet-editor__foot-btn { height: 36px; }

/* a row whose numbers just followed its ability score flashes once (the owner, 2 December) */
.edit-flash { animation: edit-flash 1.2s ease-out; }
@keyframes edit-flash { from { background-color: var(--par-color-verdict-off-bg); } to { background-color: transparent; } }
@media (prefers-reduced-motion: reduce) { .edit-flash { animation: none; } }
</style>
