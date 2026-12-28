<template>
  <!-- A SHARED MONSTER, FROM A LINK (plans/HANDOFF-checker-front-and-share-order-2026-12-27.md, part 4): shown, not saved.
       The sheet came from the link itself (`decodeShare`, built back from an allow-list), never from a server. -->
  <section class="shared parchment" aria-label="A shared monster" data-testid="shared-monster">
    <header class="shared__head">
      <div class="shared__text">
        <h2 class="shared__title">A shared monster</h2>
        <p class="shared__note">Someone sent you this check. It is not in your library until you save a copy.</p>
      </div>
      <div class="shared__actions">
        <ParButton variant="primary" data-testid="shared-save" @click="$emit('save')">Save a copy to my library</ParButton>
        <ParButton variant="secondary-filled" data-testid="shared-close" @click="$emit('close')">Close</ParButton>
      </div>
    </header>
    <div class="shared__check">
      <BalanceDetails :result="check" id-base="shared" />
    </div>
    <div class="shared__card">
      <Statblock v-if="edition === '2014'" :monster="sheet" :readonly="true" />
      <Statblock2024 v-else :monster="sheet" :readonly="true" :width="850" />
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { ParButton } from '@/parchment';
import Statblock from '@/components/Statblock.vue';
import Statblock2024 from '@/components/Statblock2024.vue';
import BalanceDetails from '@/tools/statblock-generator/components/BalanceDetails.vue';
import { balanceCheck } from '@/tools/statblock-generator/format-2024/balance-check.mjs';

const props = defineProps({
  /** a sheet decoded from a link and sanitized (`decodeShare`) */
  sheet: { type: Object, required: true },
});
defineEmits(['save', 'close']);
const edition = computed(() => (props.sheet.sections ? '2024' : '2014'));
const check = computed(() => balanceCheck(JSON.parse(JSON.stringify(props.sheet)), { edition: edition.value }));
</script>

<style scoped>
.shared {
  display: flex; flex-direction: column; gap: 1.6rem; padding: 2rem 2.4rem;
  background: var(--par-color-surface-card); border: 1px solid var(--par-color-border-strong); border-radius: var(--par-radius-lg);
  box-shadow: var(--par-color-card-shadow);
}
.shared__head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 1.2rem; }
.shared__text { display: flex; flex-direction: column; gap: 0.4rem; min-width: 0; }
.shared__title { margin: 0; font-size: 2rem; font-weight: 600; color: var(--color-action-hover); }
.shared__note { margin: 0; font-size: 1.5rem; color: var(--par-color-text-secondary); }
.shared__actions { display: flex; flex-wrap: wrap; gap: 1rem; }
.shared__check, .shared__card { min-width: 0; overflow-x: auto; }
</style>
