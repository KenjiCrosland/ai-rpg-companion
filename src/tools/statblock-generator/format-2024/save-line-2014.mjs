/**
 * A 2014 SHEET'S SAVING THROWS LINE, read and written in one place (plans/HANDOFF-maker-gate-followups-order-2026-12-15.md,
 * item 1). Our sheets write "CON +6"; print and the big sites "Con +6"; a GM may type "Constitution +6". Every reader
 * (the editor's checkboxes and fix buttons, the 2014-to-2024 conversion the balance check reads) takes all three, and the
 * writer keeps the words the line used, so ticking one save never drops another. The six ability names are a closed
 * list of the rules, not a guess at meaning.
 */
export const ABILITY_WORDS = {
  STR: 'STR', DEX: 'DEX', CON: 'CON', INT: 'INT', WIS: 'WIS', CHA: 'CHA',
  STRENGTH: 'STR', DEXTERITY: 'DEX', CONSTITUTION: 'CON', INTELLIGENCE: 'INT', WISDOM: 'WIS', CHARISMA: 'CHA',
};
const FULL = { STR: 'Strength', DEX: 'Dexterity', CON: 'Constitution', INT: 'Intelligence', WIS: 'Wisdom', CHA: 'Charisma' };
const ORDER = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];
// the full names first, so "Strength +4" is never read as "STR" and a stray "ength"
const ITEM = /\b(STRENGTH|DEXTERITY|CONSTITUTION|INTELLIGENCE|WISDOM|CHARISMA|STR|DEX|CON|INT|WIS|CHA)\s*([+\-−]\s*\d+)/gi;
const number = (s) => Number(s.replace(/\s/g, '').replace('−', '-'));

/** the saves a line states, by ability key: { CON: 6, WIS: 4 } */
export function readSaveLine(line) {
  const out = {};
  for (const m of String(line ?? '').matchAll(ITEM)) out[ABILITY_WORDS[m[1].toUpperCase()]] = number(m[2]);
  return out;
}

/** how the line writes an ability: 'full' ("Constitution"), 'title' ("Con"), or 'upper' ("CON", the default) */
export function saveLineStyle(line) {
  ITEM.lastIndex = 0;
  const m = ITEM.exec(String(line ?? ''));
  ITEM.lastIndex = 0;
  if (!m) return 'upper';
  if (m[1].length > 3) return 'full';
  return m[1] === m[1].toUpperCase() ? 'upper' : 'title';
}

/** the saves written in print's order, in the given style */
export function writeSaveLine(saves, style = 'upper') {
  const word = (k) => (style === 'full' ? FULL[k] : style === 'title' ? k[0] + k.slice(1).toLowerCase() : k);
  return ORDER.filter((k) => saves[k] != null).map((k) => `${word(k)} ${saves[k] >= 0 ? '+' : ''}${saves[k]}`).join(', ');
}
