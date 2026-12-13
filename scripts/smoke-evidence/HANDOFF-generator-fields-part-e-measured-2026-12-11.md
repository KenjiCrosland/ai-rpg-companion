# Report: stage 6, Part E measured (pricing "replace one attack with an attack"; no product code)

**For:** Kenji (the yes or no), then Fable auditing. **From:** Opus, 11 December 2026. **Order:**
`scripts/smoke-evidence/HANDOFF-generator-fills-fields-order-2026-12-11.md`, section 11, Part E.

**The rule:** when a Multiattack can "replace one attack with" another attack, its routine is the better of the
attacks as written, and the same with its weakest single attack swapped for that one.

`node --import ./scripts/alias-loader.mjs scripts/measure-swap.mjs` over all 736 sheets (SRD 2024, SRD 2014, the 80
recorded sheets) finds **9 sheets with such a swap; 5 move**, the five Part B left alone. The other four gain nothing,
because the swapped-in attack is not stronger than the one it replaces.

| Sheet | The attacks as written | The swap | Today | By its fields alone | **With the rule** |
|---|---|---|---|---|---|
| Ice Devil (CR 14) | 3 × Ice Spear (24) = 72 | Tail (33) for a Spear: +9 | 99 | 72 | **81** |
| Werebear (CR 5) | 2 × Handaxe (14) = 28 | Bite (17) for a Handaxe: +3 | 34 | 28 | **31** |
| Wererat (CR 2) | 2 × Scratch (6) = 12 | Bite (8) for a Scratch: +2 | 16 | 12 | **14** |
| Weretiger (CR 4) | 2 × Longbow (11) = 22 | Bite (12) for a Longbow: +1 | 24 | 22 | **23** |
| Werewolf (CR 3) | 2 × Longbow (11) = 22 | Bite (12) for a Longbow: +1 | 24 | 22 | **23** |
| Dragon Turtle, Roc, Wereboar (2024), the recorded Hired Hand | | the swapped-in attack is no stronger: +0 | | | unchanged |

Today's figures count the swapped-in attack for every attack (the Ice Devil as three Tails, 99). The rule counts it
once, in place of the weakest.

**The typical figures:** 2024 CR 2 would go back from 16 to 15 (Part B's rebuild moved it 15 → 16 only because the
Wererat was left at 16). Nothing else moves by this estimate; the band's widths could shift by a hundredth and are
measured properly when the file is rebuilt.

No sheet's verdict was checked here beyond the figure; the build will report any.

## The script's output

    
    ### SRD 2024: 8 sheet(s) with a Multiattack that swaps in another attack
    
    | Sheet | The lines | The swap | Today | By its fields | With the rule |
    |---|---|---|---|---|---|
    | Dragon Turtle | 3 × Bite (30) = 90 | Tail (18) for the weakest (30): +0 | 97 | 97 | **97** |
    | Ice Devil | 3 × Ice Spear (24) = 72 | Tail (33) for the weakest (24): +9 | 99 | 72 | **81** |
    | Roc | 2 × Beak (28) = 56 | Talons (23) for the weakest (28): +0 | 56 | 56 | **56** |
    | Werebear | 2 × Handaxe (14) = 28 | Bite (17) for the weakest (14): +3 | 34 | 28 | **31** |
    | Wereboar | 2 × Javelin (13) = 26 | Gore (12) for the weakest (13): +0 | 26 | 26 | **26** |
    | Wererat | 2 × Scratch (6) = 12 | Bite (8) for the weakest (6): +2 | 16 | 12 | **14** |
    | Weretiger | 2 × Longbow (11) = 22 | Bite (12) for the weakest (11): +1 | 24 | 22 | **23** |
    | Werewolf | 2 × Longbow (11) = 22 | Bite (12) for the weakest (11): +1 | 24 | 22 | **23** |
    
    ### SRD 2014: 0 sheet(s) with a Multiattack that swaps in another attack
    
    
    ### Recorded: 1 sheet(s) with a Multiattack that swaps in another attack
    
    | Sheet | The lines | The swap | Today | By its fields | With the rule |
    |---|---|---|---|---|---|
    | base/39-hired-hand | 3 × Shortsword (8) = 24 | Handaxe (8) for the weakest (8): +0 | 24 | 24 | **24** |
    
    9 sheet(s) in all
