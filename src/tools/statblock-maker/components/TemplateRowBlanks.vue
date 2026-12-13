<template>
  <!-- the blanks in one row, filled where they sit (board: "Blanks in this row") -->
  <div v-if="kinds.length" class="row-blanks" :data-testid="`row-blanks-${row.id}`">
    <span class="row-blanks__label">Blanks in this row</span>
    <template v-for="kind in kinds" :key="kind">
      <ParCardButton v-if="kind === 'spell_at_will'" size="small" :data-testid="`choose-spells-${row.id}`" @click="api.openSpellOn(row)">Choose spells</ParCardButton>
      <template v-else-if="kind === 'spell_daily'" />
      <label v-else class="row-blanks__one">
        <span>{{ BLANK_NAMES[kind].toLowerCase() }}</span>
        <BlankPicker :kind="kind" :label="`${row.name}: ${BLANK_NAMES[kind]}`" :testid="`row-blank-${kind}-${row.id}`"
          :no-second="kind !== 'damage_type_2' || offersNoSecondType(draft, row.id)" @pick="(v) => fill(kind, v)" />
      </label>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { ParCardButton } from '@/parchment';
import BlankPicker from './BlankPicker.vue';
import { blankKindsIn, fillBlankInPlace, offersNoSecondType, BLANK_NAMES } from '../templates/template-sheet.mjs';

const props = defineProps({
  draft: { type: Object, required: true },
  row: { type: Object, required: true },
  api: { type: Object, required: true },
});
const kinds = computed(() => blankKindsIn(props.row));
const fill = (kind, value) => fillBlankInPlace(props.draft, { kind, value, rowId: props.row.id });
</script>

<style scoped>
.row-blanks { display: flex; flex-wrap: wrap; align-items: center; gap: 0.8rem 1.4rem; margin-top: 0.6rem; }
.row-blanks__label { font-size: 1.1rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--color-action-hover); }
.row-blanks__one { display: inline-flex; align-items: center; gap: 0.6rem; font-size: 1.4rem; }
</style>
