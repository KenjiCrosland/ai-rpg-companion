<template>
  <div class="ma-row parchment" data-testid="ma-row" :data-state="state">
    <p class="ma-row__sentence"><strong><em>Multiattack.</em></strong> {{ text }}</p>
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
 * THE MULTIATTACK IN THE SHEET EDITOR: its sentence as it prints, Edit and remove, whatever its state ('fields': a form
 * wrote it; 'read': the reader reads its text; 'unread': it does not). No note and no text box here (the owner,
 * 6 December: both were clutter): Edit opens the dialog, which holds the form and writing by hand. No Re-roll: a
 * re-roll returns a sentence, not fields.
 */
import { ParCardButton } from '@/parchment';

defineProps({
  state: { type: String, required: true },
  text: { type: String, default: '' },
});
defineEmits(['edit', 'remove']);
</script>

<style scoped>
.ma-row { display: flex; gap: 1rem; align-items: flex-start; padding: 1.2rem 0; border-top: 1px solid var(--par-color-divider); font-family: var(--par-font-serif); }
.ma-row__sentence { flex: 1; min-width: 0; margin: 0; line-height: 1.6; color: var(--par-color-text); }
.ma-row__buttons { display: flex; gap: 0.4rem; flex-shrink: 0; }
.ma-row__remove { width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--par-color-border-strong); border-radius: var(--par-radius-sm); background: transparent; color: var(--par-color-text-secondary); cursor: pointer; }
.ma-row__remove:hover { background: var(--par-color-action-destructive-hover); color: var(--par-color-destructive); }
</style>
