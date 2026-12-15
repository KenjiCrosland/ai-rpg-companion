/**
 * OUR SRD DATA'S INITIATIVE IS PRINT'S (plans/HANDOFF-maker-initiative-order-2026-12-14.md, part 2). Checked against every
 * stat block's Initiative line in the official SRD 5.2.1 PDF (14 December 2026): 30 monsters were corrected, every adult
 * and ancient dragon among them. Print: "A monster's Initiative modifier is typically equal to its Dexterity modifier,
 * but some monsters have additional modifiers, such as Proficiency Bonus" (p. 254); "If you have Advantage on Initiative
 * rolls, increase your Initiative score by 5" (p. 184).
 */
import srd52 from '../srd52-monsters.json';

const mod = (x) => Math.floor((x - 10) / 2);
const kindOf = (m) => {
  const d = m.initiative_bonus - mod(m.stats.DEX);
  return d === 0 ? 'dex' : d === m.pb ? 'dex+pb' : d === 2 * m.pb ? 'dex+2pb' : 'other';
};

describe('initiative in our SRD data', () => {
  test('the bonus is the DEX modifier, or that plus PB once or twice; only the Archmage is none of those', () => {
    expect(srd52.filter((m) => kindOf(m) === 'other').map((m) => m.name)).toEqual(['Archmage']);
  });
  test('the counts are print\'s: 220 the DEX modifier, 73 plus PB, 36 plus twice PB, 1 other', () => {
    const counts = {};
    for (const m of srd52) counts[kindOf(m)] = (counts[kindOf(m)] ?? 0) + 1;
    expect(counts).toEqual({ dex: 220, 'dex+pb': 73, 'dex+2pb': 36, other: 1 }); // 220: the Octopus (the 2024 data order, 15 December)
  });
  test('the score is 10 plus the bonus, or 15 plus it for the two with Advantage', () => {
    const fifteen = srd52.filter((m) => m.initiative_score === 15 + m.initiative_bonus).map((m) => m.name).sort();
    expect(fifteen).toEqual(['Gray Ooze', 'Invisible Stalker']);
    expect(srd52.filter((m) => m.initiative_score !== 10 + m.initiative_bonus && !fifteen.includes(m.name))).toEqual([]);
  });
  test('the cases the correction fixed read as printed', () => {
    const at = (n) => { const m = srd52.find((x) => x.name === n); return [m.initiative_bonus, m.initiative_score]; };
    expect([at('Lich'), at('Adult Red Dragon'), at('Vampire'), at('Aboleth'), at('Kraken')]).toEqual([[17, 27], [12, 22], [14, 24], [7, 17], [14, 24]]);
  });
});
