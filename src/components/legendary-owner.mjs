/**
 * WHO TAKES THE LEGENDARY ACTIONS, in the 2014 preamble ("The lich can take 3 legendary actions, …"). One definition for
 * the 2014 card and a copied text (plans/HANDOFF-share-as-text-order-2026-12-28.md); moved out of Statblock.vue unchanged.
 */
export function legendaryOwnerOf(monster) {
  // Strip any leading article so a saved "The Hanging Shroud" doesn't
  // render as "The the hanging shroud".
  const name = String(monster?.name ?? '').trim().replace(/^the\s+/i, '');
  // a person's name stays a name ("Aurex the Deathless" → "Aurex"); a creature's reads as the creature (critic's audit 2026-10-02: "The aurex the deathless can take 3 legendary actions")
  const epithet = /^([A-Z][\w'-]+)\s+(?:the|of)\s+/.exec(name);
  if (epithet) return epithet[1];
  // the rows' own short form when the block carries one ("the marshal", not "the ashen marshal" — critic's release audit 2026-10-03)
  const inline = String(monster?.inline ?? '').trim();
  if (inline) return inline.charAt(0).toUpperCase() + inline.slice(1);
  return name ? `The ${name.toLowerCase()}` : 'The monster';
}

/** the 2014 preamble itself, word for word as the card prints it */
export const legendaryPreamble2014 = (monster) => {
  const who = legendaryOwnerOf(monster);
  return `${who} can take 3 legendary actions, choosing from the options below. Only one legendary action option can be used at a time and only at the end of another creature's turn. ${who} regains spent legendary actions at the start of its turn.`;
};
