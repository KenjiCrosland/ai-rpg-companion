<template>
  <!-- above a pasted sheet's bar: where it came from, and the text as pasted, read-only (a second copy can't be made here) -->
  <div class="porigin" data-testid="paste-origin">
    <p class="porigin__line">
      <span class="porigin__badge">Pasted · {{ origin.edition }} rules</span>
      <button type="button" class="porigin__link" :aria-expanded="shown ? 'true' : 'false'" data-testid="paste-view"
        @click="shown = !shown">{{ shown ? 'Hide the pasted text' : 'View the pasted text' }}</button>
    </p>
    <pre v-if="shown" class="porigin__text" data-testid="paste-text">{{ origin.text }}</pre>
  </div>
</template>

<script setup>
import { ref } from 'vue';

defineProps({ origin: { type: Object, required: true } });
const shown = ref(false);
</script>

<style scoped>
.porigin { display: flex; flex-direction: column; gap: 0.8rem; margin-bottom: 0.8rem; }
.porigin__line { margin: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 0.8rem 1.4rem; font-size: 1.45rem; }
.porigin__badge { padding: 0.3rem 1rem; border-radius: var(--par-radius-md); background: var(--par-color-readaloud-bg); color: var(--color-action-active); font-weight: 600; }
.porigin__link { background: none; border: 0; padding: 0; cursor: pointer; font: inherit; color: var(--color-action-hover); text-decoration: underline; }
.porigin__link:focus-visible { outline: 2px solid var(--color-action-hover); outline-offset: 2px; }
.porigin__text {
  margin: 0; max-height: 32rem; overflow: auto; padding: 1.2rem 1.4rem; white-space: pre-wrap;
  font-family: var(--par-font-sans); font-size: 1.3rem; line-height: 1.5; color: var(--par-color-text);
  background: var(--par-color-surface); border: 1px solid var(--par-color-border); border-radius: var(--par-radius-md);
}
</style>
