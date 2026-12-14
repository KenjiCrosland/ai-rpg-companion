<template>
    <div ref="containerRef" :style="widthStyle" :class="isEditing ? 'editor-host' : `container ${columns}`">
        <!-- EDIT MODE IS THE SHEET EDITOR (scripts/smoke-evidence/HANDOFF-sheet-editor-report-2026-12-06.md): one column of labelled fields in
             place of the card, the same for both editions. -->
        <SheetEditor v-if="isEditing" ref="editorRef" :monster="monster" :premium="premium" :ai="ai"
            @save="onEditorSave" @cancel="endEdit" @live-check="(r) => emit('live-check', r)" @cr-change="(s) => emit('cr-change', s)" />
        <template v-else>
        <!-- Spec contract (archetype-chassis-spec solo_warning), mirrored
             from Statblock2024: support monsters flag their solo weakness. -->
        <p v-if="monster && monster.archetype === 'support' && !loadingPart1" class="solo-note">
            Support monsters underperform their CR when fought alone — pair with other creatures.
        </p>
        <div v-if="!loadingPart1" class="statblock">
            <div class="creature-heading">
                <h1>{{ monster.name }}</h1>
                <h2>{{ monster.type_and_alignment }}</h2>
            </div>

            <svg height="5" width="100%" class="tapered-rule">
                <polyline points="0,0 400,2.5 0,5"></polyline>
            </svg>

            <!-- Property Block -->
            <div class="property-block">
                <div class="property-line">
                    <h4>Armor Class</h4>
                    <p>{{ monster.armor_class }}</p>
                </div>
                <div class="property-line">
                    <h4>Hit Points: </h4>
                    <p>{{ monster.hit_points }}</p>
                </div>
                <div class="property-line">
                    <h4>Speed: </h4>
                    <p>{{ monster.speed }}</p>
                </div>

                <!-- Stat Block -->
                <table class="scores">
                    <tbody>
                        <tr>
                            <th v-for="(stat, key) in viewAttributes" :key="key">
                                <h4>{{ stat.stat }}</h4>
                            </th>
                        </tr>
                        <tr>
                            <td v-for="(stat, key) in viewAttributes" :key="key">
                                <p>{{ statDisplay(stat.base) }}</p>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <template v-for="[field, label] in OPTIONAL_LINES" :key="field">
                    <div v-if="present(monster[field])" class="property-line">
                        <h4>{{ label }} </h4>
                        <p>{{ monster[field] }}</p>
                    </div>
                </template>
                <div class="property-line">
                    <h4>Senses: </h4>
                    <p>{{ monster.senses }}</p>
                </div>
                <div class="property-line">
                    <h4>Languages: </h4>
                    <p>{{ monster.languages }}</p>
                </div>
                <div class="property-line">
                    <h4>Challenge</h4>
                    <p>{{ monster.challenge_rating }}</p>
                </div>
                <div class="property-line">
                    <h4>Proficiency Bonus:</h4>
                    <p>{{ monster.proficiency_bonus }}</p>
                </div>
            </div>

            <svg height="5" width="100%" class="tapered-rule">
                <polyline points="0,0 400,2.5 0,5"></polyline>
            </svg>

            <ul class="abilities">
                <div>
                    <li v-for="(ability, index) in viewAbilities" :key="index">
                        <strong>{{ nameWithStop(ability.name) }} </strong>
                        <span v-html="mdInline(ability.description)"></span>
                    </li>
                </div>
            </ul>

        </div>

        <div v-if="loadingPart1" class="statblock">
            <StatblockSkeletonPtOne />
        </div>

        <div v-if="!loadingPart2" class="statblock">
            <h3>Actions</h3>
            <ul class="abilities">
                <div>
                    <li v-for="(action, index) in viewActions" :key="'action-' + index">
                        <strong>{{ action.name }}: </strong>
                        <span v-html="mdInline(action.description)"></span>
                    </li>
                </div>
            </ul>
            <div v-if="viewLegendary.length > 0">
                <h3>Legendary Actions</h3>
                <!-- Official 2014 convention: 3 uses per round regardless of
                     how many options are listed; named, not "The monster". -->
                <p class="statblock-p">{{ legendaryOwnerName }} can take 3
                    legendary actions, choosing from the options below. Only one legendary action
                    option can be used at a time and only at the end of another creature's turn.
                    {{ legendaryOwnerName }} regains spent legendary actions at the start of its turn.</p>
                <ul class="abilities">
                    <li v-for="(action, index) in viewLegendary" :key="'legendary-' + index">
                        <strong>{{ action.name }}: </strong>
                        <span v-html="mdInline(action.description)"></span>
                    </li>
                </ul>
            </div>
        </div>

        <div v-if="loadingPart2" class="statblock">
            <StatblockSkeletonPtTwo />
        </div>

        <!-- Footer Bar — same chrome as Statblock2024.vue -->
        <div v-if="monster && !loadingPart2 && !readonly" class="card-footer-bar">
            <div class="card-footer-bar__actions">
                <!-- Edit, Use in encounter and Export moved to the sheet bar above the card (Release 1, Part C). -->
                <CardFooterAction @click="$emit('move-to-folder')">
                    <template #icon>📁</template>
                    Move to folder
                </CardFooterAction>


                <CardFooterAction v-if="toolLinks" @click="$emit('create-npc')" data-testid="card-create-npc">
                    <template #icon>👤</template>
                    {{ createNpcButtonText }}
                </CardFooterAction>

                <CardFooterAction v-if="ai" @click="$emit('toggle-regenerate')">
                    <template #icon>🔄</template>
                    Regenerate
                </CardFooterAction>

            </div>

            <CardFooterAction @click="$emit('delete')" variant="danger" data-testid="delete-statblock">
                <template #icon>🗑️</template>
                Delete
            </CardFooterAction>
        </div>
        </template>
    </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick, defineAsyncComponent } from 'vue';
import CardFooterAction from './CardFooterAction.vue';
import StatblockSkeletonPtOne from './StatblockSkeletonPtOne.vue';
import StatblockSkeletonPtTwo from './StatblockSkeletonPtTwo.vue';
// the sheet editor loads with edit mode, not with every tool that shows a card
const loadSheetEditor = () => import('@/tools/statblock-generator/components/SheetEditor.vue');
const SheetEditor = defineAsyncComponent(loadSheetEditor);

// Inline markdown for 2014 descriptions (owner 2026-09-14: "use markdown
// formatting so we don't see asterisks") — spell names arrive as *bestow
// curse* from the edition conversion, print's own italic convention.
// HTML-escape FIRST: descriptions are LLM/user text, never trusted markup.
const mdInline = (t) => String(t ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');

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
    /** false on a page with no AI (the maker, 13 December 2026): no Regenerate, and the editor offers no re-roll */
    ai: { type: Boolean, default: true },
    /** false on the maker: no "Create NPC", a link into another tool (the maker stands apart from the AI tools (the owner, 13 December 2026; plans/HANDOFF-maker-stands-apart-order-2026-12-13.md)) */
    toolLinks: { type: Boolean, default: true },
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

// Helper function to calculate modifier
const calculateModifier = (stat) => Math.floor((stat - 10) / 2);

// Helper function to display stat with modifier
const statDisplay = (base) => {
    const modifier = calculateModifier(base);
    return `${base} (${modifier >= 0 ? '+' : ''}${modifier})`;
};

// THE SHEET AS IT PRINTS: its rows, and its scores read off the ability line ("STR 16 (+3), …")
const viewAbilities = computed(() => props.monster?.abilities ?? []);
const viewActions = computed(() => props.monster?.actions ?? []);
const viewLegendary = computed(() => props.monster?.legendary_actions ?? []);
const viewAttributes = computed(() => String(props.monster?.attributes ?? '').split(',').filter((a) => a.trim()).map((attr) => {
    const [stat, base] = attr.trim().split(' ');
    const match = String(base ?? '').match(/\d+/);
    return { stat: stat || '', base: match ? parseInt(match[0], 10) : 10 };
}));
// the lines a 2014 sheet prints only when it has them ("None" is its empty)
const OPTIONAL_LINES = [['skills', 'Skills:'], ['saving_throws', 'Saving Throws:'], ['damage_vulnerabilities', 'Damage Vulnerabilities:'],
    ['damage_resistances', 'Damage Resistances:'], ['damage_immunities', 'Damage Immunities:'], ['condition_immunities', 'Condition Immunities:']];
const present = (v) => !!v && v.length > 0 && v !== 'None';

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

// ---------------------------------------------------------------------------
// EDIT MODE (scripts/smoke-evidence/HANDOFF-sheet-editor-report-2026-12-06.md): the card hands the sheet to the sheet editor and keeps only
// the calls the page makes on it (the bar's Edit and Save, the guard's unsaved-changes question, the check's jumps).
// ---------------------------------------------------------------------------
const isEditing = ref(false);
const editorRef = ref(null);
const startEdit = () => { isEditing.value = true; };
const endEdit = () => { isEditing.value = false; };
// false when an open row form could not be applied yet: nothing was saved and edit mode stays
const saveEdit = () => (editorRef.value ? editorRef.value.save() : undefined);
const cancelEdit = () => { endEdit(); };
function onEditorSave(sheet) {
    emit('update-monster', sheet);
    endEdit();
}
const hasUnsavedChanges = computed(() => isEditing.value && !!editorRef.value?.hasUnsavedChanges);
// the editor loads on demand: a jump made as edit mode opens waits for it (or for edit mode to end)
const editorReady = () => (editorRef.value ? Promise.resolve() : new Promise((resolve) => {
    const stop = watch([editorRef, isEditing], ([e, on]) => { if (e || !on) { stop(); resolve(); } });
}));
async function focusStat(key) {
    if (!isEditing.value) return;
    await editorReady();
    await nextTick();
    editorRef.value?.focusStat(key);
}
// leaving edit mode clears the live check the editor handed up
watch(isEditing, (on) => { if (!on) emit('live-check', null); });
// THE BACKSTOP: a new selection while editing ends edit mode; nothing is written (3 December)
watch(() => props.editKey, (key, was) => { if (isEditing.value && key !== was) cancelEdit(); });
defineExpose({ startEdit, saveEdit, cancelEdit, isEditing, hasUnsavedChanges, focusStat });

// Set up ResizeObserver to measure container width
onMounted(() => {
    // a card that can be edited fetches the editor now, so Edit opens it without a wait (other tools pass `readonly`)
    if (!props.readonly) loadSheetEditor().catch(() => {});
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
/* while editing, the sheet editor takes the card's place (scripts/smoke-evidence/HANDOFF-sheet-editor-report-2026-12-06.md) */
.editor-host {
    width: 100%;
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

}

.scores {
    width: 90%;
    text-align: center;
    margin: 1rem auto;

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