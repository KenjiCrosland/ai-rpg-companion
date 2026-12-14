<template>
  <!-- THE BLANK SHEET START (plans/HANDOFF-maker-blank-sheet-order-2026-12-14.md; board project/Maker.dc.html): the rules,
       and a button. Nothing else. -->
  <section class="blank parchment" aria-label="Start a blank sheet" data-testid="blank-start">
    <ParSwitch v-model="is2024" data-testid="blank-rules" off-label="2014 rules" on-label="2024 rules" aria-label="Use 2024 rules" />
    <ParButton variant="primary" data-testid="blank-open" @click="emit('open', { edition: is2024 ? '2024' : '2014' })">Start blank</ParButton>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { ParButton, ParSwitch } from '@/parchment';

/** open ({ edition }): save a blank sheet in these rules and open it */
const emit = defineEmits(['open']);
const is2024 = ref(true);
</script>

<style scoped>
.blank {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1.2rem 2rem; padding: 2rem 2.4rem;
  background: var(--par-color-surface-card); border: 0.5px solid var(--par-color-border-strong); border-radius: var(--par-radius-lg);
  box-shadow: var(--par-color-card-shadow);
}
</style>
