<template>
  <!-- one blank's control: a select for a closed choice, a box for a thrown object -->
  <ParInput v-if="!values" v-model="typed" class="blank-picker blank-picker--text" :aria-label="label" placeholder="a boulder, its spear"
    :data-testid="testid" @keydown.enter.prevent="commit" @blur="commit" />
  <ParSelect v-else :model-value="''" :options="options" :aria-label="label" class="blank-picker" :data-testid="testid"
    @update:model-value="(v) => v && emit('pick', v)" />
</template>

<script setup>
/** pick (value): the GM chose a value for this blank */
import { ref, computed } from 'vue';
import { ParInput, ParSelect } from '@/parchment';
import { valuesFor, NO_SECOND_TYPE } from '../templates/template-sheet.mjs';

const props = defineProps({
  kind: { type: String, required: true },
  label: { type: String, required: true },
  testid: { type: String, default: null },
  /** false where "No second type" has nothing to swap to */
  noSecond: { type: Boolean, default: true },
});
const emit = defineEmits(['pick']);
const values = computed(() => valuesFor(props.kind));
const options = computed(() => [
  { value: '', label: props.kind === 'condition' ? 'Choose a condition' : 'Choose a damage type' },
  ...values.value.filter((v) => v !== NO_SECOND_TYPE || props.noSecond).map((v) => ({ value: v, label: v === NO_SECOND_TYPE ? 'No second type' : v })),
]);
const typed = ref('');
function commit() {
  const v = typed.value.trim();
  if (!v) return;
  emit('pick', v);
  typed.value = '';
}
</script>

<style scoped>
.blank-picker { min-width: 18rem; }
.blank-picker--text { min-width: 22rem; }
</style>
