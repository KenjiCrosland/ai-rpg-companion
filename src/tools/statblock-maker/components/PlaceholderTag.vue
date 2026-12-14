<template>
  <span v-if="row ? isPlaceholderName(draft, row.id) : isPlaceholderSheetName(draft)" class="ph-tag"
    :data-testid="row ? `placeholder-${row.id}` : 'placeholder-name'">placeholder name</span>
</template>

<script setup>
/** beside a row's name while it is still the template's own; with no row, beside the sheet's name while it is the one it arrived with */
import { isPlaceholderName, isPlaceholderSheetName } from '../templates/template-sheet.mjs';

defineProps({ draft: { type: Object, required: true }, row: { type: Object, default: null } });
</script>

<style scoped>
.ph-tag {
  flex: 0 0 auto; align-self: center; padding: 0.2rem 0.8rem; border-radius: var(--par-radius-sm);
  font-size: 1.2rem; background: var(--par-color-callout-bg); color: var(--par-color-text-secondary); white-space: nowrap;
}
</style>
