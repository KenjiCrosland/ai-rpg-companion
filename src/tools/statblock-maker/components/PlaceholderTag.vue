<template>
  <span v-if="isPlaceholderName(draft, row.id)" class="ph-tag" :data-testid="`placeholder-${row.id}`">placeholder name</span>
</template>

<script setup>
/** beside a row's name while it is still the template's own */
import { isPlaceholderName } from '../templates/template-sheet.mjs';

defineProps({ draft: { type: Object, required: true }, row: { type: Object, required: true } });
</script>

<style scoped>
.ph-tag {
  flex: 0 0 auto; align-self: center; padding: 0.2rem 0.8rem; border-radius: var(--par-radius-sm);
  font-size: 1.2rem; background: var(--par-color-callout-bg); color: var(--par-color-text-secondary); white-space: nowrap;
}
</style>
