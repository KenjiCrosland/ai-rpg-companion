/**
 * A WAY TO RE-KEY THE TAPES WHEN ONLY A TEMPLATE'S WORDING CHANGES
 * (plans/HANDOFF-catalog-edits-without-rerolls-2026-11-30.md, Part A). The template fixes of Part B
 * are held back: see scripts/smoke-evidence/HANDOFF-catalog-edits-2026-12-01.md.
 *
 * A recorded template pick is carried over to a new template-picking prompt only when the same
 * template ids are offered in the same order and every other line is the same. Proven on all 77
 * replayable tapes of both forties: with nothing changed, re-keying leaves every tape identical.
 */
import { onlyCatalogTextDiffers, fitMenuOf } from '../../../../../scripts/lib/tape.mjs';

describe('re-keying a tape when only the catalog wording changed', () => {
  const fit = (menu, outside = 'THE IDEA: it sings.') => `A monster's signature ability has been described in plain words. x\n${outside}\nTEMPLATES:\n${menu.join('\n')}\nTHE CLASSIFICATION DECIDES. y`;
  const a = fit(['- lure [Actions]: old lure text', '- herd [Actions]: herd text']);
  test('the same ids in the same order, with only a template\'s wording changed, carries the pick over', () => {
    expect(onlyCatalogTextDiffers(a, fit(['- lure [Actions]: NEW lure text', '- herd [Actions]: herd text']))).toBe(true);
  });
  test('a different set or order of templates is a real miss', () => {
    expect(onlyCatalogTextDiffers(a, fit(['- herd [Actions]: herd text', '- lure [Actions]: old lure text']))).toBe(false);
    expect(onlyCatalogTextDiffers(a, fit(['- lure [Actions]: old lure text']))).toBe(false);
  });
  test('a change outside the template list is a real miss', () => {
    expect(onlyCatalogTextDiffers(a, fit(['- lure [Actions]: NEW lure text', '- herd [Actions]: herd text'], 'THE IDEA: it howls.'))).toBe(false);
  });
  test('a prompt of another call is never carried over', () => {
    expect(onlyCatalogTextDiffers(a, 'You are auditing a D&D monster. TEMPLATES:\n- lure [Actions]: x')).toBe(false);
    expect(fitMenuOf(a).ids).toEqual(['lure', 'herd']);
  });
});
