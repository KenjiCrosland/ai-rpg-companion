import { cardBudget, summedDPR, withinBudget } from '../card-budgets.mjs';

// THE V2 CARD (4 December): damage is 6 + 6 x CR, not the post's earlier 7.5 x CR;
// AC is 14 + CR/3. HP, attack and DC did not move (business-cards.mjs).
describe('the 2024 business card, transcribed', () => {
  test('CR 8 matches the engine the corpus already validated: AC 17, +8, DC 15, HP 135', () => {
    expect(cardBudget(8)).toEqual({ hp: 135, dpr: 54, atk: 8, ac: 17, dc: 15 });
  });

  test('the card anchors: CR 1/2, CR 20, CR 26', () => {
    expect(cardBudget(0.5)).toEqual({ hp: 24, dpr: 9, atk: 4, ac: 14, dc: 11 });
    expect(cardBudget(20)).toMatchObject({ hp: 330, dpr: 126 }); // 315 + 5/CR above 17 — print's CR 20 floor is 332 (checker 2026-10-02)
    expect(cardBudget(26)).toMatchObject({ hp: 615, dpr: 162 });
  });

  test('legendary v2 adjustments: +25% damage; CR 13-17 trades 20% HP for 45% damage', () => {
    expect(cardBudget(10, { legendary: true }).dpr).toBe(85); // 66 -> x1.25 -> 82.5 -> round up to 5
    const mid = cardBudget(15, { dragon: true });
    expect(mid.hp).toBe(192); // 240 x 0.8
    expect(mid.dpr).toBe(140); // 6 + 6x15 = 96 -> x1.45 -> 139.2 -> up to 140
  });

  test('summed budget: the Skorvith shape fails, the repaired shape passes', () => {
    expect(withinBudget(8, 27, []).ok).toBe(false); // 27 sustained, no nova, target 54
    expect(withinBudget(8, 30, [{ avg: 45, gate: 'Recharge 5-6' }]).ok).toBe(true);
    expect(summedDPR(30, [{ avg: 45, gate: 'Recharge 5-6' }])).toBe(50);
  });
});
