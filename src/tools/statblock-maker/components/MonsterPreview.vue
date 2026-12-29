<template>
  <!-- A MONSTER THAT IS NOT IN THE LIBRARY, ON SCREEN (plans/HANDOFF-paste-shows-the-statblock-order-2026-12-28.md): its
       balance check, then its card in its own edition, read-only. One definition for a shared link and a paste. Nothing is
       written; there are no fix buttons. -->
  <div class="preview" data-testid="monster-preview">
    <div v-if="check" class="preview__check" data-testid="preview-check">
      <BalanceDetails :result="check" :id-base="idBase" />
    </div>
    <div v-if="drawable" class="preview__card" data-testid="preview-card">
      <Statblock v-if="edition === '2014'" :monster="sheet" :readonly="true" />
      <Statblock2024 v-else :monster="sheet" :readonly="true" :width="850" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import Statblock from '@/components/Statblock.vue';
import Statblock2024 from '@/components/Statblock2024.vue';
import BalanceDetails from '@/tools/statblock-generator/components/BalanceDetails.vue';
import { balanceCheck } from '@/tools/statblock-generator/format-2024/balance-check.mjs';

const props = defineProps({
  /** a sheet in either edition's shape (`sections` → 2024) */
  sheet: { type: Object, required: true },
  /** false when the sheet's CR cannot be read: then there is no check to show (the paste screen's rule) */
  withCheck: { type: Boolean, default: true },
  /** keeps ids unique when two panels are on one page */
  idBase: { type: String, default: 'preview' },
});
const edition = computed(() => (props.sheet.sections ? '2024' : '2014'));
const check = computed(() => {
  if (!props.withCheck) return null;
  try { return balanceCheck(JSON.parse(JSON.stringify(props.sheet)), { edition: edition.value }); } catch { return null; }
});
const STATS = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];
/**
 * WHETHER THE CARD CAN BE DRAWN, from the sheet's own fields (a paste is read as it is typed, so the preview sees every
 * half-finished text): a 2024 card reads its six scores without a guard, so it needs all six as numbers; a 2014 card reads
 * its scores off one line and draws with or without it. Both need a name.
 */
const drawable = computed(() => {
  const s = props.sheet;
  if (!String(s?.name ?? '').trim()) return false;
  if (edition.value === '2014') return true;
  return !!s.stats && typeof s.stats === 'object' && STATS.every((k) => Number.isFinite(s.stats[k]));
});
</script>

<style scoped>
.preview { display: flex; flex-direction: column; gap: 1.6rem; min-width: 0; }
/* the check does not scroll: a scrolling box clips what pokes out of it, and its tooltips do (the "SRD" tooltip lost its
   left side; Kenji, 29 December). On a phone the panel uses its compact table and keeps to its width. Only the card,
   which can be wider than a phone, scrolls sideways. */
.preview__check { min-width: 0; }
.preview__card { min-width: 0; overflow-x: auto; }
</style>
