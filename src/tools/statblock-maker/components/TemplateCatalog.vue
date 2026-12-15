<template>
  <!-- THE CREATURE TEMPLATE CATALOG (the maker, M3, Part 2; board project/MakerCatalog.dc.html). Every card is the sheet
       "Open in editor" builds, scaled to the CR chosen here. Nothing on it calls a model. -->
  <section class="tcat parchment" aria-label="Pick a creature template" data-testid="template-catalog">
    <div class="tcat__controls">
      <!-- the rules, at the top right of the panel: at 2014 the cards show the 2014 sheet's numbers -->
      <ParSwitch v-model="is2024" class="tcat__rules" data-testid="template-rules" off-label="2014 rules" on-label="2024 rules" aria-label="Use 2024 rules" />
      <div class="tcat__row">
        <ParField label="Challenge rating" class="tcat__cr">
          <ParSelect v-model="crChoice" :options="CR_OPTIONS" data-testid="template-cr" />
        </ParField>
        <ParField label="Search" class="tcat__search">
          <ParInput v-model="query" placeholder="Grapples, flies, ranged" data-testid="template-search" />
        </ParField>
      </div>
      <div class="tcat__chips" role="group" aria-label="Show">
        <button v-for="c in chips" :key="c.id" type="button" class="tcat__chip" :class="{ 'tcat__chip--on': chip === c.id, 'tcat__chip--job': c.job }"
          :aria-pressed="chip === c.id" :data-testid="`template-chip-${c.id}`" @click="chip = c.id">
          {{ c.label }}
        </button>
      </div>
      <p class="tcat__note">
        Every template below is already scaled to <strong>CR {{ cr }}</strong>, and any CR from 1 to 30 works. The numbers
        are what you will open.
      </p>
    </div>

    <p v-if="!groups.length" class="tcat__none" data-testid="template-none">No template matches “{{ query }}”.</p>

    <section v-for="g in groups" :key="g.id" class="tcat__family" :aria-labelledby="`tcat-fam-${g.id}`">
      <header class="tcat__family-head">
        <h3 :id="`tcat-fam-${g.id}`" class="tcat__family-name">{{ g.name }}</h3>
        <p v-if="g.line" class="tcat__family-line">{{ g.line }}</p>
      </header>
      <div class="tcat__grid">
        <article v-for="card in g.cards" :key="card.id" class="tcat__card" :data-testid="`template-card-${card.id}`">
          <div class="tcat__card-head">
            <h4 class="tcat__card-name">{{ card.name }}</h4>
          </div>
          <p class="tcat__line">{{ card.line }}</p>
          <p class="tcat__think"><span class="tcat__label">Plays like</span> {{ card.playsLike }}</p>
          <p class="tcat__nums" :data-testid="`template-nums-${card.id}`">
            <span>AC {{ card.ac }}</span><span>{{ card.hp }} hit points</span><span>{{ card.dpr }} damage a round</span>
          </p>
          <p class="tcat__comp">{{ card.composition }}.</p>
          <p class="tcat__kit"><span class="tcat__label">Kit</span> {{ card.kit }}.</p>
          <p class="tcat__origin" :data-testid="`template-origin-${card.id}`">{{ card.builtFrom }}</p>
          <ParButton class="tcat__open" variant="primary" :full-width="true" :data-testid="`template-open-${card.id}`"
            @click="emit('open', { line: card.id, cr, edition })">Open in editor</ParButton>
        </article>
      </div>
    </section>
  </section>
</template>

<script setup>
/**
 * The catalog's controls (a CR from 1 to 30, a search, one chip at a time: All, a family, or a job) over
 * `catalogAt(cr)`. Search is a plain match of the typed words against what a card shows and its authored tags; no
 * synonyms, no word table.
 */
import { ref, computed } from 'vue';
import { ParButton, ParField, ParInput, ParSelect, ParSwitch } from '@/parchment';
import { catalogAt, matchesSearch, matchesChip, FAMILIES, JOBS } from '../templates/template-catalog.mjs';

const props = defineProps({ initialCr: { type: Number, default: 5 } });
/** open ({ line, cr, edition }): build the sheet for this template at this CR, in these rules */
const emit = defineEmits(['open']);

const CR_OPTIONS = Array.from({ length: 30 }, (_, i) => ({ label: String(i + 1), value: String(i + 1) }));
const crChoice = ref(String(props.initialCr));
const cr = computed(() => Number(crChoice.value) || 5);
const query = ref('');
const chip = ref('all');

const is2024 = ref(true);
const edition = computed(() => (is2024.value ? '2024' : '2014'));
const cards = computed(() => catalogAt(cr.value, edition.value));
const chips = computed(() => [
  { id: 'all', label: `All ${cards.value.length}` },
  ...FAMILIES.map((f) => ({ id: f.id, label: f.name })),
  ...JOBS.map((j) => ({ id: j.id, label: j.name, job: true })),
]);
const groups = computed(() => FAMILIES
  .map((f) => ({ ...f, cards: cards.value.filter((c) => c.family === f.id && matchesChip(c, chip.value) && matchesSearch(c, query.value)) }))
  .filter((g) => g.cards.length));
</script>

<style scoped>
.tcat { display: flex; flex-direction: column; gap: 2.4rem; }
.tcat__controls {
  display: flex; flex-direction: column; gap: 1.4rem; padding: 2rem 2.4rem;
  background: var(--par-color-surface-card); border: 0.5px solid var(--par-color-border-strong); border-radius: var(--par-radius-lg);
  box-shadow: var(--par-color-card-shadow);
}
.tcat__row { display: flex; flex-wrap: wrap; gap: 1.4rem; align-items: flex-end; }
.tcat__cr { flex: 0 0 auto; min-width: 12rem; } /* its label on one line */
.tcat__search { flex: 1 1 24rem; }
.tcat__rules { align-self: flex-end; } /* the top right of the panel (Kenji, 15 December) */
.tcat__chips { display: flex; flex-wrap: wrap; gap: 0.8rem; align-items: center; }
.tcat__chip {
  min-height: 4rem; padding: 0 1.4rem; border-radius: 999px; cursor: pointer;
  font: inherit; font-size: 1.5rem; color: var(--par-color-text);
  background: var(--par-color-surface-card); border: 1px solid var(--par-color-border-strong);
}
.tcat__chip:hover { border-color: var(--color-action-hover); }
.tcat__chip:focus-visible { outline: 2px solid var(--color-action-hover); outline-offset: 2px; }
.tcat__chip--on { background: var(--color-action-hover); border-color: var(--color-action-hover); color: var(--color-action-text); font-weight: 600; }
.tcat__chip--job:first-of-type,
.tcat__chip:not(.tcat__chip--job) + .tcat__chip--job { margin-left: 1.2rem; }
.tcat__note { margin: 0; font-size: 1.4rem; color: var(--par-color-text-secondary); }
.tcat__none { margin: 0; font-style: italic; color: var(--par-color-text-secondary); }
.tcat__family { display: flex; flex-direction: column; gap: 1.2rem; }
.tcat__family-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.4rem 1.4rem; padding-bottom: 0.6rem; border-bottom: 1px solid var(--par-color-border-strong); }
.tcat__family-name { margin: 0; font-size: 2rem; font-weight: 600; font-variant: small-caps; letter-spacing: 0.04em; color: var(--par-color-title); }
.tcat__family-line { margin: 0; font-style: italic; color: var(--par-color-text-secondary); }
.tcat__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(24rem, 1fr)); gap: 1.4rem; }
.tcat__card {
  display: flex; flex-direction: column; gap: 0.8rem; padding: 1.6rem 1.8rem;
  background: var(--par-color-surface-card); border: 0.5px solid var(--par-color-border-strong); border-radius: var(--par-radius-lg);
  box-shadow: var(--par-color-card-shadow);
}
.tcat__card-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 0.6rem; }
.tcat__card-name { margin: 0; font-size: 2rem; font-weight: 600; color: var(--color-action-hover); }
.tcat__line { margin: 0; font-size: 1.5rem; }
.tcat__label { font-size: 1.1rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--color-action-hover); margin-right: 0.4rem; }
.tcat__think, .tcat__comp, .tcat__kit { margin: 0; font-size: 1.35rem; color: var(--par-color-text-secondary); }
.tcat__nums { margin: 0; display: flex; flex-wrap: wrap; gap: 0.6rem; }
.tcat__nums span { padding: 0.2rem 0.8rem; border-radius: var(--par-radius-sm); background: var(--par-color-callout-bg); font-size: 1.35rem; font-weight: 600; font-variant-numeric: tabular-nums; }
.tcat__origin { margin: 0; font-size: 1.35rem; color: var(--par-color-text-secondary); }
.tcat__open { margin-top: auto; }
</style>
