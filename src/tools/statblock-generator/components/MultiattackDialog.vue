<template>
  <ParModal :opened="opened" title="Multiattack" @cancel="$emit('cancel')">
    <MultiattackForm v-if="opened" :sheet="sheet" :initial="initial" :ask-inline="askInline" :inline-prefill="inlinePrefill"
      :can-remove="canRemove" @save="(v) => $emit('save', v)" @cancel="$emit('cancel')" @remove="$emit('remove')" />
  </ParModal>
</template>

<script setup>
/**
 * The Multiattack form in the page's modal (action forms, stage 1). Escape, the × and a click outside are Cancel.
 * Both cards open this one dialog; the form inside is the one the maker will reuse in its own layout.
 */
import { ParModal } from '@/parchment';
import MultiattackForm from './MultiattackForm.vue';

defineProps({
  opened: { type: Boolean, default: false },
  sheet: { type: Object, default: null },
  initial: { type: Object, default: null },
  askInline: { type: Boolean, default: false },
  inlinePrefill: { type: String, default: 'the creature' },
  canRemove: { type: Boolean, default: false },
});
defineEmits(['save', 'cancel', 'remove']);
</script>
