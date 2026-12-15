<template>
  <!-- PICK A PUBLISHED MONSTER (plans/HANDOFF-maker-published-monster-order-2026-12-15.md): the template catalog's own
       controls, in the same places (the rules at the top right, CR and search, one row of type chips), over a plain list.
       Nothing here calls a model. -->
  <section class="spick parchment" aria-label="Pick a published monster" data-testid="srd-picker">
    <div class="spick__controls">
      <ParSwitch v-model="is2024" class="spick__rules" data-testid="srd-rules" off-label="2014 rules" on-label="2024 rules" aria-label="Use 2024 rules" />
      <div class="spick__row">
        <ParField label="Challenge rating" class="spick__cr">
          <ParSelect v-model="cr" :options="crOptions" data-testid="srd-cr" />
        </ParField>
        <ParField label="Search" class="spick__search">
          <ParInput v-model="query" placeholder="Owlbear, huge dragon, undead 5" data-testid="srd-search" />
        </ParField>
      </div>
      <div class="spick__chips" role="group" aria-label="Show">
        <button v-for="c in chips" :key="c.id" type="button" class="spick__chip" :class="{ 'spick__chip--on': type === c.id }"
          :aria-pressed="type === c.id" :data-testid="`srd-type-${c.id || 'all'}`" @click="type = c.id">
          {{ c.label }}
        </button>
      </div>
      <p class="spick__note">Open a copy to rename it, change its damage and rewrite its abilities. The published monster stays as it is.</p>
    </div>

    <p class="spick__count" data-testid="srd-count" aria-live="polite">{{ rows.length }} monster{{ rows.length === 1 ? '' : 's' }}</p>
    <p v-if="!rows.length" class="spick__none" data-testid="srd-none">No published monster matches.</p>
    <ul v-else class="spick__list">
      <li v-for="r in shown" :key="r.name" class="spick__item" :data-testid="`srd-row-${slug(r.name)}`">
        <div class="spick__main">
          <span class="spick__name">{{ r.name }}</span>
          <span class="spick__kind">{{ r.kind }}</span>
        </div>
        <span class="spick__nums">
          <span>CR {{ r.crText }}</span><span>AC {{ r.ac }}</span><span>{{ r.hp }} hit points</span>
        </span>
        <ParButton variant="primary" size="small" class="spick__open" :data-testid="`srd-open-${slug(r.name)}`"
          :aria-label="`Open ${r.name} in the editor`" @click="emit('open', { name: r.name, edition })">Open in editor</ParButton>
      </li>
    </ul>
    <ParButton v-if="rows.length > shown.length" variant="secondary" class="spick__more" data-testid="srd-show-all" @click="all = true">
      Show all {{ rows.length }}
    </ParButton>
  </section>
</template>

<script setup>
/**
 * The controls over `searchSrd` (templates/srd-pick.mjs): the rules, a CR, a search, one type at a time. The first 60
 * rows are drawn, then "Show all": 330 rows with a button each is slow to draw at 400 wide.
 */
import { ref, computed, watch } from 'vue';
import { ParButton, ParField, ParInput, ParSelect, ParSwitch } from '@/parchment';
import { searchSrd, srdCrs, srdTypeCounts, srdRows } from '../templates/srd-pick.mjs';

/** open ({ name, edition }): a copy of that monster, saved and opened in the editor */
const emit = defineEmits(['open']);
const FIRST = 60;

const is2024 = ref(true);
const edition = computed(() => (is2024.value ? '2024' : '2014'));
const cr = ref('');
const query = ref('');
const type = ref('');
const all = ref(false);

const crOptions = computed(() => [{ label: 'Any', value: '' }, ...srdCrs(edition.value).map((c) => ({ label: c, value: c }))]);
const chips = computed(() => [
  { id: '', label: `All ${srdRows(edition.value).length}` },
  ...srdTypeCounts(edition.value).map((t) => ({ id: t.type, label: `${t.type} ${t.count}` })),
]);
const rows = computed(() => searchSrd(edition.value, { query: query.value, cr: cr.value, type: type.value }));
const shown = computed(() => (all.value ? rows.value : rows.value.slice(0, FIRST)));
// a new search or filter draws the first 60 again; a CR or type the other edition lacks is let go
watch([query, cr, type], () => { all.value = false; });
watch(edition, () => {
  all.value = false;
  if (cr.value && !srdCrs(edition.value).includes(cr.value)) cr.value = '';
  if (type.value && !srdTypeCounts(edition.value).some((t) => t.type === type.value)) type.value = '';
});
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
</script>

<style scoped>
/* the template catalog's panel, controls and chips (TemplateCatalog.vue), over a plain list */
.spick { display: flex; flex-direction: column; gap: 1.6rem; }
.spick__controls {
  display: flex; flex-direction: column; gap: 1.4rem; padding: 2rem 2.4rem;
  background: var(--par-color-surface-card); border: 0.5px solid var(--par-color-border-strong); border-radius: var(--par-radius-lg);
  box-shadow: var(--par-color-card-shadow);
}
.spick__rules { align-self: flex-end; }
.spick__row { display: flex; flex-wrap: wrap; gap: 1.4rem; align-items: flex-end; }
.spick__cr { flex: 0 0 auto; min-width: 12rem; }
.spick__search { flex: 1 1 24rem; }
.spick__chips { display: flex; flex-wrap: wrap; gap: 0.8rem; align-items: center; }
.spick__chip {
  min-height: 4rem; padding: 0 1.4rem; border-radius: 999px; cursor: pointer;
  font: inherit; font-size: 1.5rem; color: var(--par-color-text);
  background: var(--par-color-surface-card); border: 1px solid var(--par-color-border-strong);
}
.spick__chip:hover { border-color: var(--color-action-hover); }
.spick__chip:focus-visible { outline: 2px solid var(--color-action-hover); outline-offset: 2px; }
.spick__chip--on { background: var(--color-action-hover); border-color: var(--color-action-hover); color: var(--color-action-text); font-weight: 600; }
.spick__note { margin: 0; font-size: 1.4rem; color: var(--par-color-text-secondary); }
.spick__count { margin: 0; font-size: 1.4rem; font-weight: 600; color: var(--par-color-text-secondary); font-variant-numeric: tabular-nums; }
.spick__none { margin: 0; font-style: italic; color: var(--par-color-text-secondary); }
.spick__list {
  list-style: none; margin: 0; padding: 0;
  background: var(--par-color-surface-card); border: 0.5px solid var(--par-color-border-strong); border-radius: var(--par-radius-lg);
}
.spick__item { display: flex; flex-wrap: wrap; align-items: center; gap: 0.8rem 1.4rem; padding: 1.2rem 1.8rem; }
.spick__item + .spick__item { border-top: 1px solid var(--par-color-border); }
.spick__main { display: flex; flex-direction: column; gap: 0.2rem; flex: 1 1 22rem; min-width: 0; }
.spick__name { font-size: 1.7rem; font-weight: 600; color: var(--color-action-hover); }
.spick__kind { font-size: 1.35rem; color: var(--par-color-text-secondary); }
.spick__nums { display: flex; flex-wrap: wrap; gap: 0.6rem; }
.spick__nums span { padding: 0.2rem 0.8rem; border-radius: var(--par-radius-sm); background: var(--par-color-callout-bg); font-size: 1.35rem; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.spick__open { flex: 0 0 auto; }
.spick__more { align-self: center; }
</style>
