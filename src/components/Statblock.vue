<template>
    <div ref="containerRef" :style="widthStyle" :class="`container ${columns}`">
        <!-- Spec contract (archetype-chassis-spec solo_warning), mirrored
             from Statblock2024: support monsters flag their solo weakness. -->
        <p v-if="monster && monster.archetype === 'support' && !loadingPart1" class="solo-note">
            Support monsters underperform their CR when fought alone — pair with other creatures.
        </p>
        <div v-if="!loadingPart1" class="statblock">
            <div class="creature-heading" :class="{ 'editing': isEditing }">
                <h1 v-if="!isEditing">{{ monster.name }}</h1>
                <input v-else v-model="editedMonster.name" class="input-name" />

                <h2 v-if="!isEditing">{{ monster.type_and_alignment }}</h2>
                <input v-else v-model="editedMonster.type_and_alignment" class="input-type" />
            </div>


            <svg height="5" width="100%" class="tapered-rule">
                <polyline points="0,0 400,2.5 0,5"></polyline>
            </svg>

            <!-- Property Block -->
            <div class="property-block">
                <div :class="propertyLineClass" v-if="!isEditing">
                    <h4>Armor Class</h4>
                    <p>{{ monster.armor_class }}</p>
                </div>
                <div :class="propertyLineClass" class="property-line--field" v-else>
                    <h4>Armor Class</h4>
                    <div class="edit-field">
                    <input ref="acInput" v-model="editedMonster.armor_class" aria-label="Armor Class" data-testid="edit-ac"
                        @input="editedMonster.armor_class = floorLeading(editedMonster.armor_class, FLOOR.ac)" />
                    <span v-if="editStat('ac')" class="edit-fieldline" :class="`edit-fieldline--${toneOf(editStat('ac'), !!editCheck?.unflagged)}`"
                        :data-testid="`field-line-ac`" :data-verdict="editStat('ac').verdict"><ParTooltip v-if="isOut(editStat('ac'), !!editCheck?.unflagged) && reassure" :text="reassure"><button type="button" class="edit-fieldline__term">{{ fieldLine(editStat('ac'), !!editCheck?.unflagged) }}</button></ParTooltip><template v-else>{{ fieldLine(editStat('ac'), !!editCheck?.unflagged) }}</template></span>
                    </div>
                </div>
                <div :class="propertyLineClass" v-if="!isEditing">
                    <h4>Hit Points: </h4>
                    <p>{{ monster.hit_points }}</p>
                </div>
                <div :class="propertyLineClass" class="property-line--field" v-else>
                    <h4>Hit Points: </h4>
                    <div class="edit-field">
                    <input ref="hpInput" v-model="editedMonster.hit_points" data-testid="edit-hp-line" aria-label="Hit Points"
                        @input="editedMonster.hit_points = floorLeading(editedMonster.hit_points, FLOOR.hp)" />
                    <span v-if="editStat('hp')" class="edit-fieldline" :class="`edit-fieldline--${toneOf(editStat('hp'), !!editCheck?.unflagged)}`"
                        :data-testid="`field-line-hp`" :data-verdict="editStat('hp').verdict"><ParTooltip v-if="isOut(editStat('hp'), !!editCheck?.unflagged) && reassure" :text="reassure"><button type="button" class="edit-fieldline__term">{{ fieldLine(editStat('hp'), !!editCheck?.unflagged) }}</button></ParTooltip><template v-else>{{ fieldLine(editStat('hp'), !!editCheck?.unflagged) }}</template></span>
                    </div>
                </div>
                <div v-if="isEditing && hpFinding" class="edit-inline" data-testid="hp-finding">
                    <p class="edit-inline__msg">{{ hpFinding.message }}</p>
                    <template v-if="hpFix">
                        <button v-if="hpFix.dice && hpFix.dice.formula !== hpFix.keep.formula" type="button" class="entry-btn"
                            data-testid="fix-hp-dice" @click="applyHp(hpFix.dice)">Set dice to {{ hpFix.dice.formula }} ({{ hpFix.dice.hp }} hit points)</button>
                        <button type="button" class="entry-btn" data-testid="fix-hp-keep" @click="applyHp(hpFix.keep)">Set hit points to {{ hpFix.keep.hp }}</button>
                    </template>
                </div>
                <div :class="propertyLineClass" v-if="!isEditing">
                    <h4>Speed: </h4>
                    <p>{{ monster.speed }}</p>
                </div>
                <div :class="propertyLineClass" v-else>
                    <h4>Speed: </h4>
                    <input v-model="editedMonster.speed" />
                </div>

                <!-- Stat Block -->
                <table class="scores">
                    <tbody>
                        <tr>
                            <th v-for="(stat, key) in editedAttributes" :key="key">
                                <h4>{{ stat.stat }}</h4>
                            </th>
                        </tr>
                        <tr>
                            <td v-for="(stat, key) in editedAttributes" :key="key" :class="{ 'editing': isEditing }">
                                <p v-if="!isEditing">{{ statDisplay(stat.base) }}</p>
                                <div v-else>
                                    <input type="number" v-model.number="stat.base" min="1" max="30" :data-testid="`edit-${stat.stat}`" :aria-label="stat.stat"
                                        @keydown="blockSignKeys" @change="stat.base = clampScore(stat.base)" />
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <div v-if="monster.skills && monster.skills.length > 0 && monster.skills !== 'None'"
                    :class="propertyLineClass">
                    <h4>Skills: </h4>
                    <p v-if="!isEditing">{{ monster.skills }}</p>
                    <input v-else v-model="editedMonster.skills" />
                </div>
                <div v-if="monster.saving_throws && monster.saving_throws.length > 0 && monster.saving_throws !== 'None'"
                    :class="propertyLineClass">
                    <h4>Saving Throws: </h4>
                    <p v-if="!isEditing">{{ monster.saving_throws }}</p>
                    <input v-else v-model="editedMonster.saving_throws" />
                </div>
                <div v-if="monster.damage_vulnerabilities && monster.damage_vulnerabilities.length > 0 && monster.damage_vulnerabilities !== 'None'"
                    :class="propertyLineClass">
                    <h4>Damage Vulnerabilities: </h4>
                    <p v-if="!isEditing">{{ monster.damage_vulnerabilities }}</p>
                    <input v-else v-model="editedMonster.damage_vulnerabilities" />
                </div>
                <div v-if="monster.damage_resistances && monster.damage_resistances.length > 0 && monster.damage_resistances !== 'None'"
                    :class="propertyLineClass">
                    <h4>Damage Resistances: </h4>
                    <p v-if="!isEditing">{{ monster.damage_resistances }}</p>
                    <input v-else v-model="editedMonster.damage_resistances" />
                </div>
                <div v-if="monster.damage_immunities && monster.damage_immunities.length > 0 && monster.damage_immunities !== 'None'"
                    :class="propertyLineClass">
                    <h4>Damage Immunities: </h4>
                    <p v-if="!isEditing">{{ monster.damage_immunities }}</p>
                    <input v-else v-model="editedMonster.damage_immunities" />
                </div>
                <div v-if="monster.condition_immunities && monster.condition_immunities.length > 0 && monster.condition_immunities !== 'None'"
                    :class="propertyLineClass">
                    <h4>Condition Immunities: </h4>
                    <p v-if="!isEditing">{{ monster.condition_immunities }}</p>
                    <input v-else v-model="editedMonster.condition_immunities" />
                </div>
                <div :class="propertyLineClass">
                    <h4>Senses: </h4>
                    <p v-if="!isEditing">{{ monster.senses }}</p>
                    <input v-else v-model="editedMonster.senses" />
                </div>
                <div :class="propertyLineClass">
                    <h4>Languages: </h4>
                    <p v-if="!isEditing">{{ monster.languages }}</p>
                    <input v-else v-model="editedMonster.languages" />
                </div>
                <div :class="propertyLineClass">
                    <h4>Challenge</h4>
                    <p v-if="!isEditing">{{ monster.challenge_rating }}</p>
                    <!-- a new CR moves proficiency, saves, skills, attack bonuses and save DCs (format-2024/cr-change.mjs) -->
                    <select style="flex-grow: 1;" v-if="isEditing" :value="crOptionNow" data-testid="edit-cr" aria-label="Challenge rating"
                        @change="onCrChange($event.target.value)">
                        <option v-for="cr in formattedArray" :key="cr" :value="cr">{{ cr }}</option>
                    </select>
                </div>
                <div :class="propertyLineClass">
                    <h4>Proficiency Bonus:</h4>
                    <!-- derived from CR while editing, never typed (3 December) -->
                    <p v-if="!isEditing">{{ monster.proficiency_bonus }}</p>
                    <p v-else data-testid="edit-pb">{{ editedMonster.proficiency_bonus }}</p>
                </div>
            </div>

            <svg height="5" width="100%" class="tapered-rule">
                <polyline points="0,0 400,2.5 0,5"></polyline>
            </svg>

            <ul class="abilities">
                <div v-if="!isEditing">
                    <li v-for="(ability, index) in editedAbilities" :key="index">
                        <strong>{{ nameWithStop(ability.name) }} </strong>
                        <span v-html="mdInline(ability.description)"></span>
                    </li>
                </div>
                <div v-if="isEditing && !loadingAbilities" class="ability-forms">
                    <ParButton class="regenerate-button" size="small" :full-width="true" variant="secondary"
                        @click="generateAbilities()">{{
                            monster.abilities.length > 0 ? 'Re-roll all abilities' :
                                'Generate abilities' }}</ParButton>
                    <li v-for="(ability, index) in editedAbilities" :key="index">
                        <div class="entry-bar">
                            <input v-model="ability.name" class="entry-name" />
                            <button class="entry-btn" :disabled="loadingAbilityIndices.has(index)"
                                @click="regenerateAbility(index)">
                                {{ loadingAbilityIndices.has(index) ? '…' : 'Re-roll' }}
                            </button>
                            <button class="entry-btn entry-btn--danger" @click="removeAbility(index)">✕</button>
                        </div>
                        <textarea v-model="ability.description" :key="ability._link?.flashes ?? 0" :class="{ 'edit-flash': ability._link?.flashes }"></textarea>
                        <div v-if="ability._link" class="edit-inline" :data-testid="`attack-link-Traits-${index}`">
                            <label class="edit-inline__label">Built on
                                <select class="edit-inline__select" :value="ability._link.ability ?? (ability._link.none ? 'none' : '')"
                                    :data-testid="`attack-ability-Traits-${index}`" @change="setAbility(ability, $event.target.value)">
                                    <option v-if="!ability._link.ability && !ability._link.none" value="" disabled>pick one</option>
                                    <option v-for="a in ABILITIES" :key="a" :value="a">{{ a }}</option>
                                    <option value="none">none</option>
                                </select>
                            </label>
                            <span v-if="ability._link.note" :key="ability._link.flashes" class="edit-inline__note edit-flash" :data-testid="`attack-note-Traits-${index}`">{{ ability._link.note }}</span>
                        </div>
                        <p v-for="f in findingsFor('Traits', ability)" :key="f.message" class="edit-inline edit-inline__msg"
                            :data-testid="`entry-finding-Traits-${index}`">{{ f.message }}
                            <button v-if="f.rule === 'damage-dice'" type="button" class="entry-btn" @click="ability.description = fixDamageAverages(ability.description)">Set to {{ f.expected }}</button></p>
                        <p v-if="rowTags('Traits', ability).length" class="edit-tags" :data-testid="`row-tags-Traits-${index}`">
                            <template v-for="(t, ti) in rowTags('Traits', ability)" :key="t.kind">{{ ti ? ' ' : '' }}<span class="edit-tag" :data-tag="t.kind">{{ tagText(t).text }}</span></template>
                        </p>
                    </li>
                    <button class="add-button" @click="addAbility">+ Add Ability</button>
                </div>
                <div v-if="loadingAbilities">
                    <StatblockAbilitiesSkeleton />
                </div>
            </ul>

        </div>

        <div v-if="loadingPart1" class="statblock">
            <StatblockSkeletonPtOne />
        </div>

        <div v-if="!loadingPart2" class="statblock">
            <h3>Actions</h3>
            <ul class="abilities">
                <div v-if="!isEditing">
                    <li v-for="(action, index) in editedActions" :key="'action-' + index">
                        <strong>{{ action.name }}: </strong>
                        <span v-html="mdInline(action.description)"></span>
                    </li>
                </div>
                <div v-if="isEditing && !loadingActions" class="ability-forms">
                    <!-- the stats read off the action rows, on the section that feeds them (3 December) -->
                    <div ref="actionsLine" tabindex="-1" class="edit-actions-line" data-testid="actions-line">
                        <template v-if="editedActions.some((e) => String(e.description ?? '').trim())">
                            <p v-for="st in actionStats" :key="st.key" class="edit-actions-line__stat" :class="`edit-fieldline--${toneOf(st, !!editCheck?.unflagged)}`"
                                :data-testid="`actions-line-${st.key}`" :data-verdict="st.verdict">
                                {{ st.label }} {{ st.value == null ? '' : show(st, st.value) }} · {{ fieldLine(st, !!editCheck?.unflagged) }}
                            </p>
                            <p v-if="actionStats.some((st) => st.spellsNotCounted)" class="edit-actions-line__rounds" data-testid="actions-line-caveat">{{ SPELLS_NOT_COUNTED }}</p>
                            <p v-if="damageRounds" class="edit-actions-line__rounds" data-testid="actions-line-sum">{{ damageRounds }}</p>
                        </template>
                        <p v-else class="edit-actions-line__stat edit-fieldline--neutral">Attack bonus, save DC and damage: not enough info yet</p>
                    </div>
                    <ParButton class="regenerate-button" size="small" :full-width="true" variant="secondary"
                        v-if="isEditing" @click="generateActions()">{{ editedActions.length
                            > 0 ?
                            'Re-roll all actions' : 'Generate actions' }}</ParButton>
                    <li v-for="(action, index) in editedActions" :key="'action-' + index">
                        <!-- THE MULTIATTACK (action forms, stage 1): its sentence with Edit when a form wrote it or the reader reads it -->
                        <MultiattackRow v-if="maShown('Actions', index)" :state="ma.state" :text="action.description"
                            @edit="openMa(false)" @remove="removeAction(index)" @hand-edit="maHand = true" />
                        <template v-else>
                        <div class="entry-bar">
                            <input v-model="action.name" class="entry-name" />
                            <button class="entry-btn" :disabled="loadingActionIndices.has(index)"
                                @click="regenerateAction(index)">
                                {{ loadingActionIndices.has(index) ? '…' : 'Re-roll' }}
                            </button>
                            <button class="entry-btn entry-btn--danger" @click="removeAction(index)">✕</button>
                        </div>
                        <textarea v-model="action.description" :key="action._link?.flashes ?? 0" :class="{ 'edit-flash': action._link?.flashes }"></textarea>
                        <div v-if="action._link" class="edit-inline" :data-testid="`attack-link-Actions-${index}`">
                            <label class="edit-inline__label">Built on
                                <select class="edit-inline__select" :value="action._link.ability ?? (action._link.none ? 'none' : '')"
                                    :data-testid="`attack-ability-Actions-${index}`" @change="setAbility(action, $event.target.value)">
                                    <option v-if="!action._link.ability && !action._link.none" value="" disabled>pick one</option>
                                    <option v-for="a in ABILITIES" :key="a" :value="a">{{ a }}</option>
                                    <option value="none">none</option>
                                </select>
                            </label>
                            <span v-if="action._link.note" :key="action._link.flashes" class="edit-inline__note edit-flash" :data-testid="`attack-note-Actions-${index}`">{{ action._link.note }}</span>
                        </div>
                        <p v-for="f in findingsFor('Actions', action)" :key="f.message" class="edit-inline edit-inline__msg"
                            :data-testid="`entry-finding-Actions-${index}`">{{ f.message }}
                            <button v-if="f.rule === 'damage-dice'" type="button" class="entry-btn" @click="action.description = fixDamageAverages(action.description)">Set to {{ f.expected }}</button></p>
                        <p v-if="rowTags('Actions', action).length" class="edit-tags" :data-testid="`row-tags-Actions-${index}`">
                            <template v-for="(t, ti) in rowTags('Actions', action)" :key="t.kind">{{ ti ? ' ' : '' }}<span class="edit-tag" :data-tag="t.kind">{{ tagText(t).text }}</span></template>
                        </p>
                        <button v-if="index === ma.index" type="button" class="entry-btn" data-testid="ma-build" @click="openMa(ma.state === 'unread')">
                            {{ ma.state === 'unread' ? 'Build with the form' : 'Back to the form' }}</button>
                        </template>
                    </li>
                </div>
                <div v-if="loadingActions">
                    <StatblockAbilitiesSkeleton />
                </div>
            </ul>
            <button class="add-button" v-if="isEditing && !loadingActions" @click="addAction">+ Add Action</button>
            <button class="add-button" v-if="isEditing && !loadingActions && ma.state === 'none'" type="button" data-testid="ma-add" @click="openMa(true)">+ Add multiattack</button>
            <div>
                <h3 v-if="editedLegendaryActions.length > 0 || isEditing">Legendary Actions</h3>
                <!-- Official 2014 convention: 3 uses per round regardless of
                     how many options are listed; named, not "The monster". -->
                <p class="statblock-p" v-if="editedLegendaryActions.length > 0">{{ legendaryOwnerName }} can take 3
                    legendary actions, choosing from the options below. Only one legendary action
                    option can be used at a time and only at the end of another creature's turn.
                    {{ legendaryOwnerName }} regains spent legendary actions at the start of its turn.</p>
                <p class="statblock-p" v-if="isEditing && editedLegendaryActions.length === 0">Add some legendary
                    actions to the monster.
                    You can either add them one at at time manually or click "Generate legendary actions" to
                    generate actions for you. Please note that that adding legendary actions will make this creature
                    stronger than the CR provided.</p>
                <ParButton class="regenerate-button" v-if="isEditing && !loadingLegendaryActions" size="small"
                    :full-width="true" modifier="secondary"
                    @click="generateLegendaryActions()">{{
                        editedLegendaryActions.length > 0 ? 'Re-roll all legendary actions' :
                            'Generate legendary actions' }}</ParButton>
                <ul class="abilities" v-if="editedLegendaryActions.length > 0 || isEditing">
                    <template v-if="!isEditing">
                        <li v-for="(action, index) in editedLegendaryActions" :key="'legendary-' + index">
                            <strong>{{ action.name }}: </strong>
                            <span v-html="mdInline(action.description)"></span>
                        </li>
                    </template>
                    <template v-if="isEditing && !loadingLegendaryActions">
                        <div class="ability-forms">
                            <li v-for="(action, index) in editedLegendaryActions" :key="'legendary-' + index">
                                <div class="entry-bar">
                                    <input v-model="action.name" class="entry-name" />
                                    <button class="entry-btn" :disabled="loadingLegendaryActionIndices.has(index)"
                                        @click="regenerateLegendaryAction(index)">
                                        {{ loadingLegendaryActionIndices.has(index) ? '…' : 'Re-roll' }}
                                    </button>
                                    <button class="entry-btn entry-btn--danger"
                                        @click="removeLegendaryAction(index)">✕</button>
                                </div>
                                <textarea v-model="action.description" :key="action._link?.flashes ?? 0" :class="{ 'edit-flash': action._link?.flashes }"></textarea>
                                <div v-if="action._link" class="edit-inline" :data-testid="`attack-link-Legendary Actions-${index}`">
                                    <label class="edit-inline__label">Built on
                                        <select class="edit-inline__select" :value="action._link.ability ?? (action._link.none ? 'none' : '')"
                                            :data-testid="`attack-ability-Legendary Actions-${index}`" @change="setAbility(action, $event.target.value)">
                                            <option v-if="!action._link.ability && !action._link.none" value="" disabled>pick one</option>
                                            <option v-for="a in ABILITIES" :key="a" :value="a">{{ a }}</option>
                                            <option value="none">none</option>
                                        </select>
                                    </label>
                                    <span v-if="action._link.note" :key="action._link.flashes" class="edit-inline__note edit-flash" :data-testid="`attack-note-Legendary Actions-${index}`">{{ action._link.note }}</span>
                                </div>
                                <p v-for="f in findingsFor('Legendary Actions', action)" :key="f.message" class="edit-inline edit-inline__msg"
                                    :data-testid="`entry-finding-Legendary Actions-${index}`">{{ f.message }}
                                    <button v-if="f.rule === 'damage-dice'" type="button" class="entry-btn" @click="action.description = fixDamageAverages(action.description)">Set to {{ f.expected }}</button></p>
                                <p v-if="rowTags('Legendary Actions', action).length" class="edit-tags" :data-testid="`row-tags-Legendary Actions-${index}`">
                                    <template v-for="(t, ti) in rowTags('Legendary Actions', action)" :key="t.kind">{{ ti ? ' ' : '' }}<span class="edit-tag" :data-tag="t.kind">{{ tagText(t).text }}</span></template>
                                </p>
                            </li>
                            <button class="add-button" @click="addLegendaryAction">+ Add Legendary Action</button>
                        </div>
                        <ParButton style="margin-top: .5rem" size="small" :full-width="true" variant="secondary"
                            v-if="editedLegendaryActions.length > 0" @click="clearLegendaryActions">Remove
                            All Legendary Actions</ParButton>

                    </template>
                    <div v-if="loadingLegendaryActions">
                        <StatblockAbilitiesSkeleton />
                    </div>
                </ul>
            </div>
        </div>

        <div v-if="loadingPart2" class="statblock">
            <StatblockSkeletonPtTwo />
        </div>

        <!-- Footer Bar — same chrome as Statblock2024.vue: Edit lives here,
             and edit mode swaps the bar for Save changes / Cancel. -->
        <div v-if="isEditing" class="card-footer-bar">
            <div class="card-footer-bar__actions">
                <CardFooterAction data-testid="save-edit" @click="saveChanges">
                    <template #icon>💾</template>
                    Save changes
                </CardFooterAction>
                <CardFooterAction @click="cancelChanges">
                    <template #icon>↩️</template>
                    Cancel
                </CardFooterAction>
            </div>
        </div>
        <div v-else-if="monster && !loadingPart2 && !readonly" class="card-footer-bar">
            <div class="card-footer-bar__actions">
                <!-- Edit, Use in encounter and Export moved to the sheet bar above the card (Release 1, Part C). -->
                <CardFooterAction @click="$emit('move-to-folder')">
                    <template #icon>📁</template>
                    Move to folder
                </CardFooterAction>


                <CardFooterAction @click="$emit('create-npc')">
                    <template #icon>👤</template>
                    {{ createNpcButtonText }}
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
        <MultiattackDialog v-if="maOpen" :opened="maOpen" :sheet="maSheet" :initial="maInitial" :ask-inline="!editedMonster.inline"
            :inline-prefill="maPrefill" :can-remove="ma.state !== 'none'" @save="onMaSave" @cancel="maOpen = false" @remove="onMaRemove" />
        <ParConfirm :opened="!!maDrop" :title="maDrop ? `Remove ${maDrop.row.name}?` : ''" destructive confirm-label="Remove"
            :message="maDrop ? (maDrop.info.empties ? 'The Multiattack uses only this attack, so the Multiattack is removed too.' : 'The Multiattack uses it. It will be taken out of the Multiattack, and the Multiattack\'s sentence written again.') : ''"
            @confirm="onMaDropConfirm" @cancel="maDrop = null" />
    </div>
</template>

<script setup>
import { ParButton, ParTooltip, ParConfirm } from "@/parchment";
import { multiattackState, applyMultiattack, removeMultiattack, refreshSentences, pointersTo, dropPointer, isMultiattackRow } from "@/tools/statblock-generator/format-2024/multiattack-edit.mjs";
import { inlineForPage } from "@/tools/statblock-generator/format-2024/row-fields.mjs";
import { logger } from "@/util/logger.mjs";
import { ref, computed, defineProps, onMounted, onBeforeUnmount, watch, defineAsyncComponent } from 'vue';
// the Multiattack form loads with edit mode, not with every tool that shows a card (action forms, stage 1)
const MultiattackRow = defineAsyncComponent(() => import('@/tools/statblock-generator/components/MultiattackRow.vue'));
const MultiattackDialog = defineAsyncComponent(() => import('@/tools/statblock-generator/components/MultiattackDialog.vue'));
import CardFooterAction from './CardFooterAction.vue';
import CRtoXP from '../data/cr-to-xp.json';

// Inline markdown for 2014 descriptions (owner 2026-09-14: "use markdown
// formatting so we don't see asterisks") — spell names arrive as *bestow
// curse* from the edition conversion, print's own italic convention.
// HTML-escape FIRST: descriptions are LLM/user text, never trusted markup.
const mdInline = (t) => String(t ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
import { generateGptResponse, isDegradedMode } from "@/util/ai-client.mjs";
// All edit re-rolls (single-entry and whole-section) run through the engine:
// budget-constrained skeletons + lint, replacing the template-based
// statblock-edit-prompts path entirely.
import { rerollEntry, rerollSection, fromLegacyModel } from "@/tools/statblock-generator/format-2024/generate.mjs";
import { balanceCheck } from "@/tools/statblock-generator/format-2024/balance-check.mjs";
import { changeCr2014, crKeyOf, crOption2014 } from "@/tools/statblock-generator/format-2024/cr-change.mjs";
import { hpFixes, inferAbilities, relinkText, parseHpLine, formatHpLine, fixDamageAverages, placeOf2014, clampScore, ABILITIES, FLOOR, floorLeading, blockSignKeys } from "@/tools/statblock-generator/format-2024/edit-help.mjs";
import { show, isOut, toneOf, fieldLine, tagText, tagsAt, SPELLS_NOT_COUNTED, damageSum } from "@/tools/statblock-generator/components/balance-words.mjs";
import StatblockSkeletonPtOne from './StatblockSkeletonPtOne.vue';
import StatblockSkeletonPtTwo from './StatblockSkeletonPtTwo.vue';
import StatblockAbilitiesSkeleton from './skeletons/StatblockAbilitiesSkeleton.vue';

// A ROW NAME THAT ENDS IN ITS OWN PUNCTUATION TAKES NO FULL STOP (forty #4, #33).
// The card hard-coded `{{ name }}.` and shipped "Who Swings?." — `render.mjs` has
// carried the guard since it was written, so the markdown was right and the card
// was wrong. One definition per surface; this is the card's.
const nameWithStop = (n) => { const s = String(n ?? '').trim(); return /[.!?]$/.test(s) ? s : `${s}.`; };
const props = defineProps({
    monster: {
        type: Object,
        default: () => ({})
    },
    /** which saved sheet this is (the page's folder and position): if it changes while editing, edit mode ends (3 December) */
    editKey: { type: String, default: null },
    columns: {
        type: String,
        default: 'two_columns'
    },
    loadingPart1: {
        type: Boolean,
        default: false,
    },
    loadingPart2: {
        type: Boolean,
        default: false,
    },
    errorMessage: {
        type: String,
        default: '',
    },
    width: {
        type: Number,
        default: 0,
    },
    premium: {
        type: Boolean,
        default: false,
    },
    readonly: {
        type: Boolean,
        default: false,
    },
    linkedNpcsCount: {
        type: Number,
        default: 0,
    },
});

const widthStyle = computed(() => props.width === 0 ? 'width: auto' : `max-width: ${props.width}px; width: 100%`);
const createNpcButtonText = computed(() => props.linkedNpcsCount > 0 ? 'Create another NPC' : 'Create NPC');
const emit = defineEmits(['update-monster', 'move-to-folder', 'use-in-encounter', 'create-npc', 'delete', 'can-switch-columns', 'toggle-export', 'toggle-regenerate', 'live-check', 'cr-change']);

const containerRef = ref(null);
const containerWidth = ref(850);

const isEditing = ref(false);
const editedMonster = ref({});
const editedActions = ref([]);
const editedAbilities = ref([]);
const editedLegendaryActions = ref([]);
const propertyLineClass = computed(() => isEditing.value ? 'property-line editing' : 'property-line');
const loadingAbilities = ref(false);
const loadingActions = ref(false);
const loadingLegendaryActions = ref(false);
const loadingAbilityIndices = ref(new Set());
const loadingActionIndices = ref(new Set());
const loadingLegendaryActionIndices = ref(new Set());

//create a formatted array of CRs but make sure that they're sorted in ascending order. It should have 0, the fractions, and the whole numbers
function parseCR(cr) {
    if (cr.includes('/')) {
        const parts = cr.split('/');
        return parseInt(parts[0], 10) / parseInt(parts[1], 10);
    }
    return parseInt(cr, 10);
}

// Sorting the CR values
// the CR dropdown's options, "9 (5,000 XP)": one writer (crOption2014), so a CR change always matches an option
const formattedArray = Object.keys(CRtoXP).sort((a, b) => parseCR(a) - parseCR(b)).map(crOption2014);

// Helper function to calculate modifier
const calculateModifier = (stat) => Math.floor((stat - 10) / 2);

// Helper function to display stat with modifier
const statDisplay = (base) => {
    const modifier = calculateModifier(base);
    return `${base} (${modifier >= 0 ? '+' : ''}${modifier})`;
};

// Editable attributes based on parsedAttributes
const editedAttributes = ref([]);

// Watch for changes to the monster prop and update editedAttributes accordingly
// THE EDIT COPY, LOADED FROM A SHEET: on a new sheet, and on Cancel (which used to leave the ability scores behind)
function loadFrom(newMonster) {
    if (newMonster && newMonster.attributes) {
        editedMonster.value = { ...newMonster };
        editedActions.value = newMonster.actions ? [...newMonster.actions] : [];
        editedAbilities.value = newMonster.abilities ? [...newMonster.abilities] : [];
        editedLegendaryActions.value = newMonster.legendary_actions ? [...newMonster.legendary_actions] : [];
        editedAttributes.value = (newMonster.attributes || '').split(',').map(attr => {
            const [stat, base] = attr.trim().split(' ');
            // Safety check: ensure base exists and can be matched
            if (!base) return { stat: stat || '', base: 10 };
            const match = base.match(/\d+/);
            const baseValue = match ? parseInt(match[0], 10) : 10;
            return {
                stat,
                base: baseValue
            };
        });
    } else {
        editedMonster.value = {};
        editedActions.value = [];
        editedAbilities.value = [];
        editedLegendaryActions.value = [];
        editedAttributes.value = [];
    }
}
// while editing, a change to the sheet object never replaces the edit copy: the page guards a switch to another
// sheet, and the backstop below ends edit mode if one gets through (3 December)
watch(() => props.monster, (newMonster) => { if (!isEditing.value) loadFrom(newMonster); }, { immediate: true });
watch(() => props.editKey, (key, was) => { if (isEditing.value && key !== was) cancelChanges(); });

const removeAbility = (index) => {
    editedAbilities.value.splice(index, 1);
};

const removeAction = (index) => {
    const row = editedActions.value[index];
    // a row the Multiattack uses asks first (section 6); the Multiattack itself goes without a question
    const info = !isMultiattackRow(row) && pointersTo(legacyNow(), row);
    if (info) { maDrop.value = { row, info }; return; }
    editedActions.value.splice(index, 1);
    if (isMultiattackRow(row)) maHand.value = false;
};

// ---------------------------------------------------------------- the Multiattack (action forms, stage 1)
const maHand = ref(false); // a row read from the text, edited by hand instead
const maOpen = ref(false);
const maSheet = ref(null);
const maInitial = ref(null);
const maDrop = ref(null); // the row waiting on "Remove it from the Multiattack too?"
const ma = computed(() => (isEditing.value ? multiattackState(legacyNow()) : { state: 'none', index: -1 }));
const maShown = (group, i) => group === 'Actions' && i === ma.value.index && (ma.value.state === 'fields' || (ma.value.state === 'read' && !maHand.value));
const maPrefill = computed(() => inlineForPage(legacyNow()));
// the edit state as one sheet: its row lists are the card's own arrays, so a change made through it lands in them;
// the sheet-level keys it gives (the next row id, the name in sentences) are copied back
const keepSheetKeys = (w) => { editedMonster.value.row_seq = w.row_seq; if (w.inline) editedMonster.value.inline = w.inline; };
function openMa(empty) {
    maSheet.value = JSON.parse(JSON.stringify(legacyNow()));
    maInitial.value = empty ? null : (ma.value.fields ?? null);
    maOpen.value = true;
}
function onMaSave({ fields, inline }) {
    const w = legacyNow();
    applyMultiattack(w, fields, { inline });
    keepSheetKeys(w);
    maHand.value = false;
    maOpen.value = false;
}
function onMaRemove() {
    removeMultiattack(legacyNow());
    maHand.value = false;
    maOpen.value = false;
}
function onMaDropConfirm() {
    const { row } = maDrop.value;
    const w = legacyNow();
    dropPointer(w, row);
    keepSheetKeys(w);
    const i = editedActions.value.indexOf(row); // by the row, not its place: removing the Multiattack moves the rows after it
    if (i >= 0) editedActions.value.splice(i, 1);
    maDrop.value = null;
}
// a rename keeps the sentence true: a Multiattack with fields is written again (its price does not change)
watch(() => (isEditing.value ? editedActions.value.map((e) => e.name).join('\u0000') : null), (now, was) => {
    if (now != null && was != null && now !== was && ma.value.state === 'fields') refreshSentences(legacyNow());
});

const removeLegendaryAction = (index) => {
    editedLegendaryActions.value.splice(index, 1);
};

const addAbility = () => {
    editedAbilities.value.push({ name: '', description: '' });
};

const addAction = () => {
    editedActions.value.push({ name: '', description: '' });
};

const addLegendaryAction = () => {
    editedLegendaryActions.value.push({ name: '', description: '' });
};

const clearLegendaryActions = () => {
    editedLegendaryActions.value = []; // Clear all legendary actions
};

// ---------------------------------------------------------------- edit mode helps (Part E; edit-help.mjs)
// the edit copy as a 2014 sheet, for the same check the sheet bar runs
const legacyNow = () => ({
    ...editedMonster.value,
    // the floors, as Save keeps them: the check never judges armor class or hit points below 1
    armor_class: floorLeading(editedMonster.value.armor_class, FLOOR.ac),
    hit_points: floorLeading(editedMonster.value.hit_points, FLOOR.hp),
    attributes: editedAttributes.value.map((x) => `${x.stat} ${x.base} (${calculateModifier(x.base) >= 0 ? '+' : ''}${calculateModifier(x.base)})`).join(', '),
    abilities: editedAbilities.value, actions: editedActions.value, legendary_actions: editedLegendaryActions.value,
});
const editCheck = computed(() => {
    if (!isEditing.value) return null;
    try { return balanceCheck(legacyNow(), { edition: '2014' }); } catch { return null; }
});
const scoreOf = (ability) => clampScore(editedAttributes.value.find((x) => x.stat === ability)?.base ?? 10);
const hpFinding = computed(() => editCheck.value?.arithmetic?.find((f) => f.rule === 'hp-formula') ?? null);
// ---------------------------------------------------------------- the balance check while editing (3 December)
// One live result for the page (the strip and the full check read it), and the card's own lines worded from it.
watch(editCheck, (r) => emit('live-check', r), { immediate: true });
const editStat = (key) => editCheck.value?.stats?.find((st) => st.key === key) ?? null;
const actionStats = computed(() => ['atk', 'dc', 'dpr'].map(editStat).filter(Boolean));
// how damage per round was worked out, shown whenever damage is read (3 December: once, where the number is)
const damageRounds = computed(() => damageSum(editCheck.value?.damageWorking));
const reassure = computed(() => {
    const n = editCheck.value?.source?.srd;
    return n ? `SRD monsters do this too: ${n.with_outside} of ${n.scored} have a stat outside typical, and ${n.with_outside_on_target} of those read on target overall.` : '';
});
const rowTags = (group, row) => tagsAt(editCheck.value, placeOf2014(group, row));
const acInput = ref(null); const hpInput = ref(null); const actionsLine = ref(null);
function focusStat(key) {
    if (!isEditing.value) return;
    const el = key === 'ac' ? acInput.value : key === 'hp' ? hpInput.value : actionsLine.value;
    if (!el) return;
    el.scrollIntoView?.({ block: 'center', behavior: 'smooth' });
    el.focus?.({ preventScroll: true });
}
const hpFix = computed(() => {
    if (!hpFinding.value) return null;
    const line = parseHpLine(editedMonster.value.hit_points);
    return line ? hpFixes({ hp: line.hp, formula: line.formula, conMod: calculateModifier(scoreOf('CON')) }) : null;
});
const applyHp = (fix) => { editedMonster.value.hit_points = formatHpLine(fix); };
const findingsFor = (group, row) => {
    const at = placeOf2014(group, row);
    return (editCheck.value?.arithmetic ?? []).filter((f) => f.loc?.section === at.section && f.loc?.entry === at.entry);
};
let sheetPb = 2;
const allEditRows = () => [...editedAbilities.value, ...editedActions.value, ...editedLegendaryActions.value];
function linkAttackRows() {
    try { sheetPb = Number(fromLegacyModel(legacyNow()).pb) || 2; } catch { sheetPb = 2; }
    const scores = Object.fromEntries(editedAttributes.value.map((x) => [x.stat, Number(x.base)]));
    const rows = allEditRows().map((e) => ({ id: e, text: e.description, recorded: e.ability }));
    const hasSpellcasting = editedAbilities.value.some((e) => /^Spellcasting/i.test(e.name ?? ''));
    for (const [e, l] of inferAbilities({ rows, scores, pb: sheetPb, hasSpellcasting })) {
        e._link = { ability: l.ability, none: !!l.none, mod: l.ability ? calculateModifier(scores[l.ability]) : null, userSet: false, note: '', first: null };
    }
}
function noteFor(link, r) {
    link.first ??= { atk: r.note.atk[0], avg: r.note.avg?.[0] ?? null };
    const atk = `+${link.first.atk} to +${r.note.atk[1]}`;
    return r.note.avg ? `${atk}, ${link.first.avg} to ${r.note.avg[1]}` : atk;
}
function relinkRow(e, toMod) {
    const r = relinkText(e.description, { fromMod: e._link.mod, toMod, pb: sheetPb });
    if (!r) { e._link.note = "This row isn't in the attack form, so its numbers were left as they are."; return; }
    e.description = r.text;
    e._link.mod = toMod;
    e._link.note = noteFor(e._link, r);
    e._link.flashes = (e._link.flashes ?? 0) + 1; // re-keys the row's box and note, so the change flashes once
}
function setAbility(e, value) {
    if (value === 'none') { Object.assign(e._link, { ability: null, none: true, mod: null, userSet: true }); return; }
    e._link.ability = value; e._link.none = false; e._link.userSet = true;
    relinkRow(e, calculateModifier(scoreOf(value)));
}
// a linked row follows its ability score as it changes (Part E3); nothing is saved until Save changes
watch(() => editedAttributes.value.map((x) => x.base).join(','), () => {
    if (!isEditing.value) return;
    for (const e of allEditRows()) {
        if (!e._link?.ability) continue;
        const toMod = calculateModifier(scoreOf(e._link.ability));
        if (toMod !== e._link.mod) relinkRow(e, toMod);
    }
});

// the sheet bar's Edit calls this (Release 1, Part C); the card keeps its own edit state
const enterEditMode = () => {
    // the rows are copied, so a working field (or a cancelled edit) never touches the saved monster's own rows
    // a deep copy (stage 1): a row's fields are objects, and a shallow copy would let an edit reach the saved sheet
    editedAbilities.value = editedAbilities.value.map((e) => JSON.parse(JSON.stringify(e)));
    editedActions.value = editedActions.value.map((e) => JSON.parse(JSON.stringify(e)));
    editedLegendaryActions.value = editedLegendaryActions.value.map((e) => JSON.parse(JSON.stringify(e)));
    maHand.value = false;
    linkAttackRows();
    crMemo = {};
    editSnapshot = editSig();
    isEditing.value = true;
};

// UNSAVED CHANGES (3 December): the whole edit state against a snapshot taken when edit mode began. An emptied field
// counts as never filled, so typing something and taking it out again, or a CR change and back, is not a change.
let editSnapshot = '';
// an attack row's `_link` is working state; Save keeps only the GM's own choice of ability, so that is all it counts
const editSig = () => JSON.stringify({ m: editedMonster.value, a: editedAbilities.value, x: editedActions.value, l: editedLegendaryActions.value, s: editedAttributes.value },
    (k, v) => (k === '_link' ? (v?.userSet ? (v.ability ?? 'none') : undefined) : v === '' ? undefined : v));
const hasUnsavedChanges = computed(() => isEditing.value && editSig() !== editSnapshot);
// exposed after everything it names is declared (a setup-time reference to a later `const` throws)
defineExpose({ startEdit: () => enterEditMode(), saveEdit: () => saveChanges(), cancelEdit: () => cancelChanges(), isEditing, hasUnsavedChanges, focusStat: (key) => focusStat(key) });

// A CR CHANGE (Part C, 3 December): the numbers that follow from proficiency move on the rows, the saving throw and
// skill lines, and proficiency itself; the check re-judges at the new CR; the page says what moved. `crMemo` keeps each
// save's and skill's multiple of proficiency for this edit, so changing back is exact.
let crMemo = {};
const crOptionNow = computed(() => { const k = crKeyOf(editedMonster.value.challenge_rating); return k ? crOption2014(k) : editedMonster.value.challenge_rating; });
function onCrChange(option) {
    const key = crKeyOf(option);
    if (!key) return;
    const scores = Object.fromEntries(editedAttributes.value.map((x) => [x.stat, clampScore(x.base)]));
    const { sheet, summary } = changeCr2014({ ...editedMonster.value, abilities: editedAbilities.value, actions: editedActions.value, legendary_actions: editedLegendaryActions.value }, key, crMemo, scores);
    for (const f of ['challenge_rating', 'proficiency_bonus', 'saving_throws', 'skills']) if (sheet[f] !== undefined) editedMonster.value[f] = sheet[f];
    editedAbilities.value = sheet.abilities; editedActions.value = sheet.actions; editedLegendaryActions.value = sheet.legendary_actions;
    emit('cr-change', summary);
}

const saveChanges = () => {
    // Filter out abilities, actions, and legendary actions with blank names or descriptions
    const filteredAbilities = editedAbilities.value.filter(ability => ability.name.trim() !== '' && ability.description.trim() !== '');
    const filteredActions = editedActions.value.filter(action => action.name.trim() !== '' && action.description.trim() !== '');
    const filteredLegendaryActions = editedLegendaryActions.value.filter(action => action.name.trim() !== '' && action.description.trim() !== '');

    // Convert attributes back to the string format before emitting
    editedMonster.value.attributes = editedAttributes.value.map(stat => {
        const base = clampScore(stat.base); // no score below 1 or above 30 is saved
        const modifier = calculateModifier(base);
        return `${stat.stat} ${base} (${modifier >= 0 ? '+' : ''}${modifier})`;
    }).join(', ');

    // the user's own choice of ability is kept on the row (Part E3); an inferred one is not written
    for (const e of [...filteredAbilities, ...filteredActions, ...filteredLegendaryActions]) {
        if (e._link?.userSet) e.ability = e._link.ability ?? 'none';
        delete e._link;
    }

    // the floors (no armor class or hit points below 1)
    editedMonster.value.armor_class = floorLeading(editedMonster.value.armor_class, FLOOR.ac);
    editedMonster.value.hit_points = floorLeading(editedMonster.value.hit_points, FLOOR.hp);

    // Update the monster object with filtered lists
    editedMonster.value.abilities = filteredAbilities;
    editedMonster.value.actions = filteredActions;
    editedMonster.value.legendary_actions = filteredLegendaryActions;

    // Emit the updated monster object
    isEditing.value = false;
    emit('update-monster', editedMonster.value);
};

const cancelChanges = () => {
    isEditing.value = false;
    maOpen.value = false;
    maDrop.value = null;
    loadFrom(props.monster);
};
async function generateLegendaryActions() {
    if (!props.premium) {
        alert('AI re-rolls in edit mode are available to premium supporters.');
        return;
    }
    try {
        loadingLegendaryActions.value = true;
        editedLegendaryActions.value = await rerollSection(
            rerollContext(),
            { kind: 'legendary', degraded: isDegradedMode() },
            (p, v) => generateGptResponse(p, v, 3),
        );
    } catch (e) {
        logger.error('Error regenerating legendary actions:', e);
        alert('Failed to regenerate legendary actions. Please try again.');
    } finally {
        loadingLegendaryActions.value = false;
    }
}
async function generateActions() {
    if (!props.premium) {
        alert('AI re-rolls in edit mode are available to premium supporters.');
        return;
    }
    try {
        loadingActions.value = true;
        editedActions.value = await rerollSection(
            rerollContext(),
            { kind: 'actions', degraded: isDegradedMode() },
            (p, v) => generateGptResponse(p, v, 3),
        );
    } catch (e) {
        logger.error('Error regenerating actions:', e);
        alert('Failed to regenerate actions. Please try again.');
    } finally {
        loadingActions.value = false;
    }
}
async function generateAbilities() {
    if (!props.premium) {
        alert('AI re-rolls in edit mode are available to premium supporters.');
        return;
    }
    try {
        loadingAbilities.value = true;
        editedAbilities.value = await rerollSection(
            rerollContext(),
            { kind: 'abilities', degraded: isDegradedMode() },
            (p, v) => generateGptResponse(p, v, 3),
        );
    } catch (e) {
        logger.error('Error regenerating abilities:', e);
        alert('Failed to regenerate abilities. Please try again.');
    } finally {
        loadingAbilities.value = false;
    }
}

const legendaryOwnerName = computed(() => {
    // Strip any leading article so a saved "The Hanging Shroud" doesn't
    // render as "The the hanging shroud".
    const name = props.monster?.name?.trim().replace(/^the\s+/i, '');
    // a person's name stays a name ("Aurex the Deathless" → "Aurex"); a creature's reads as the creature (critic's audit 2026-10-02: "The aurex the deathless can take 3 legendary actions")
    const epithet = /^([A-Z][\w'-]+)\s+(?:the|of)\s+/.exec(name ?? '');
    if (epithet) return epithet[1];
    // the rows' own short form when the block carries one ("the marshal", not "the ashen marshal" — critic's release audit 2026-10-03)
    const inline = String(props.monster?.inline ?? '').trim();
    if (inline) return inline.charAt(0).toUpperCase() + inline.slice(1);
    return name ? `The ${name.toLowerCase()}` : 'The monster';
});

// Current edit-state monster for re-roll context: the engine needs the
// LIVE entry lists (for name references), not the pre-edit snapshot.
function rerollContext() {
    return {
        ...editedMonster.value,
        abilities: editedAbilities.value,
        actions: editedActions.value,
        legendary_actions: editedLegendaryActions.value,
    };
}

async function regenerateAbility(index) {
    if (!props.premium) {
        alert('AI re-rolls in edit mode are available to premium supporters.');
        return;
    }
    const currentAbility = editedAbilities.value[index];
    try {
        loadingAbilityIndices.value.add(index);
        const newAbility = await rerollEntry(
            rerollContext(),
            { kind: 'ability', current: currentAbility, degraded: isDegradedMode() },
            (p, v) => generateGptResponse(p, v, 3),
        );
        editedAbilities.value[index] = newAbility;
    } catch (e) {
        logger.error('Error regenerating ability:', e);
        alert('Failed to regenerate ability. Please try again.');
    } finally {
        loadingAbilityIndices.value.delete(index);
    }
}

async function regenerateAction(index) {
    if (!props.premium) {
        alert('AI re-rolls in edit mode are available to premium supporters.');
        return;
    }
    const currentAction = editedActions.value[index];
    try {
        loadingActionIndices.value.add(index);
        const newAction = await rerollEntry(
            rerollContext(),
            { kind: 'action', current: currentAction, degraded: isDegradedMode() },
            (p, v) => generateGptResponse(p, v, 3),
        );
        editedActions.value[index] = newAction;
    } catch (e) {
        logger.error('Error regenerating action:', e);
        alert('Failed to regenerate action. Please try again.');
    } finally {
        loadingActionIndices.value.delete(index);
    }
}

async function regenerateLegendaryAction(index) {
    if (!props.premium) {
        alert('AI re-rolls in edit mode are available to premium supporters.');
        return;
    }
    const currentAction = editedLegendaryActions.value[index];
    try {
        loadingLegendaryActionIndices.value.add(index);
        const newAction = await rerollEntry(
            rerollContext(),
            { kind: 'legendary', current: currentAction, degraded: isDegradedMode() },
            (p, v) => generateGptResponse(p, v, 3),
        );
        editedLegendaryActions.value[index] = newAction;
    } catch (e) {
        logger.error('Error regenerating legendary action:', e);
        alert('Failed to regenerate legendary action. Please try again.');
    } finally {
        loadingLegendaryActionIndices.value.delete(index);
    }
}

// Set up ResizeObserver to measure container width
onMounted(() => {
    if (containerRef.value) {
        const observer = new ResizeObserver(entries => {
            containerWidth.value = entries[0].contentRect.width;
            // Emit whether column switching is available
            emit('can-switch-columns', containerWidth.value >= 700);
        });
        observer.observe(containerRef.value);

        onBeforeUnmount(() => {
            observer.disconnect();
        });
    }
});

// Switch to one column when container is too narrow (< 700px)
const columns = computed(() => {
    return containerWidth.value < 700 ? 'one_column' : props.columns;
});
</script>


<style scoped lang="scss">
input,
textarea,
select {
    border: 1px solid #cbab77;
    background-color: var(--par-color-surface-card, #FEFBF4);
    padding: .75rem;
    font-size: 14px;

    &:focus {
        outline: none;
        box-shadow: inset 0 0 0 0.1rem #facc81;
    }
}

.regenerate-button {
    margin: 1rem 0;
}

textarea {
    height: 75px;
}

.container {
    display: grid;
    justify-content: center;
    background: #FDF1DC;
    background-image: url('https://cros.land/wp-content/uploads/2023/06/parchment-fee031d8.jpg');
    background-blend-mode: overlay;
    background-attachment: fixed;
    margin: 2rem auto;
    padding: 16px 24px;
    box-shadow: 1px 4px 14px #888;
    position: relative;

    &.one_column {
        grid-template-columns: 1fr;
        width: 425px;
        max-width: calc(100vw - 2rem);
    }

    &.two_columns {
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
    }
}


.solo-note {
    grid-column: 1 / -1;
    margin: 0;
    font-size: 13px;
    font-style: italic;
    color: #7A200D;
}

.statblock {
    font-family: 'Noto Sans', 'Myriad Pro', Calibri, Helvetica, Arial, sans-serif;
    text-align: left;
    font-size: 14px;
    line-height: 1.2em;
    display: block;
    box-sizing: border-box;

    h3 {
        border-bottom: 2px solid #922610;
        color: #922610;
        font-size: 24px;
        font-variant: small-caps;
        font-weight: 400;
        letter-spacing: .1rem;
        margin: 20px 0 0;
        padding: 0 0 10px;
        text-indent: .5rem;
    }

    .statblock-p {
        margin: 1rem 0;
    }
}

.creature-heading {
    margin: 1rem 0;

    h1 {
        font-family: 'Libre Baskerville', 'Lora', 'Calisto MT', 'Bookman Old Style', Bookman, 'Goudy Old Style', Garamond, 'Hoefler Text', 'Bitstream Charter', Georgia, serif;
        color: #922610;
        font-size: 24px;
        line-height: 1.4em;
        margin: 10px 0 0;
        letter-spacing: 1px;
        font-variant: small-caps;
        font-weight: bold;
    }

    h2 {
        font-family: 'Noto Sans', 'Myriad Pro', Calibri, Helvetica, Arial, sans-serif;
        font-weight: normal;
        font-style: italic;
        font-size: 14px;
        line-height: 1.2em;
        margin: 0;
    }

    .editing {
        display: flex;
        flex-direction: column;
    }
}

.input-name {
    font-size: 1.5em;
    margin-bottom: 8px;
    padding: 10px;
    flex-grow: 1;
    width: 100%;
}

.input-type {
    width: 100%;
}

/* Edit mode helps (Part E): a finding beside the row it is about, the hit point fixes, an attack row's ability. */
.edit-inline {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.4rem 0.8rem;
    margin: 0.4rem 0 0.6rem;
    font-size: 1.3rem;
    list-style: none;
}
.edit-inline__msg {
    margin: 0.2rem 0;
    padding: 0.3rem 0.6rem;
    border-radius: var(--par-radius-sm);
    background: var(--par-color-verdict-off-bg);
    color: var(--par-color-verdict-off-text);
}
.edit-inline__label { display: inline-flex; align-items: center; gap: 0.4rem; color: var(--par-color-text-secondary); }
.edit-inline__select {
    font: inherit;
    padding: 0.2rem 0.4rem;
    border: 1px solid var(--par-color-border-strong);
    border-radius: var(--par-radius-sm);
    background: var(--par-color-surface);
    color: var(--par-color-text);
}
.edit-inline__note { font-style: italic; color: var(--par-color-text-secondary); }
/* the balance check beside the fields (3 December): quiet inside the band, tinted outside, far beyond the books */
/* THE NOTE UNDER A FIELD (the owner, 3 December): the input and its note share one growing column, so the note sits
   under the input on its left edge, in the form hint's style (ParField's); an outside-the-band note keeps its tone */
/* the label lines up with the input's text, not the middle of the input and its note */
.property-line.editing.property-line--field { align-items: baseline; }
.edit-field { flex: 1 1 auto; display: flex; flex-direction: column; align-items: stretch; min-width: 0; }
.edit-fieldline { display: block; margin: 0.2rem 0 0; font-family: var(--par-font-serif); font-size: 1.2rem; font-style: italic; line-height: 1.35; color: var(--par-color-text-secondary); }
.edit-fieldline--quiet, .edit-fieldline--neutral { color: var(--par-color-text-secondary); }
.edit-fieldline--off { color: var(--par-color-verdict-off-text); font-weight: 600; }
.edit-fieldline--far { color: var(--par-color-verdict-far-text); font-weight: 600; }
.edit-fieldline__term { padding: 0; background: none; border: 0; font: inherit; color: inherit; cursor: help; text-decoration: underline dotted; text-underline-offset: 0.3rem; }
.edit-actions-line { break-inside: avoid; margin: 0 0 0.8rem; padding: 0.6rem 0.8rem; border-radius: var(--par-radius-sm); background: var(--par-color-surface); font-size: 1.3rem; list-style: none; }
.edit-actions-line:focus { outline: 2px solid var(--color-action-rest); outline-offset: 2px; }
.edit-actions-line__stat { margin: 0.1rem 0; }
.edit-actions-line__rounds { margin: 0.3rem 0 0; font-style: italic; color: var(--par-color-text-secondary); }
/* A ROW'S PART IN THE NUMBERS, as a note under the row (the owner, 3 December: the filled chips "almost look like a
   button"): plain sentences in the form hint's style, one after another; nothing on the line is pressable */
.edit-tags { margin: 0.2rem 0 0.6rem; font-family: var(--par-font-serif); font-size: 1.2rem; font-style: italic; line-height: 1.35; color: var(--par-color-text-secondary); list-style: none; }
.edit-tag { padding: 0; border: 0; background: none; font: inherit; color: inherit; }
/* a row whose numbers just followed its ability score flashes once (the owner, 2 December) */
.edit-flash { animation: edit-flash 1.2s ease-out; }
@keyframes edit-flash { from { background-color: var(--par-color-verdict-off-bg); } to { background-color: transparent; } }
textarea.edit-flash { animation-name: edit-flash-box; }
@keyframes edit-flash-box { from { background-color: var(--par-color-verdict-off-bg); } to { background-color: var(--par-color-surface); } }
@media (prefers-reduced-motion: reduce) { .edit-flash { animation: none; } }

.add-button,
.entry-btn {
    background-color: var(--par-color-surface-card, #FEFBF4);
    color: #8d7349;
    font-weight: bold;
    border: 1px solid #cbab77;
    padding: .5rem;
    cursor: pointer;
    border-radius: 3px;

    &:hover {
        background-color: #cbab77;
        color: var(--par-color-surface-card, #FEFBF4);
        transition: .3s, color .3s;
    }

    &:focus {
        outline: 2px solid #facc81;
    }
}

.add-button {
    margin-bottom: 1rem;
    width: 100%;
}

/* Per-entry edit bar — same pattern as the 2024 card: name input flanked by
   Re-roll and ✕ on one row, the description textarea below. */
.entry-bar {
    display: flex;
    gap: .5rem;
    margin-bottom: .4rem;

    .entry-name {
        flex: 1;
        font-weight: bold;
        min-width: 0;
    }
}

/* ✕ delete is a fixed square (matching the 2024 card's edit surface) so the
   hit target is predictable and visually consistent across both cards. */
.entry-btn--danger {
    color: #a03333;
    width: 3.2rem;
    padding: .5rem 0;
    text-align: center;
    flex-shrink: 0;
}

.entry-btn:disabled {
    opacity: .6;
    cursor: default;
}

.tapered-rule {
    display: block;
    width: 100%;
    height: .4rem;
    border: none;
    color: #922610;
    fill: #922610;
}

.property-block {
    padding: 1rem .2rem;

    h4,
    p {
        display: inline;
        font-size: 14px;
        line-height: 1.2em;
    }

    h4 {
        color: #7A200D;
    }

    p {
        color: #922610;
    }
}

.property-line {
    h4 {
        margin: 0;
        white-space: nowrap;
    }

    p {
        margin: 0 .5rem;
    }

    &.editing {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: .5rem;

        input {
            flex-grow: 1;
        }
    }
}

.scores {
    width: 90%;
    text-align: center;
    margin: 1rem auto;

    input {
        width: 50px;
        text-align: center;
    }

    td.editing {
        padding: 1px;
    }
}

.abilities {
    font-size: 14px;
    list-style-type: none;
    /* Cancel the UA's default ul indent with padding, NOT a negative margin —
       margin-left: -3.8rem widened the box past its grid column, laying an
       invisible pointer-trap over the neighboring column's ✕ buttons. */
    padding-left: 0;

    li {
        margin: 1rem 0;
        list-style-type: none;
    }

    li > span {
        /* Official 2014 spellcasting descriptions carry newline-separated
           tiers ("At will: ...\n\n3/day each: ..."); collapsing the
           newlines runs the whole spell list into one line. */
        white-space: pre-line;
    }

    strong {
        font-style: italic;
    }

    .ability-forms li {
        display: flex;
        flex-direction: column;
        gap: .75rem;
        margin-bottom: 2rem;
        list-style-type: none;
    }
}

@media screen and (max-width: 855px) {
    .container {
        background-image: none;

        &.one_column {
            width: inherit;
        }
    }
}

/* Footer bar for card actions. Wraps at any width: the action group and the
   trailing Delete stay on one line when there's room and flow onto further
   lines when there isn't (narrow viewports, more actions) instead of
   overflowing the card edge. */
.card-footer-bar {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
    padding: 1rem 1.5rem;
    border-top: 1px solid #e0d6c2;
    background: rgba(0, 0, 0, 0.02);
    margin: 0 -24px -16px -24px; /* Extend to edges of container (container has 24px horizontal, 16px bottom padding) */
}

/* In two-column layout, footer spans both columns */
.container.two_columns .card-footer-bar {
    grid-column: span 2;
}

.card-footer-bar__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem;
}
</style>