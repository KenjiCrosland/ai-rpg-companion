<template>
  <div class="ma-row parchment" data-testid="ma-row" :data-state="state">
    <div class="ma-row__body">
      <p class="ma-row__sentence"><strong><em>Multiattack.</em></strong> {{ text }}</p>
      <p v-if="state === 'read'" class="ma-row__note" data-testid="ma-read-note">
        Read from the text. Check it with Edit; saving the form writes the sentence for you.
        <button type="button" class="ma-row__link" data-testid="ma-hand" @click="$emit('hand-edit')">Edit the text by hand instead</button>
      </p>
    </div>
    <div class="ma-row__buttons">
      <ParCardButton variant="affirmative" size="small" data-testid="ma-edit" @click="$emit('edit')">Edit</ParCardButton>
      <button type="button" class="ma-row__remove" aria-label="Remove Multiattack" data-testid="ma-remove" @click="$emit('remove')">
        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8" /></svg>
      </button>
    </div>
  </div>
</template>

<script setup>
/**
 * THE MULTIATTACK ON THE CARD IN EDIT MODE (action forms, stage 1, section 3): its sentence as it prints, Edit and
 * remove. `state` is 'fields' (a form wrote it) or 'read' (read from the text, to be checked); a row the reader cannot
 * read is not shown here: the card keeps its text box for it. No Re-roll: a re-roll returns a sentence, not fields.
 */
import { ParCardButton } from '@/parchment';

defineProps({
  state: { type: String, required: true },
  text: { type: String, default: '' },
});
defineEmits(['edit', 'remove', 'hand-edit']);
</script>

<style scoped>
.ma-row { display: flex; gap: 1rem; align-items: flex-start; padding: 0.6rem 0; border-top: 1px solid var(--par-color-divider); font-family: var(--par-font-serif); }
.ma-row__body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 0.35rem; }
.ma-row__sentence { margin: 0; line-height: 1.6; color: var(--par-color-text); }
.ma-row__note { margin: 0; align-self: flex-start; padding: 0.25rem 0.5rem; border-radius: var(--par-radius-sm); background: var(--par-color-verdict-neutral-bg); font-family: var(--par-font-sans); font-size: 13px; color: var(--par-color-text-secondary); }
.ma-row__link { padding: 0; border: none; background: none; color: var(--par-color-action-primary); font: inherit; text-decoration: underline; cursor: pointer; }
.ma-row__buttons { display: flex; gap: 0.4rem; flex-shrink: 0; }
.ma-row__remove { width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--par-color-border-strong); border-radius: var(--par-radius-sm); background: transparent; color: var(--par-color-text-secondary); cursor: pointer; }
.ma-row__remove:hover { background: var(--par-color-action-destructive-hover); color: var(--par-color-destructive); }
</style>
