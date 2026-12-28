<template>
  <!-- PASTE A STAT BLOCK (the maker's paste order, Part C; board project/Maker.dc.html). No AI: what the parser reads is
       said in counts, and what it could not read is named, so the GM fixes the text or fills it in by hand. -->
  <section class="paste parchment" aria-label="Paste a stat block" data-testid="paste-start">
    <label for="maker-paste" class="paste__label">Your stat block</label>
    <ParTextarea id="maker-paste" :model-value="text" :rows="9" data-testid="paste-box"
      placeholder="Paste a stat block from a book, a site, a PDF or Homebrewery."
      @update:model-value="onType" @paste="onPaste" />

    <template v-if="result">
      <p class="paste__line" data-testid="paste-result">
        <span class="paste__badge" data-testid="paste-edition">Detected: {{ result.edition }} rules</span>
        <span :class="result.missing.length ? 'paste__warn' : 'paste__ok'" data-testid="paste-read">{{ readLine }}</span>
      </p>
      <p v-if="result.missing.length" class="paste__warn" data-testid="paste-missing">
        <strong>Couldn't read: {{ result.missing.join(', ') }}.</strong> Fix the text, or open it and fill it in by hand.
      </p>
      <p v-if="result.unread.length" class="paste__warn" data-testid="paste-unread">
        Named in what you pasted but not read: {{ result.unread.join(', ') }}. Fix the text, or add them in the editor.
      </p>
      <!-- what a 2014 sheet has no place for (an Initiative line): named, not dropped; nothing to add in the editor -->
      <p v-if="leftOut.length" class="paste__warn" data-testid="paste-left-out">
        Left out: {{ leftOut.map((t) => `“${t}”`).join(', ') }}. 2014 stat blocks have no initiative.
      </p>
      <!-- text of the abilities that became part of no ability: named, so the screen never says more was read than was -->
      <p v-if="unplaced.length" class="paste__warn" data-testid="paste-unplaced">
        <strong>Not placed in any ability:</strong> {{ unplacedLine }}. Add {{ unplaced.length === 1 ? 'it' : 'them' }} in the editor.
      </p>
      <!-- THE CHECK, BEFORE ANYTHING IS SAVED (the checker order, part 2): the panel the sheet shows, for what was read;
           no fix buttons, since nothing is saved until "Open in editor" -->
      <div v-if="check" class="paste__check" data-testid="paste-check">
        <BalanceDetails :result="check" id-base="paste" />
      </div>
      <div class="paste__actions">
        <ParButton variant="primary" data-testid="paste-open" :disabled="!result.model" @click="open">
          {{ result.missing.length || result.unread.length || unplaced.length ? 'Open in editor and fill it in' : 'Open in editor' }}
        </ParButton>
      </div>
    </template>
  </section>
</template>

<script setup>
/**
 * The text is read as it changes. A paste from a web page keeps the ability names its formatted copy declared
 * (`namesFromHtml`) for as long as the box holds that paste; once the box is cleared they are dropped.
 */
import { ref, computed } from 'vue';
import { ParButton, ParTextarea } from '@/parchment';
import { parseStatblockText } from '@/tools/statblock-converter/statblock-text-parser.mjs';
import { namesFromHtml } from '@/tools/statblock-converter/paste-names.mjs';
import BalanceDetails from '@/tools/statblock-generator/components/BalanceDetails.vue';
import { balanceCheck } from '@/tools/statblock-generator/format-2024/balance-check.mjs';

/** open ({ sheet, edition, text }): save this sheet and show it */
const emit = defineEmits(['open']);

const text = ref('');
const names = ref([]);
const result = computed(() => (text.value.trim() ? parseStatblockText(text.value, { names: names.value }) : null));
// the check of what was read, on a copy, when the paste has a monster with a CR; nothing is written anywhere
const check = computed(() => {
  const r = result.value;
  if (!r?.model || r.missing.includes('CR')) return null;
  try { return balanceCheck(JSON.parse(JSON.stringify(r.model)), { edition: r.edition }); } catch { return null; }
});

function onPaste(e) {
  const html = e.clipboardData?.getData('text/html') ?? '';
  names.value = html ? namesFromHtml(html) : [];
}
function onType(v) {
  text.value = v;
  if (!v.trim()) names.value = [];
}

// each passage by its first few words, and how many there are (the messy-block order, part 3)
const unplaced = computed(() => result.value?.unplaced ?? []);
const leftOut = computed(() => result.value?.leftOut ?? []);
const firstWords = (t) => { const w = String(t).replace(/\s+/g, ' ').trim().split(' '); return w.length > 5 ? `${w.slice(0, 5).join(' ')}…` : w.join(' '); };
const unplacedLine = computed(() => {
  const list = unplaced.value.map((u) => `“${firstWords(u.text)}” (${u.section})`);
  return `${list.length} passage${list.length === 1 ? '' : 's'}: ${list.join(', ')}`;
});

const SECTION_WORDS = { Traits: 'trait', Actions: 'action', 'Bonus Actions': 'bonus action', Reactions: 'reaction', 'Legendary Actions': 'legendary action' };
const readLine = computed(() => {
  const r = result.value;
  if (!r) return '';
  const top = [['name', !r.missing.includes('name')], ['AC', !r.missing.includes('AC')], ['HP', !r.missing.includes('HP')],
    ['ability scores', !r.missing.includes('ability scores')], ['CR', !r.missing.includes('CR')]].filter(([, ok]) => ok).map(([k]) => k);
  const rows = Object.entries(r.read ?? {}).filter(([, n]) => n).map(([k, n]) => `${n} ${SECTION_WORDS[k] ?? k.toLowerCase()}${n === 1 ? '' : 's'}`);
  return `Read: ${[...top, ...rows].join(', ') || 'nothing yet'}`;
});

function open() {
  const r = result.value;
  if (!r?.model) return;
  emit('open', { sheet: JSON.parse(JSON.stringify(r.model)), edition: r.edition, text: text.value });
}
</script>

<style scoped>
.paste {
  display: flex; flex-direction: column; gap: 1.2rem; padding: 2rem 2.4rem;
  background: var(--par-color-surface-card); border: 0.5px solid var(--par-color-border-strong); border-radius: var(--par-radius-lg);
  box-shadow: var(--par-color-card-shadow);
}
.paste__label { font-size: 1.1rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--color-action-hover); }
.paste__line { margin: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 0.8rem 1.2rem; font-size: 1.5rem; }
.paste__badge { padding: 0.3rem 1rem; border-radius: var(--par-radius-md); background: var(--par-color-readaloud-bg); color: var(--color-action-active); font-weight: 600; }
.paste__ok { color: var(--par-color-text); }
.paste__warn { margin: 0; font-size: 1.45rem; color: var(--par-color-text); }
.paste__warn strong { font-weight: 600; }
.paste__actions { display: flex; flex-wrap: wrap; gap: 1rem; }
.paste__check { min-width: 0; padding-top: 0.4rem; border-top: 0.5px solid var(--par-color-border); }
</style>
