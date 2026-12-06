<template>
  <div ref="containerRef" :style="widthStyle" :class="`sb24-container ${effectiveColumns}${tightGrid ? ' sb24--tight' : ''}`">
    <div v-if="loading" class="sb24-card">
      <Statblock2024Skeleton :chassis="chassisPreview" />
    </div>

    <!-- No role chip here — the card stays canonical (owner call, 2026-07-18);
         the auto-picked role surfaces in the Regenerate panel instead. -->
    <template v-else-if="monster">
      <!-- spec contract: support archetypes flag their solo weakness in the UI
           (archetype-chassis-spec.json solo_warning) -->
      <p v-if="monster.archetype === 'support'" class="sb24-solo-note">
        Support monsters underperform their CR when fought alone — pair with other creatures.
      </p>
      <div class="sb24-card">
      <!-- One body for display AND edit — editing happens IN PLACE within
           the card layout (2014-card convention, owner call 2026-07-19):
           each field swaps to an input where it lives, the card never turns
           into a separate form. -->
      <header class="sb24-header">
        <h2 v-if="!isEditing" class="sb24-name">{{ monster.name }}</h2>
        <input v-else v-model="edited.name" class="sb24-edit__input sb24-edit__input--name" aria-label="Name" />
        <p v-if="!isEditing" class="sb24-subtitle">{{ subtitle }}</p>
        <p v-else class="sb24-subtitle sb24-edit__subtitle">
          <input v-model="edited.size" class="sb24-edit__input sb24-edit__input--short" aria-label="Size" placeholder="Size" />
          <input v-model="edited.type" class="sb24-edit__input sb24-edit__input--short" aria-label="Type" placeholder="Type" />
          <input v-model="edited.alignment" class="sb24-edit__input sb24-edit__input--short" aria-label="Alignment" placeholder="Alignment" />
        </p>
      </header>

      <div class="sb24-body" :class="{ 'sb24-body--editing': isEditing }"
        :data-testid="isEditing ? 'sb24-edit-form' : undefined">
        <div class="sb24-vitals">
          <p class="sb24-line sb24-line--split">
            <!-- {{ ' ' }} defeats Vue's whitespace condensing between the
                 label element and the value (same trick as the entries). -->
            <span><strong>{{ L.ac }}</strong>{{ ' ' }}<template v-if="!isEditing">{{ monster.ac }}</template>
              <span v-else class="sb24-edit__field">
              <input ref="acInput" v-model.number="edited.ac" type="number" :min="FLOOR.ac"
                class="sb24-edit__input sb24-edit__input--num" data-testid="edit-ac" aria-label="Armor Class"
                @keydown="blockSignKeys" @change="edited.ac = holdFloor(edited.ac, FLOOR.ac)" />
              <span v-if="editStat('ac')" class="sb24-edit__fieldline" :class="`sb24-edit__fieldline--${toneOf(editStat('ac'), !!editCheck?.unflagged)}`"
                :data-testid="`field-line-ac`" :data-verdict="editStat('ac').verdict"><ParTooltip v-if="isOut(editStat('ac'), !!editCheck?.unflagged) && reassure" :text="reassure"><button type="button" class="sb24-edit__fieldline-term">{{ fieldLine(editStat('ac'), !!editCheck?.unflagged) }}</button></ParTooltip><template v-else>{{ fieldLine(editStat('ac'), !!editCheck?.unflagged) }}</template></span></span>
            </span>
            <span><strong>{{ L.initiative }}</strong> {{ signed(displayInitiativeBonus) }} ({{ 10 + displayInitiativeBonus }})</span>
          </p>
          <p class="sb24-line"><strong>{{ L.hp }}</strong>{{ ' ' }}<template v-if="!isEditing">{{ monster.hp }}<template v-if="monster.hp_formula"> ({{ monster.hp_formula }})</template></template>
            <span v-else class="sb24-edit__field">
              <span class="sb24-edit__field-row">
              <input ref="hpInput" v-model.number="edited.hp" type="number" :min="FLOOR.hp"
                class="sb24-edit__input sb24-edit__input--num" data-testid="edit-hp" aria-label="Hit Points"
                @keydown="blockSignKeys" @change="edited.hp = holdFloor(edited.hp, FLOOR.hp)" />
              (<input v-model="edited.hp_formula" class="sb24-edit__input sb24-edit__input--short" aria-label="HP formula" />)
              </span>
              <span v-if="editStat('hp')" class="sb24-edit__fieldline" :class="`sb24-edit__fieldline--${toneOf(editStat('hp'), !!editCheck?.unflagged)}`"
                :data-testid="`field-line-hp`" :data-verdict="editStat('hp').verdict"><ParTooltip v-if="isOut(editStat('hp'), !!editCheck?.unflagged) && reassure" :text="reassure"><button type="button" class="sb24-edit__fieldline-term">{{ fieldLine(editStat('hp'), !!editCheck?.unflagged) }}</button></ParTooltip><template v-else>{{ fieldLine(editStat('hp'), !!editCheck?.unflagged) }}</template></span>
            </span>
          </p>
          <div v-if="isEditing && hpFinding" class="sb24-edit__inline" data-testid="hp-finding">
            <p class="sb24-edit__inline-msg">{{ hpFinding.message }}</p>
            <template v-if="hpFix">
              <button v-if="hpFix.dice && hpFix.dice.formula !== hpFix.keep.formula" type="button" class="sb24-edit__btn"
                data-testid="fix-hp-dice" @click="applyHp(hpFix.dice)">Set dice to {{ hpFix.dice.formula }} ({{ hpFix.dice.hp }} hit points)</button>
              <button type="button" class="sb24-edit__btn" data-testid="fix-hp-keep" @click="applyHp(hpFix.keep)">Set hit points to {{ hpFix.keep.hp }}</button>
            </template>
          </div>
          <p class="sb24-line" v-if="isEditing || monster.speed"><strong>{{ L.speed }}</strong>{{ ' ' }}<template v-if="!isEditing">{{ monster.speed }}</template>
            <input v-else v-model="edited.speed" class="sb24-edit__input sb24-edit__input--line" aria-label="Speed" />
          </p>
        </div>

        <!-- Official 2024 3-column ability grid: STR/INT · DEX/WIS · CON/CHA,
             each cell ABBR · score · MOD · SAVE with tinted mod/save columns.
             In edit mode the SCORE cell becomes an input in place; MOD and
             SAVE recompute live (saves preserve recorded proficiency). -->
        <div class="sb24-abilities">
          <div class="sb24-ability-col" v-for="(col, i) in abilityColumns" :key="i">
            <div class="sb24-ability-cell sb24-ability-head">
              <span></span><span></span><span>{{ L.mod }}</span><span>{{ L.save }}</span>
            </div>
            <div class="sb24-ability-cell" v-for="stat in col" :key="stat">
              <span class="sb24-ability-abbr">{{ L.abilities[stat] ?? stat }}</span>
              <span v-if="!isEditing" class="sb24-ability-score">{{ monster.stats[stat] }}</span>
              <input v-else v-model.number="edited.stats[stat]" type="number" min="1" max="30"
                class="sb24-edit__input sb24-edit__input--score" :data-testid="`edit-${stat}`" :aria-label="stat"
                @keydown="blockSignKeys" @change="edited.stats[stat] = clampScore(edited.stats[stat])" />
              <span class="sb24-ability-mod">{{ signed(modOf(displayStat(stat))) }}</span>
              <span class="sb24-ability-save">{{ signed(displaySave(stat)) }}</span>
            </div>
          </div>
        </div>

        <div class="sb24-details">
          <template v-if="!isEditing">
            <p class="sb24-line" v-for="[label, value] in detailLines" :key="label">
              <strong>{{ label }}</strong> {{ value }}
            </p>
            <p class="sb24-line"><strong>{{ L.cr }}</strong> {{ crText }}</p>
          </template>
          <template v-else>
            <!-- All detail lines show while editing so absent ones can be
                 filled in; empty lines drop back out on save. -->
            <p class="sb24-line" v-for="[field, label] in DETAIL_FIELDS" :key="field">
              <strong>{{ label }}</strong>
              <input v-model="edited[field]" class="sb24-edit__input sb24-edit__input--line" :aria-label="label" />
            </p>
            <!-- CR while editing (3 December): a new CR moves proficiency, XP, proficient saves, skills, attack bonuses and
                 save DCs (format-2024/cr-change.mjs), never hit points, armor class or damage; the page says what moved -->
            <p class="sb24-line"><strong>{{ L.cr }}</strong>{{ ' ' }}
              <select class="sb24-edit__input sb24-edit__input--cr" :value="crKeyOf(edited.cr_str ?? edited.cr)" data-testid="edit-cr" aria-label="Challenge rating"
                @change="onCrChange($event.target.value)">
                <option v-for="k in CR_KEYS" :key="k" :value="k">{{ k }} ({{ xpAt(k).toLocaleString('en-US') }} XP)</option>
              </select>
              <span class="sb24-edit__note" data-testid="edit-pb">{{ L.pb }} {{ signed(edited.pb ?? 2) }}</span>
            </p>
          </template>
        </div>

        <!-- the hint list is retired (3 December): each stat's line sits beside its field or on the Actions section. An
             arithmetic finding with no place of its own still shows, here. -->
        <div v-if="isEditing && unplacedFindings.length" class="sb24-edit__hints" data-testid="unplaced-findings">
          <p v-for="f in unplacedFindings" :key="f" class="sb24-edit__hint">{{ f }}</p>
        </div>

        <section v-for="section in visibleSections" :key="section.name" class="sb24-section">
          <template v-if="!isEditing">
            <!-- Header + preamble + FIRST entry share a break-inside: avoid
                 wrapper so a section title is never orphaned at the bottom of
                 a column (break-after: avoid is not honored cross-browser in
                 multicol). Remaining entries flow freely. -->
            <div class="sb24-section-head">
              <h3 class="sb24-section-title">{{ L.sections[section.name] ?? section.name }}</h3>
              <p
                v-if="section.name === 'Legendary Actions' && monster.legendary_uses"
                class="sb24-entry"
              >
                <em>{{ L.legendaryUses.replace('{n}', String(monster.legendary_uses)) }}</em>
              </p>
              <!-- The explicit {{ ' ' }} defeats Vue's whitespace condensing,
                   which otherwise glues the name to the text ("Amphibious.The…") -->
              <p v-if="section.entries[0]" class="sb24-entry">
                <strong><em>{{ nameWithStop(section.entries[0].name) }}</em></strong>{{ ' ' }}<span v-html="formatText(section.entries[0].text)"></span>
              </p>
            </div>
            <p v-for="entry in section.entries.slice(1)" :key="entry.name" class="sb24-entry">
              <strong><em>{{ nameWithStop(entry.name) }}</em></strong>{{ ' ' }}<span v-html="formatText(entry.text)"></span>
            </p>
          </template>
          <template v-else>
            <div class="sb24-edit__section-head">
              <h3 class="sb24-section-title">{{ L.sections[section.name] ?? section.name }}</h3>
              <button v-if="SECTION_REROLL_KIND[section.name] && edited.sections[section.name].length"
                class="sb24-edit__btn" :disabled="rerollingSections.has(section.name)"
                @click="rerollSectionAt(section.name)" :data-testid="`reroll-section-${section.name}`">
                {{ rerollingSections.has(section.name) ? '…' : 'Re-roll all' }}
              </button>
            </div>
            <!-- the stats read off the action rows, on the section that feeds them (3 December) -->
            <div v-if="section.name === 'Actions'" ref="actionsLine" tabindex="-1" class="sb24-edit__actions-line" data-testid="actions-line">
              <template v-if="actionsHaveRows">
                <p v-for="st in actionStats" :key="st.key" class="sb24-edit__actions-stat" :class="`sb24-edit__fieldline--${toneOf(st, !!editCheck?.unflagged)}`"
                  :data-testid="`actions-line-${st.key}`" :data-verdict="st.verdict">
                  {{ st.label }} {{ st.value == null ? '' : show(st, st.value) }} · {{ fieldLine(st, !!editCheck?.unflagged) }}
                </p>
                <p v-if="actionStats.some((st) => st.spellsNotCounted)" class="sb24-edit__actions-rounds" data-testid="actions-line-caveat">{{ SPELLS_NOT_COUNTED }}</p>
                <p v-if="damageRounds" class="sb24-edit__actions-rounds" data-testid="actions-line-sum">{{ damageRounds }}</p>
              </template>
              <p v-else class="sb24-edit__actions-stat sb24-edit__fieldline--neutral">Attack bonus, save DC and damage: not enough info yet</p>
            </div>
            <template v-for="(entry, i) in edited.sections[section.name]" :key="i">
            <!-- THE MULTIATTACK (action forms, stage 1): its sentence with Edit when a form wrote it or the reader reads it -->
            <MultiattackRow v-if="maShown(section.name, i)" :state="ma.state" :text="entry.text"
              @edit="openMa(false)" @remove="removeEntry(section.name, i)" @hand-edit="maHand = true" />
            <div v-else class="sb24-edit__entry">
              <div class="sb24-edit__entry-bar">
                <input v-model="entry.name" class="sb24-edit__input sb24-edit__input--entry-name" />
                <button class="sb24-edit__btn" :disabled="rerollingKeys.has(`${section.name}:${i}`)"
                  @click="rerollEntryAt(section.name, i)" :data-testid="`reroll-${section.name}-${i}`">
                  {{ rerollingKeys.has(`${section.name}:${i}`) ? '…' : 'Re-roll' }}
                </button>
                <button class="sb24-edit__btn sb24-edit__btn--danger" @click="removeEntry(section.name, i)">✕</button>
              </div>
              <textarea v-model="entry.text" :key="entry._link?.flashes ?? 0" class="sb24-edit__textarea"
                :class="{ 'edit-flash': entry._link?.flashes }" rows="3"></textarea>
              <div v-if="entry._link" class="sb24-edit__inline sb24-edit__attack" :data-testid="`attack-link-${section.name}-${i}`">
                <label class="sb24-edit__inline-label">Built on
                  <select class="sb24-edit__select" :value="entry._link.ability ?? (entry._link.none ? 'none' : '')"
                    :data-testid="`attack-ability-${section.name}-${i}`" @change="setAbility(entry, $event.target.value)">
                    <option v-if="!entry._link.ability && !entry._link.none" value="" disabled>pick one</option>
                    <option v-for="a in ABILITIES" :key="a" :value="a">{{ a }}</option>
                    <option value="none">none</option>
                  </select>
                </label>
                <span v-if="entry._link.note" :key="entry._link.flashes" class="sb24-edit__inline-note edit-flash" :data-testid="`attack-note-${section.name}-${i}`">{{ entry._link.note }}</span>
              </div>
              <p v-for="f in findingsFor(section.name, entry)" :key="f.message" class="sb24-edit__inline sb24-edit__inline-msg"
                :data-testid="`entry-finding-${section.name}-${i}`">{{ f.message }}
                <button v-if="f.rule === 'damage-dice'" type="button" class="sb24-edit__btn" @click="entry.text = fixDamageAverages(entry.text)">Set to {{ f.expected }}</button></p>
              <p v-if="rowTags(section.name, entry).length" class="sb24-edit__tags" :data-testid="`row-tags-${section.name}-${i}`">
                <template v-for="(t, ti) in rowTags(section.name, entry)" :key="t.kind">{{ ti ? ' ' : '' }}<span class="sb24-edit__tag" :data-tag="t.kind">{{ tagText(t).text }}</span></template>
              </p>
              <button v-if="section.name === 'Actions' && i === ma.index" type="button" class="sb24-edit__btn" data-testid="ma-build" @click="openMa(ma.state === 'unread')">
                {{ ma.state === 'unread' ? 'Build with the form' : 'Back to the form' }}</button>
            </div>
            </template>
            <button class="sb24-edit__btn sb24-edit__add" @click="addEntry(section.name)">+ Add to {{ section.name }}</button>
            <button v-if="section.name === 'Actions' && ma.state === 'none'" type="button" class="sb24-edit__btn sb24-edit__add" data-testid="ma-add" @click="openMa(true)">+ Add multiattack</button>
          </template>
        </section>
      </div>

      <!-- Footer bar lives inside the card like Statblock.vue's. Same events
           so the surrounding chrome doesn't care which card is mounted. -->
      <div v-if="isEditing" class="card-footer-bar sb24-footer">
        <div class="card-footer-bar__actions">
          <CardFooterAction data-testid="save-edit" @click="saveEdit">
            <template #icon>💾</template>
            Save changes
          </CardFooterAction>
          <CardFooterAction @click="cancelEdit">
            <template #icon>↩️</template>
            Cancel
          </CardFooterAction>
        </div>
      </div>
      <div v-else-if="!readonly" class="card-footer-bar sb24-footer">
      <div class="card-footer-bar__actions">
        <!-- Edit, Use in encounter and Export moved to the sheet bar above the card (Release 1, Part C; the owner's
             mockup keeps only these four here). The card still owns its edit state; the bar calls `startEdit`. -->
        <CardFooterAction @click="$emit('move-to-folder')">
          <template #icon>📁</template>
          Move to folder
        </CardFooterAction>
        <CardFooterAction @click="$emit('create-npc')">
          <template #icon>👤</template>
          Create NPC
        </CardFooterAction>
        <CardFooterAction @click="$emit('toggle-regenerate')">
          <template #icon>🔄</template>
          Regenerate
        </CardFooterAction>
      </div>
      <CardFooterAction @click="$emit('delete')" variant="danger" data-testid="delete-statblock">
        <template #icon>🗑️</template>
        Delete
      </CardFooterAction>
      </div>
      </div>
    </template>
    <MultiattackDialog v-if="maOpen" :opened="maOpen" :sheet="maSheet" :initial="maInitial" :ask-inline="!edited?.inline"
      :inline-prefill="maPrefill" :can-remove="ma.state !== 'none'" @save="onMaSave" @cancel="maOpen = false" @remove="onMaRemove" />
    <ParConfirm :opened="!!maDrop" :title="maDrop ? `Remove ${maDrop.row.name}?` : ''" destructive confirm-label="Remove"
      :message="maDrop ? (maDrop.info.empties ? 'The Multiattack uses only this attack, so the Multiattack is removed too.' : 'The Multiattack uses it. It will be taken out of the Multiattack, and the Multiattack\'s sentence written again.') : ''"
      @confirm="onMaDropConfirm" @cancel="maDrop = null" />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, defineAsyncComponent } from 'vue';
import CardFooterAction from './CardFooterAction.vue';
import Statblock2024Skeleton from './skeletons/Statblock2024Skeleton.vue';
import { logger } from '@/util/logger.mjs';
import { labelsFor } from './statblock-labels.mjs';
import { generateGptResponse, isDegradedMode } from '@/util/ai-client.mjs';
import { rerollEntry, rerollSection } from '@/tools/statblock-generator/format-2024/generate.mjs';
import { balanceCheck } from '@/tools/statblock-generator/format-2024/balance-check.mjs';
import { changeCr2024, CR_KEYS, xpAt, crKeyOf } from '@/tools/statblock-generator/format-2024/cr-change.mjs';
import { hpFixes, inferAbilities, relinkText, fixDamageAverages, clampScore, ABILITIES, FLOOR, holdFloor, blockSignKeys } from '@/tools/statblock-generator/format-2024/edit-help.mjs';
import { ParTooltip, ParConfirm } from '@/parchment';
import { multiattackState, applyMultiattack, removeMultiattack, refreshSentences, pointersTo, dropPointer, isMultiattackRow } from '@/tools/statblock-generator/format-2024/multiattack-edit.mjs';
import { inlineForPage } from '@/tools/statblock-generator/format-2024/row-fields.mjs';
// the Multiattack form loads with edit mode, not with every tool that shows a card (action forms, stage 1)
const MultiattackRow = defineAsyncComponent(() => import('@/tools/statblock-generator/components/MultiattackRow.vue'));
const MultiattackDialog = defineAsyncComponent(() => import('@/tools/statblock-generator/components/MultiattackDialog.vue'));
import { show, isOut, toneOf, fieldLine, tagText, tagsAt, SPELLS_NOT_COUNTED, damageSum } from '@/tools/statblock-generator/components/balance-words.mjs';

// A ROW NAME THAT ENDS IN ITS OWN PUNCTUATION TAKES NO FULL STOP (forty #4, #33).
// The card hard-coded `{{ name }}.` and shipped "Who Swings?." — `render.mjs` has
// carried the guard since it was written, so the markdown was right and the card
// was wrong. One definition per surface; this is the card's.
const nameWithStop = (n) => { const s = String(n ?? '').trim(); return /[.!?]$/.test(s) ? s : `${s}.`; };
const props = defineProps({
  monster: { type: Object, default: null },
  /** which saved sheet this is (the page's folder and position): an edit copy belongs to one sheet, so if the key
   *  changes while editing, edit mode ends rather than keep one sheet's edit beside another (3 December) */
  editKey: { type: String, default: null },
  columns: { type: String, default: 'two_columns' },
  width: { type: Number, default: 850 },
  loading: { type: Boolean, default: false },
  chassisPreview: { type: Object, default: null },
  readonly: { type: Boolean, default: false },
  premium: { type: Boolean, default: false },
});
// the card's fixed labels follow the block's output language (interim i18n, 2026-10-01)
const L = computed(() => labelsFor(props.monster?.language));

const emit = defineEmits([
  'update-monster', 'move-to-folder', 'use-in-encounter', 'create-npc', 'delete',
  'can-switch-columns', 'toggle-export', 'toggle-regenerate', 'live-check', 'cr-change',
]);

const SECTION_ORDER = ['Traits', 'Actions', 'Bonus Actions', 'Reactions', 'Legendary Actions'];
const DETAIL_FIELDS = [
  ['skills', 'Skills'],
  ['vulnerabilities', 'Vulnerabilities'],
  ['resistances', 'Resistances'],
  ['immunities', 'Immunities'],
  ['gear', 'Gear'],
  ['senses', 'Senses'],
  ['languages', 'Languages'],
];

const abilityColumns = [['STR', 'INT'], ['DEX', 'WIS'], ['CON', 'CHA']];

const signed = (n) => (n >= 0 ? `+${n}` : `${n}`);
const modOf = (score) => Math.floor((score - 10) / 2);
const saveOf = (stat) => props.monster.saves?.[stat] ?? modOf(props.monster.stats[stat]);

const subtitle = computed(() => {
  const m = props.monster;
  const subtype = m.subtype ? ` (${m.subtype})` : '';
  return [`${m.size ?? ''} ${m.type ?? ''}${subtype}`.trim(), m.alignment].filter(Boolean).join(', ');
});

const initiativeBonus = computed(() =>
  props.monster.initiative_bonus ?? modOf(props.monster.stats.DEX)
);
const initiativeScore = computed(() =>
  props.monster.initiative_score ?? 10 + initiativeBonus.value
);

const detailLines = computed(() =>
  // Languages ALWAYS renders — the official 2024 empty form is "None"
  // (assembly leaves the field unset; live: a block shipped with no
  // Languages line at all). 2014's em-dash is toLegacyModel's business.
  DETAIL_FIELDS.filter(([field]) => props.monster[field] || field === 'languages')
    .map(([field, label]) => [L.value[field] ?? label, props.monster[field] || L.value.none])
);

const crText = computed(() => {
  const m = props.monster;
  const cr = m.cr_str ?? String(m.cr);
  const xp = (m.xp ?? 0).toLocaleString('en-US');
  return `${cr} (${L.value.xp} ${xp}; ${L.value.pb} ${signed(m.pb ?? 2)})`;
});

const orderedSections = computed(() =>
  SECTION_ORDER
    .map((name) => ({ name, entries: props.monster.sections?.[name] ?? [] }))
    .filter((s) => s.entries.length > 0)
);

// Edit mode shows every section (so entries can be added to empty ones);
// display mode shows only populated sections.
const visibleSections = computed(() =>
  isEditing.value
    ? SECTION_ORDER.map((name) => ({ name, entries: edited.value.sections[name] ?? [] }))
    : orderedSections.value
);

// Live values for the in-place ability grid and initiative line: while
// editing, MOD/SAVE/Initiative track the edited scores (saves preserve the
// proficiency recorded at edit-start — same math saveEdit commits).
const displayStat = (stat) =>
  isEditing.value ? (Number(edited.value.stats[stat]) || 10) : props.monster.stats[stat];
const displaySave = (stat) =>
  isEditing.value
    ? modOf(displayStat(stat)) + (proficientSaves.value.has(stat) ? (edited.value.pb ?? 2) : 0)
    : saveOf(stat);
const displayInitiativeBonus = computed(() =>
  isEditing.value ? modOf(displayStat('DEX')) : initiativeBonus.value
);

// ---------------------------------------------------------------------------
// Inline editing (owner call, 2026-07-19 — closes the read-only-v1 scope).
// Numeric edits get band HINTS from the engine, never blocks: the user may
// break the math on purpose; only the generation pipeline may not.
// ---------------------------------------------------------------------------
const STAT_KEYS = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];
const REROLL_KIND = {
  Traits: 'ability', Actions: 'action', 'Legendary Actions': 'legendary',
  'Bonus Actions': 'bonus', Reactions: 'reaction',
};
// Whole-section re-rolls (parity with the 2014 card's per-section regenerate).
const SECTION_REROLL_KIND = {
  Traits: 'abilities', Actions: 'actions', 'Legendary Actions': 'legendary',
};

const isEditing = ref(false);
const edited = ref(null);
const proficientSaves = ref(new Set());
const rerollingKeys = ref(new Set());
const rerollingSections = ref(new Set());

function startEdit() {
  const m = props.monster;
  edited.value = JSON.parse(JSON.stringify(m));
  for (const s of SECTION_ORDER) edited.value.sections[s] ??= [];
  // Record which saves are proficient so score edits recompute correctly.
  proficientSaves.value = new Set(STAT_KEYS.filter(
    (s) => (m.saves?.[s] ?? modOf(m.stats[s])) > modOf(m.stats[s])
  ));
  linkAttackRows(edited.value);
  crMemo = {};
  maHand.value = false;
  editSnapshot = editSig(edited.value);
  isEditing.value = true;
}

// UNSAVED CHANGES (3 December, scripts/smoke-evidence/HANDOFF-unsaved-edit-guard-report-2026-12-03.md): the edit copy against a snapshot taken
// when edit mode began, after the card's own working fields were added. An emptied field counts as never filled, so
// typing something and taking it out again, or a CR change and back, is not a change.
let editSnapshot = '';
// an attack row's `_link` is working state (notes, flashes, the last modifier); Save keeps only the GM's own choice of
// ability, so that is all it counts here
const sigValue = (k, x) => (k === '_link' ? (x?.userSet ? (x.ability ?? 'none') : undefined) : x === '' ? undefined : x);
const editSig = (v) => JSON.stringify(v, sigValue);
const hasUnsavedChanges = computed(() => isEditing.value && !!edited.value && editSig(edited.value) !== editSnapshot);
// THE BACKSTOP: the page guards every way out of a sheet being edited; if one is ever missed, the edit ends here
// instead of being saved onto the sheet now shown
watch(() => props.editKey, (key, was) => { if (isEditing.value && key !== was) cancelEdit(); });

// A CR CHANGE (Part C): the numbers that follow from proficiency move, the check re-judges at the new CR, and the page
// says what moved. `crMemo` holds each skill's multiple of proficiency for this edit, so changing back is exact.
let crMemo = {};
function onCrChange(key) {
  const { sheet, summary } = changeCr2024(edited.value, key, crMemo);
  edited.value = sheet;
  emit('cr-change', summary);
}

function cancelEdit() {
  isEditing.value = false;
  edited.value = null;
  maOpen.value = false;
  maDrop.value = null;
}

// THE NUMBERS SAVE DERIVES FROM THE SCORES (saves, initiative), in one place: Save writes them, and the live check reads
// a copy with them applied, so editing a score never shows a stale "save is not mod or mod+PB" while typing. The floors
// apply here too, so the live check never judges a value Save would not keep (no armor class or hit points below 1).
function deriveFromScores(m) {
  m.ac = Math.max(FLOOR.ac, Math.round(Number(m.ac) || 10));
  m.hp = Math.max(FLOOR.hp, Math.round(Number(m.hp) || 1));
  for (const s of STAT_KEYS) {
    m.stats[s] = Math.min(30, Math.max(1, Math.round(Number(m.stats[s]) || 10)));
    m.saves = m.saves ?? {};
    m.saves[s] = modOf(m.stats[s]) + (proficientSaves.value.has(s) ? (m.pb ?? 2) : 0);
  }
  m.initiative_bonus = modOf(m.stats.DEX);
  m.initiative_score = 10 + m.initiative_bonus;
  return m;
}
const liveSheet = () => deriveFromScores(JSON.parse(JSON.stringify(edited.value)));
function saveEdit() {
  const m = deriveFromScores(edited.value);
  for (const s of SECTION_ORDER) {
    m.sections[s] = (m.sections[s] ?? []).filter((e) => e.name?.trim() && e.text?.trim());
    for (const e of m.sections[s]) {
      // the user's own choice of ability is kept on the row (Part E3); an inferred one is not written
      if (e._link?.userSet) e.ability = e._link.ability ?? 'none';
      delete e._link;
    }
    if (!m.sections[s].length) delete m.sections[s];
  }
  emit('update-monster', m);
  isEditing.value = false;
  edited.value = null;
}

// ---------------------------------------------------------------- the balance check while editing (3 December)
// One live result for the whole page: the card hands it up (the strip and the full check read it) and words its own
// lines from it. The hint list it replaces sat above the form, far from the number that changed.
const editStat = (key) => editCheck.value?.stats?.find((st) => st.key === key) ?? null;
const actionStats = computed(() => ['atk', 'dc', 'dpr'].map(editStat).filter(Boolean));
const actionsHaveRows = computed(() => (edited.value?.sections?.Actions ?? []).some((e) => String(e.text ?? '').trim()));
// how damage per round was worked out, shown whenever damage is read (3 December: once, where the number is)
const damageRounds = computed(() => damageSum(editCheck.value?.damageWorking));
const reassure = computed(() => {
  const n = editCheck.value?.source?.srd;
  return n ? `SRD monsters do this too: ${n.with_outside} of ${n.scored} have a stat outside typical, and ${n.with_outside_on_target} of those read on target overall.` : '';
});
const unplacedFindings = computed(() => (editCheck.value?.arithmetic ?? []).filter((x) => !x.loc && x.rule !== 'hp-formula').map((x) => x.message));
const rowTags = (section, entry) => tagsAt(editCheck.value, { section, entry: entry.name });
// a jump from the strip or the full check: the field, or the Actions line for the stats read off the rows
const acInput = ref(null); const hpInput = ref(null); const actionsLine = ref(null);
function focusStat(key) {
  if (!isEditing.value) return;
  const el = key === 'ac' ? acInput.value : key === 'hp' ? hpInput.value : (Array.isArray(actionsLine.value) ? actionsLine.value[0] : actionsLine.value);
  if (!el) return;
  el.scrollIntoView?.({ block: 'center', behavior: 'smooth' });
  el.focus?.({ preventScroll: true });
}

// ---------------------------------------------------------------- edit mode helps (Part E; edit-help.mjs)
const editCheck = computed(() => {
  if (!isEditing.value || !edited.value) return null;
  try { return balanceCheck(liveSheet(), { edition: '2024' }); } catch { return null; }
});
watch(editCheck, (r) => emit('live-check', r), { immediate: true });
const hpFinding = computed(() => editCheck.value?.arithmetic?.find((f) => f.rule === 'hp-formula') ?? null);
const hpFix = computed(() => (hpFinding.value
  ? hpFixes({ hp: edited.value.hp, formula: edited.value.hp_formula, conMod: modOf(Number(edited.value.stats?.CON) || 10) })
  : null));
function applyHp({ hp, formula }) {
  edited.value.hp = hp;
  edited.value.hp_formula = formula;
}
const findingsFor = (section, entry) => (editCheck.value?.arithmetic ?? []).filter((f) => f.loc?.section === section && f.loc?.entry === entry.name);

const scoreMod = (ability) => modOf(clampScore(edited.value?.stats?.[ability] ?? 10));
const sheetPb = () => Number(edited.value?.pb) || 2;
function linkAttackRows(m) {
  const rows = SECTION_ORDER.flatMap((s) => (m.sections[s] ?? []).map((e) => ({ id: e, text: e.text, recorded: e.ability })));
  const hasSpellcasting = SECTION_ORDER.some((s) => (m.sections[s] ?? []).some((e) => /^Spellcasting/i.test(e.name ?? '')));
  const links = inferAbilities({ rows, scores: m.stats ?? {}, pb: Number(m.pb) || 2, hasSpellcasting });
  for (const [e, l] of links) e._link = { ability: l.ability, none: !!l.none, mod: l.ability ? modOf(Number(m.stats[l.ability]) || 10) : null, userSet: false, note: '', first: null };
}
// a short note of what moved, from the row's numbers when editing began to now: "+6 to +7, 16 to 17"
function noteFor(link, r) {
  link.first ??= { atk: r.note.atk[0], avg: r.note.avg?.[0] ?? null };
  const atk = `+${link.first.atk} to +${r.note.atk[1]}`;
  return r.note.avg ? `${atk}, ${link.first.avg} to ${r.note.avg[1]}` : atk;
}
function relinkEntry(e, toMod) {
  const r = relinkText(e.text, { fromMod: e._link.mod, toMod, pb: sheetPb() });
  if (!r) { e._link.note = "This row isn't in the attack form, so its numbers were left as they are."; return; }
  e.text = r.text;
  e._link.mod = toMod;
  e._link.note = noteFor(e._link, r);
  e._link.flashes = (e._link.flashes ?? 0) + 1; // re-keys the row's box and note, so the change flashes once
}
function setAbility(e, value) {
  if (value === 'none') { Object.assign(e._link, { ability: null, none: true, mod: null, userSet: true }); return; }
  e._link.ability = value; e._link.none = false; e._link.userSet = true;
  relinkEntry(e, scoreMod(value));
}
// a linked row follows its ability score as it changes (Part E3); nothing is saved until Save changes
watch(() => (edited.value ? STAT_KEYS.map((k) => edited.value.stats?.[k]).join(',') : null), () => {
  if (!edited.value) return;
  for (const s of SECTION_ORDER) for (const e of edited.value.sections[s] ?? []) {
    if (!e._link?.ability) continue;
    const toMod = scoreMod(e._link.ability);
    if (toMod !== e._link.mod) relinkEntry(e, toMod);
  }
});

function addEntry(section) {
  (edited.value.sections[section] ??= []).push({ name: 'New Ability', text: 'Describe it here.' });
}

function removeEntry(section, index) {
  const row = edited.value.sections[section][index];
  // a row the Multiattack uses asks first (section 6); the Multiattack itself goes without a question
  const info = !isMultiattackRow(row) && pointersTo(edited.value, row);
  if (info) { maDrop.value = { section, row, info }; return; }
  edited.value.sections[section].splice(index, 1);
  if (isMultiattackRow(row)) maHand.value = false;
}

// ---------------------------------------------------------------- the Multiattack (action forms, stage 1)
const maHand = ref(false); // a row read from the text, edited by hand instead
const maOpen = ref(false);
const maSheet = ref(null);
const maInitial = ref(null);
const maDrop = ref(null); // the row waiting on "Remove it from the Multiattack too?"
const ma = computed(() => (isEditing.value && edited.value ? multiattackState(edited.value) : { state: 'none', index: -1 }));
const maShown = (section, i) => section === 'Actions' && i === ma.value.index && (ma.value.state === 'fields' || (ma.value.state === 'read' && !maHand.value));
const maPrefill = computed(() => (edited.value ? inlineForPage(edited.value) : 'the creature'));
function openMa(empty) {
  maSheet.value = liveSheet();
  maInitial.value = empty ? null : (ma.value.fields ?? null);
  maOpen.value = true;
}
function onMaSave({ fields, inline }) {
  applyMultiattack(edited.value, fields, { inline });
  maHand.value = false;
  maOpen.value = false;
}
function onMaRemove() {
  removeMultiattack(edited.value);
  maHand.value = false;
  maOpen.value = false;
}
function onMaDropConfirm() {
  const { section, row } = maDrop.value;
  dropPointer(edited.value, row);
  const list = edited.value.sections[section];
  const i = list.indexOf(row); // by the row, not its place: removing the Multiattack moves the rows after it
  if (i >= 0) list.splice(i, 1);
  maDrop.value = null;
}
// a rename keeps the sentence true: a Multiattack with fields is written again (its price does not change)
watch(() => (isEditing.value && edited.value ? (edited.value.sections.Actions ?? []).map((e) => e.name).join('\u0000') : null), (now, was) => {
  if (now != null && was != null && now !== was && ma.value.state === 'fields') refreshSentences(edited.value);
});

async function rerollEntryAt(section, index) {
  if (!props.premium) {
    alert('AI re-rolls in edit mode are available to premium supporters.');
    return;
  }
  const key = `${section}:${index}`;
  rerollingKeys.value.add(key);
  try {
    const result = await rerollEntry(
      edited.value,
      { kind: REROLL_KIND[section], current: edited.value.sections[section][index], degraded: isDegradedMode() },
      (p, v) => generateGptResponse(p, v, 3),
    );
    // a re-rolled row keeps its provenance when the catalog held it (step 9b):
    // the template it came from and the words of the concept it binds
    edited.value.sections[section][index] = { name: result.name, text: result.description, ...(result.template ? { template: result.template, boundKeys: result.boundKeys ?? [] } : {}) };
  } catch (e) {
    logger.error('Error re-rolling entry:', e);
    alert('Failed to re-roll this entry. Please try again.');
  } finally {
    rerollingKeys.value.delete(key);
  }
}

async function rerollSectionAt(section) {
  if (!props.premium) {
    alert('AI re-rolls in edit mode are available to premium supporters.');
    return;
  }
  rerollingSections.value.add(section);
  try {
    const entries = await rerollSection(
      edited.value,
      { kind: SECTION_REROLL_KIND[section], degraded: isDegradedMode() },
      (p, v) => generateGptResponse(p, v, 3),
    );
    edited.value.sections[section] = entries.map((e) => ({ name: e.name, text: e.description }));
  } catch (e) {
    logger.error('Error re-rolling section:', e);
    alert('Failed to re-roll this section. Please try again.');
  } finally {
    rerollingSections.value.delete(section);
  }
}

// Escape HTML, then translate the SRD's minimal markdown (bold/italic
// markers, newlines) for display.
function formatText(text) {
  const escaped = String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return escaped
    .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br>');
}

// Column-switch reporting, mirroring Statblock.vue: below 700px the card
// forces one column and tells the parent to hide the toggle.
const containerRef = ref(null);
const containerWidth = ref(props.width);
let resizeObserver = null;

const effectiveColumns = computed(() =>
  containerWidth.value < 700 ? 'one_column' : props.columns
);
// Below the statblock generator's canonical 850px, two-column text columns
// get narrower than the full-size ability grid (38.2rem needs ~385px per
// column) — compress the grid instead of letting the third group wrap
// (live: embedded NPC/dungeon cards run ~750-820px containers).
const tightGrid = computed(() =>
  effectiveColumns.value === 'two_columns' && containerWidth.value < 850
);
const widthStyle = computed(() => ({ maxWidth: `${props.width}px` }));

onMounted(() => {
  if (typeof ResizeObserver !== 'undefined' && containerRef.value) {
    resizeObserver = new ResizeObserver((entries) => {
      containerWidth.value = entries[0]?.contentRect?.width ?? containerWidth.value;
      emit('can-switch-columns', containerWidth.value >= 700);
    });
    resizeObserver.observe(containerRef.value);
  }
});

onBeforeUnmount(() => {
  if (resizeObserver) resizeObserver.disconnect();
});

// the sheet bar's Edit calls this; the card keeps its own edit state (Release 1, Part C). Declared last, after
// `isEditing` and `startEdit` exist.
defineExpose({ startEdit, saveEdit, cancelEdit, isEditing, hasUnsavedChanges, focusStat });
</script>

<style scoped lang="scss">
/* Canonical 2024 textbook register — deliberately NOT parchment chrome
   (owner-approved deviation; see docs/2024-architecture.md UI decisions).
   Palette approximates the official 2025 MM card. */
.sb24-container {
  width: 100%;
  margin: 0 auto;
}

.sb24-card {
  background: #fdf9ef;
  border: 1.5px solid #d0b88a;
  border-radius: 10px;
  padding: 2rem 2.4rem 2.4rem;
  box-shadow: 0 1px 4px rgba(90, 60, 30, 0.12);
  font-family: 'Source Serif 4', Georgia, serif;
  font-size: 1.4rem;
  line-height: 1.45;
  color: #1a1712;
}

.sb24-header {
  margin-bottom: 1rem;
}

.sb24-name {
  margin: 0;
  font-size: 2.1rem;
  font-weight: 700;
  font-variant: small-caps;
  letter-spacing: 0.03em;
  color: #7a1f1f;
}

.sb24-subtitle {
  margin: 0.1rem 0 0;
  font-style: italic;
  color: #5a5347;
}

.sb24-solo-note {
  margin: -0.2rem 0 0.8rem;
  font-size: 1.2rem;
  font-style: italic;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  color: #8a8172;
}

/* Two-column mode: sections flow like the official spreads. */
.sb24-container.two_columns .sb24-body {
  column-count: 2;
  column-gap: 2.8rem;
}

/* One-column mode: the official single-column cards are narrow book-column
   strips — cap the card (and its footer/chip), not the container, so the
   parent's column-toggle width detection keeps seeing the full width. */
.sb24-container.one_column .sb24-card,
.sb24-container.one_column .sb24-solo-note {
  max-width: 44rem;
  margin-left: auto;
  margin-right: auto;
}

.sb24-container.one_column .sb24-solo-note {
  display: block;
  width: fit-content;
}


.sb24-vitals,
.sb24-abilities,
.sb24-details,
.sb24-entry,
.sb24-section-head {
  break-inside: avoid;
}

.sb24-line {
  margin: 0.15rem 0;
}

.sb24-line strong {
  color: #7a1f1f;
  font-weight: 700;
}

.sb24-line--split {
  display: flex;
  justify-content: space-between;
  gap: 1.6rem;
}

/* Ability grid: 3 groups (STR/INT · DEX/WIS · CON/CHA), 4 cells per row.
   Groups are content-sized — the tinted MOD/SAVE boxes hug the digits like
   the official cards (owner feedback) — and wrap at narrow widths. */
.sb24-abilities {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.8rem;
  margin: 1rem 0;
}

/* Cell widths sized to the digits (official-card proportions) so all three
   groups fit across even the narrow one-column card. The column gap keeps
   wide abbreviations (CON, CHA) off two-digit scores; nowrap stops prod
   themes' word-wrap: break-word from fracturing them. */
.sb24-ability-cell {
  display: grid;
  grid-template-columns: 3.2rem 2.3rem 2.9rem 2.9rem;
  column-gap: 0.3rem;
  align-items: center;
  text-align: center;
}

/* Tight mode (two-column container under 850px): the grid compresses to
   ~33rem so all three groups stay on one row in ~330px columns. */
.sb24-container.sb24--tight .sb24-abilities {
  gap: 0.4rem 0.6rem;
}

.sb24-container.sb24--tight .sb24-ability-cell {
  grid-template-columns: 2.8rem 2rem 2.6rem 2.6rem;
  column-gap: 0.2rem;
}

.sb24-ability-head {
  font-size: 0.95rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-weight: 600;
  letter-spacing: 0.05em;
  color: #8a8172;
}

.sb24-ability-abbr {
  font-weight: 700;
  font-variant: small-caps;
  text-align: left;
  padding-left: 0.4rem;
  white-space: nowrap;
}

.sb24-ability-cell:not(.sb24-ability-head) {
  border-top: 1px solid #e6dcc6;
  padding: 0.25rem 0;
}

.sb24-ability-mod {
  background: #f0e4cb;
  padding: 0.25rem 0;
}

.sb24-ability-save {
  background: #e9e5da;
  padding: 0.25rem 0;
}

.sb24-details {
  margin-bottom: 0.6rem;
}

.sb24-section {
  margin-top: 1.2rem;
}

.sb24-section-title {
  margin: 0 0 0.6rem;
  font-size: 1.5rem;
  font-weight: 700;
  font-variant: small-caps;
  letter-spacing: 0.06em;
  color: #7a1f1f;
  border-bottom: 1.5px solid #c9ab6e;
  padding-bottom: 0.2rem;
}

.sb24-entry {
  margin: 0 0 0.8rem;
}

.sb24-entry strong em {
  color: #1a1712;
}

/* Edit mode — in-place inputs inside the card layout (2014-card
   convention): fields edit where they live, the card never becomes a
   separate form, and the two-column flow stays. Textareas are fixed-height
   (rows, no auto-grow), so columns only rebalance on add/remove/re-roll,
   never mid-keystroke; break-inside keeps each entry editor whole. */
.sb24-edit__entry,
.sb24-edit__section-head,
.sb24-edit__hints {
  break-inside: avoid;
}

.sb24-edit__input,
.sb24-edit__textarea {
  font-family: inherit;
  font-size: 1.35rem;
  color: #1a1712;
  background: #fffdf7;
  border: 1px solid #ddc9a3;
  border-radius: 4px;
  padding: 0.4rem 0.6rem;
}

.sb24-edit__input--name {
  width: 100%;
  font-size: 2.1rem;
  font-weight: 700;
  font-variant: small-caps;
  letter-spacing: 0.03em;
  color: #7a1f1f;
}

.sb24-edit__subtitle {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.4rem;
}

.sb24-edit__input--num { width: 6.4rem; }
.sb24-edit__input--cr { width: auto; margin-right: 0.8rem; }
.sb24-edit__input--short { width: 12rem; }
.sb24-edit__input--line { width: 100%; max-width: 32rem; }
.sb24-edit__input--entry-name { flex: 1; font-weight: 700; min-width: 0; }
.sb24-edit__textarea { width: 100%; resize: vertical; }

/* Score input sits inside its grid cell like the display value; the score
   column widens while editing so the input fits. */
.sb24-edit__input--score {
  width: 4.6rem;
  padding: 0.2rem 0.3rem;
  text-align: center;
  justify-self: center;
}

.sb24-body--editing .sb24-ability-cell {
  grid-template-columns: 3.2rem 5.2rem 3.2rem 3.2rem;
}

.sb24-edit__note {
  font-size: 1.2rem;
  font-style: italic;
  color: #8a8172;
}

.sb24-edit__hints {
  background: #f7efdc;
  border: 1px solid #ddc9a3;
  border-radius: 4px;
  padding: 0.8rem 1rem;
  margin-bottom: 1.2rem;
}

.sb24-edit__hints-title {
  margin: 0 0 0.4rem;
  font-weight: 700;
  font-size: 1.2rem;
  color: #7a5a1f;
}

.sb24-edit__hint {
  margin: 0.15rem 0;
  font-size: 1.2rem;
  color: #7a5a1f;
}

/* Edit mode helps (Part E): a finding beside the row it is about, the hit point fixes, an attack row's ability. */
.sb24-edit__inline {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem 0.8rem;
  margin: 0.4rem 0 0.6rem;
  font-size: 1.25rem;
}
.sb24-edit__inline-msg {
  margin: 0.2rem 0;
  padding: 0.3rem 0.6rem;
  border-radius: var(--par-radius-sm);
  background: var(--par-color-verdict-off-bg);
  color: var(--par-color-verdict-off-text);
}
.sb24-edit__inline-label { display: inline-flex; align-items: center; gap: 0.4rem; color: var(--par-color-text-secondary); }
.sb24-edit__select {
  font: inherit;
  padding: 0.2rem 0.4rem;
  border: 1px solid var(--par-color-border-strong);
  border-radius: var(--par-radius-sm);
  background: var(--par-color-surface);
  color: var(--par-color-text);
}
.sb24-edit__inline-note { font-style: italic; color: var(--par-color-text-secondary); }
/* the balance check beside the fields (3 December): quiet inside the band, tinted outside, far beyond the books */
.sb24-edit__field { display: inline-flex; flex-direction: column; align-items: flex-start; vertical-align: baseline; } /* the label lines up with the input's text */
.sb24-edit__field-row { display: inline-flex; align-items: center; gap: 0.2rem; }
/* THE NOTE UNDER A FIELD (the owner, 3 December: "isn't inline info below a form field?"): the system's form hint
   (ParField's), under the input and on its left edge; an outside-the-band note keeps its tone */
.sb24-edit__fieldline { display: block; margin-top: 0.2rem; font-family: var(--par-font-serif); font-size: 1.2rem; font-style: italic; line-height: 1.35; color: var(--par-color-text-secondary); }
.sb24-edit__fieldline--quiet, .sb24-edit__fieldline--neutral { color: var(--par-color-text-secondary); }
.sb24-edit__fieldline--off { color: var(--par-color-verdict-off-text); font-weight: 600; }
.sb24-edit__fieldline--far { color: var(--par-color-verdict-far-text); font-weight: 600; }
.sb24-edit__fieldline-term { padding: 0; background: none; border: 0; font: inherit; color: inherit; cursor: help; text-decoration: underline dotted; text-underline-offset: 0.3rem; }
.sb24-edit__actions-line { break-inside: avoid; margin: 0 0 0.8rem; padding: 0.6rem 0.8rem; border-radius: var(--par-radius-sm); background: var(--par-color-surface); font-size: 1.3rem; }
.sb24-edit__actions-line:focus { outline: 2px solid var(--color-action-rest); outline-offset: 2px; }
.sb24-edit__actions-stat { margin: 0.1rem 0; }
.sb24-edit__actions-rounds { margin: 0.3rem 0 0; font-style: italic; color: var(--par-color-text-secondary); }
/* A ROW'S PART IN THE NUMBERS, as a note under the row (the owner, 3 December: the filled chips "almost look like a
   button"): plain sentences in the form hint's style, one after another; nothing on the line is pressable */
.sb24-edit__tags { margin: 0.2rem 0 0.6rem; font-family: var(--par-font-serif); font-size: 1.2rem; font-style: italic; line-height: 1.35; color: var(--par-color-text-secondary); list-style: none; }
.sb24-edit__tag { padding: 0; border: 0; background: none; font: inherit; color: inherit; }

/* a row whose numbers just followed its ability score flashes once (the owner, 2 December) */
.edit-flash { animation: edit-flash 1.2s ease-out; }
@keyframes edit-flash { from { background-color: var(--par-color-verdict-off-bg); } to { background-color: transparent; } }
textarea.edit-flash { animation-name: edit-flash-box; }
@keyframes edit-flash-box { from { background-color: var(--par-color-verdict-off-bg); } to { background-color: var(--par-color-surface); } }
@media (prefers-reduced-motion: reduce) { .edit-flash { animation: none; } }

.sb24-edit__section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.8rem;
  border-bottom: 1.5px solid #c9ab6e;
  margin-bottom: 0.6rem;
}

.sb24-edit__section-head .sb24-section-title {
  border-bottom: none;
  margin-bottom: 0;
}

.sb24-edit__entry { margin-bottom: 0.8rem; }

.sb24-edit__entry-bar {
  display: flex;
  gap: 0.6rem;
  margin-bottom: 0.4rem;
}

.sb24-edit__btn {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: 1.2rem;
  padding: 0.3rem 0.8rem;
  background: #f3e9d5;
  border: 1px solid #ddc9a3;
  border-radius: 4px;
  cursor: pointer;
}

/* ✕ delete is a fixed square (shared shape with the 2014 card's edit bars). */
.sb24-edit__btn--danger {
  color: #a03333;
  width: 3.2rem;
  padding: 0.3rem 0;
  text-align: center;
  flex-shrink: 0;
}
.sb24-edit__add { margin-top: 0.2rem; }

/* Footer bar sits inside the card (matching Statblock.vue), separated by a
   rule in the card's own palette. */
.sb24-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: 1.8rem;
  padding-top: 1.2rem;
  border-top: 1px solid #e6dcc6;
}

.card-footer-bar__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}
</style>
