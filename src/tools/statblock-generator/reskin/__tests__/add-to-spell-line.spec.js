/**
 * THE SPELL TOP-UP WRITES INTO PRINT'S OWN LINES (the 2024 data order, 15 December 2026). Print writes "1/Day:" over one
 * spell and "1/Day Each:" over several, and the Oni has no At Will line. The generator's top-up found only "1/Day Each:"
 * and an existing At Will line, so once the SRD data printed the Priest's "1/Day: Spirit Guardians" the spells it added
 * to a sheet on the Priest's body were dropped (the recorded Yx'theral lost Web, Hold Person and Cloudkill).
 */
import { addToSpellLine } from '../generate.mjs';

const LEAD = 'The priest casts one of the following spells, using Wisdom as the spellcasting ability (spell save DC 13):\n\n';
const lines = (t) => t.split('\n').filter((l) => l.startsWith('- '));

describe('adding spells to a Spellcasting row', () => {
  test('a one-spell "1/Day:" line takes the added spells and becomes "1/Day Each:"', () => {
    const t = addToSpellLine(`${LEAD}- **At Will:** *Light*, *Thaumaturgy*\n- **1/Day:** *Spirit Guardians*`, '1/Day', ['Web', 'Hold Person']);
    expect(lines(t)).toEqual(['- **At Will:** *Light*, *Thaumaturgy*', '- **1/Day Each:** *Spirit Guardians*, *Web*, *Hold Person*']);
  });
  test('a "1/Day Each:" line takes them at its end, and print\'s notes stay where they are', () => {
    const t = addToSpellLine(`${LEAD}- **1/Day Each:** *Charm Person* (level 2 version), *Darkness*`, '1/Day', ['Sleep']);
    expect(lines(t)).toEqual(['- **1/Day Each:** *Charm Person* (level 2 version), *Darkness*, *Sleep*']);
  });
  test('a list with no At Will line gains one, before the daily lines', () => {
    const t = addToSpellLine(`${LEAD}- **1/Day Each:** *Darkness*`, 'At Will', ['Mage Hand']);
    expect(lines(t)).toEqual(['- **At Will:** *Mage Hand*', '- **1/Day Each:** *Darkness*']);
  });
  test('a list with no daily line gains "1/Day Each:" at the end', () => {
    const t = addToSpellLine(`${LEAD}- **At Will:** *Light*`, '1/Day', ['Fly']);
    expect(lines(t)).toEqual(['- **At Will:** *Light*', '- **1/Day Each:** *Fly*']);
  });
  test('an At Will line takes the added spells at its end', () => {
    const t = addToSpellLine(`${LEAD}- **At Will:** *Light*\n- **2/Day Each:** *Fly*`, 'At Will', ['Fire Bolt']);
    expect(lines(t)).toEqual(['- **At Will:** *Light*, *Fire Bolt*', '- **2/Day Each:** *Fly*']);
  });
});
