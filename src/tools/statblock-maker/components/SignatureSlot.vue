<template>
  <!-- THE SIGNATURE SLOT (board project/MakerBody.dc.html; the order, section 5.7): where the template leaves room for the
       one thing that makes this monster the GM's. Not a row: never saved in the sheet's sections, never counted. -->
  <section v-if="draft.origin?.slot !== 'closed'" class="sig" aria-labelledby="sig-h" data-testid="signature-slot">
    <div class="sig__head">
      <h4 id="sig-h" class="sig__title">Signature ability: yours to write</h4>
      <button type="button" class="sig__x" aria-label="Leave the signature slot out" data-testid="signature-close" @click="draft.origin.slot = 'closed'">✕</button>
    </div>
    <p class="sig__lead">The one thing that makes this monster yours. The template is balanced with this slot empty; whatever you add shows on the balance check at once.</p>
    <div class="sig__help">
      <p v-if="fits && (fits.everyRound || fits.recharge)" data-testid="signature-fits">
        <strong class="sig__k">What fits at CR {{ crText }}.</strong>
        Up to <strong data-testid="fits-every-round">{{ fits.everyRound }}</strong> more damage every round, or one big hit of up to
        <strong data-testid="fits-recharge">{{ fits.recharge }}</strong> on a Recharge (<span data-testid="fits-area">{{ fits.rechargeArea }}</span> to each creature in an area),
        before the check reads over. An ability that deals no damage, such as a condition or a move, doesn't change the check.
      </p>
      <p v-else-if="fits" data-testid="signature-fits">
        <strong class="sig__k">What fits at CR {{ crText }}.</strong> This sheet already reads at the top of its band for damage, so a
        signature that deals damage will push it over. An ability that deals no damage, such as a condition or a move, doesn't change the check.
      </p>
      <p><strong class="sig__k">Three questions if you're stuck.</strong> What does it do that the rest of the sheet doesn't? When: every round, on a
        Recharge, or once when it is Bloodied? Who does it hit: one creature, or everything near it?</p>
    </div>
    <div class="sig__actions">
      <ParAddNewButton class="sig__add" data-testid="signature-write" @click="api.addRow('Actions')">+ Write it</ParAddNewButton>
      <ParAddNewButton class="sig__add" data-testid="signature-attack" @click="addAttack">+ Add attack</ParAddNewButton>
      <ParAddNewButton class="sig__add" data-testid="signature-save" @click="addSave">+ Add save</ParAddNewButton>
      <span class="sig__note">Add attack and Add save open at numbers that fit this CR. Change anything.</span>
    </div>
  </section>
</template>

<script setup>
/**
 * "What fits" is `whatFits` on the sheet as it stands, worked out again a moment after an edit settles. The attack form
 * opens at the template's own per-hit damage; the save form as a Recharge 5-6 area save at the area figure.
 */
import { ref, computed, watch, onBeforeUnmount } from 'vue';
import { ParAddNewButton } from '@/parchment';
import { whatFits } from '../templates/what-fits.mjs';
import { newAttackFields, abilityModOf } from '@/tools/statblock-generator/format-2024/attack-edit.mjs';
import { newSaveState } from '@/tools/statblock-generator/format-2024/save-edit.mjs';
import { attackDamageDiceFor, saveDamageDiceFor } from '@/tools/statblock-generator/format-2024/dice.mjs';

const props = defineProps({
  draft: { type: Object, required: true },
  api: { type: Object, required: true },
});

const fits = ref(null);
const crText = computed(() => props.draft.cr_str ?? props.draft.cr);
const work = () => { try { fits.value = whatFits(props.api.live()); } catch { fits.value = null; } };
let timer = null;
// either page shape: a 2014 sheet's rows are its lists, its numbers its text fields (the 2014 templates order)
watch(() => JSON.stringify([props.draft.sections, props.draft.abilities, props.draft.actions, props.draft.legendary_actions, props.draft.stats, props.draft.cr, props.draft.ac, props.draft.hp, props.draft.armor_class, props.draft.hit_points, props.draft.challenge_rating]), () => {
  clearTimeout(timer);
  timer = setTimeout(work, 400);
}, { immediate: false });
work();
onBeforeUnmount(() => clearTimeout(timer));

const diceOf = (s) => { const m = /^(\d+)d(\d+)/.exec(String(s)); return m ? { n: Number(m[1]), die: Number(m[2]) } : null; };

function addAttack() {
  const live = props.api.live();
  const fields = newAttackFields(live);
  const perHit = Number(props.draft.origin?.per_hit);
  const d = perHit > 0 ? diceOf(attackDamageDiceFor(perHit, abilityModOf(live, fields.ability)).dice) : null;
  if (d) fields.damage = [{ ...fields.damage[0], n: d.n, die: d.die }];
  props.api.openAttack('Actions', fields);
}
function addSave() {
  const live = props.api.live();
  const area = fits.value?.rechargeArea ?? 0;
  if (!area) { props.api.openSave('Actions', null); return; }
  const st = newSaveState(live);
  // the nearest dice may average a point over the figure the slot says fits (37 → 11d6, 38), and a sheet at the band's
  // edge then reads over (found 27 December, when the rebuilt band left no room): never more than the figure
  const d0 = diceOf(saveDamageDiceFor(area).dice);
  const avg = (x) => Math.floor((x.n * (x.die + 1)) / 2);
  const d = d0 && avg(d0) > area && d0.n > 1 ? { ...d0, n: d0.n - 1 } : d0;
  props.api.openSave('Actions', { ...st, gate: 'Recharge 5-6', damage: d ? [{ ...st.damage[0], n: d.n, die: d.die }] : st.damage });
}
</script>

<style scoped>
.sig {
  display: flex; flex-direction: column; gap: 1rem; margin: 1.2rem 0; padding: 1.6rem 1.8rem;
  border: 1.5px dashed var(--par-color-border-deep); border-radius: var(--par-radius-lg); background: var(--par-color-surface-card);
}
.sig__head { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
.sig__title { margin: 0; font-size: 1.8rem; font-weight: 600; color: var(--color-action-hover); }
.sig__x {
  width: 3rem; height: 3rem; cursor: pointer; font: inherit; font-size: 1.3rem; color: var(--par-color-text-secondary);
  background: var(--par-color-surface-card); border: 1px solid var(--par-color-border-strong); border-radius: var(--par-radius-md);
}
.sig__x:focus-visible { outline: 2px solid var(--color-action-hover); outline-offset: 2px; }
.sig__lead { margin: 0; font-size: 1.4rem; color: var(--par-color-text-secondary); }
.sig__help {
  display: flex; flex-direction: column; gap: 0.6rem; padding: 1rem 1.2rem;
  background: var(--par-color-surface); border: 1px solid var(--par-color-border); border-radius: var(--par-radius-md);
}
.sig__help p { margin: 0; font-size: 1.4rem; }
.sig__k { color: var(--color-action-hover); }
.sig__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.8rem; }
.sig__note { font-size: 1.3rem; color: var(--par-color-text-secondary); }
/* sized to its words, as the editor's own "+ Add" buttons */
.sig .sig__add { display: inline-flex; align-items: center; width: auto; height: 34px; padding: 0 1.2rem; font-size: 13px; }
</style>
