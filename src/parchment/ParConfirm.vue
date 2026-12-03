<template>
  <ParModal
    :opened="opened"
    :title="title"
    :close-on-backdrop="!destructive"
    @cancel="$emit('cancel')"
  >
    <p class="par-confirm__message">
      <slot>{{ message }}</slot>
    </p>

    <template #footer>
      <ParCardButton variant="muted" data-testid="confirm-cancel" @click="$emit('cancel')">
        {{ cancelLabel }}
      </ParCardButton>
      <ParCardButton v-if="altLabel" variant="danger" data-testid="confirm-alt" @click="$emit('alt')">
        {{ altLabel }}
      </ParCardButton>
      <ParCardButton
        :variant="destructive ? 'danger' : 'primary'"
        data-testid="confirm-ok"
        @click="$emit('confirm')"
      >
        {{ confirmLabel }}
      </ParCardButton>
    </template>
  </ParModal>
</template>

<script setup>
/**
 * ParConfirm — parchment confirmation dialog.
 *
 * Thin wrapper over ParModal for the common "are you sure?" pattern, so
 * destructive/high-stakes actions get an on-brand parchment modal instead
 * of the native confirm(). The body text comes from the `message` prop or
 * the default slot (slot wins, for rich content).
 *
 * Footer is a muted Cancel + a committing action — burgundy `primary` by
 * default, or `danger` when `destructive` is set (and backdrop-dismiss is
 * disabled in that case so the action can't be cancelled by a stray click
 * being misread as confirmation).
 *
 * Props:
 *   opened       — v-model-style visibility (parent controls open/close)
 *   title        — required dialog heading
 *   message      — body text (overridden by the default slot)
 *   confirmLabel — confirm button label (default "Confirm")
 *   cancelLabel  — cancel button label (default "Cancel")
 *   destructive  — style confirm as danger; disable backdrop dismiss
 *   altLabel     — an optional third action between the two, styled as danger (e.g. "Discard changes" beside
 *                  "Keep editing" and "Save and continue"); emits `alt`. Cancel stays the safe answer: Escape and a
 *                  click outside mean it.
 *
 * Emits: confirm, cancel, alt
 */
import ParModal from './ParModal.vue';
import ParCardButton from './ParCardButton.vue';

defineProps({
  opened: { type: Boolean, default: false },
  title: { type: String, required: true },
  message: { type: String, default: '' },
  confirmLabel: { type: String, default: 'Confirm' },
  cancelLabel: { type: String, default: 'Cancel' },
  destructive: { type: Boolean, default: false },
  altLabel: { type: String, default: '' },
});

defineEmits(['confirm', 'cancel', 'alt']);
</script>

<style scoped>
.par-confirm__message {
  margin: 0;
  font-family: var(--par-font-serif, Georgia, serif);
  font-size: 1.6rem;
  line-height: 1.6;
  color: var(--par-color-text, #222);
}
</style>
