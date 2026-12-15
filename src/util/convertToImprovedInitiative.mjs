import { toLegacyModel } from '@/tools/statblock-generator/format-2024/generate.mjs';
import { readSaveLine } from '@/tools/statblock-generator/format-2024/save-line-2014.mjs';

export function convertToImprovedInitiative(monster) {
    // 2024-format blocks: run the legacy-shape mapping through the normal
    // path, then upgrade with what the 2024 model knows natively — the
    // schema has first-class BonusActions and InitiativeModifier fields
    // (https://github.com/cynicaloptimist/improved-initiative), so 2024
    // exports carry MORE fidelity than 2014 ones.
    if (monster?.format === '2024') {
        const legacy = toLegacyModel(monster);
        const out = convertToImprovedInitiative({
            ...legacy,
            abilities: legacy.abilities ?? [],
            actions: legacy.actions ?? [],
            condition_immunities: legacy.condition_immunities ?? '',
            senses: legacy.senses ?? '',
            languages: legacy.languages ?? '\u2014',
            saving_throws: legacy.saving_throws ?? '',
            skills: legacy.skills ?? '',
            format: '2014',
        });
        out.InitiativeModifier = monster.initiative_bonus ?? 0;
        const bySection = (sec) => (monster.sections?.[sec] ?? [])
            .map((e) => ({ Name: e.name, Content: e.text }));
        out.BonusActions = bySection('Bonus Actions');
        out.Reactions = bySection('Reactions');
        // The legacy fold put suffixed copies under Traits — drop them.
        out.Traits = out.Traits.filter((t) => !/\((?:Bonus Action|Reaction)\)$/i.test(t.Name));
        return out;
    }
    // Nothing below may throw on a sheet the tools can hold (plans/HANDOFF-maker-export-order-2026-12-15.md): hit
    // points with no dice ("45"), a CR with no XP in brackets, a sheet with no senses or no rows.
    const hp = /(\d+)(?:\s*\((.*)\))?/.exec(String(monster.hit_points ?? ''));
    const attributeRegex = /([A-Z]{3})\s(\d+)/g;
    const sensesRegex = /(\w+ \d+ ft.)/g;
    const ac = String(monster.armor_class ?? '');

    const output = {
        // the creature's name: Improved Initiative lists and finds an imported creature by it (missing until 15 Dec
        // 2026, when the maker's release gate exported one; plans/HANDOFF-maker-release-gate-order-2026-12-14.md)
        "Name": monster.name ?? "",
        "Source": "", // There's no source info in the input object
        "Type": monster.type_and_alignment,
        "HP": { "Value": hp ? Number(hp[1]) : 0, "Notes": hp?.[2] ?? "" },
        "AC": /\d/.test(ac) ? {
            "Value": Number(ac.match(/\d+/)[0]),
            "Notes": (ac.match(/\((.*?)\)/) || [])[1] || ""
          } : {"Value": null, "Notes": ""},
        "InitiativeModifier": 0, // There's no initiative info in the input object
        "InitiativeAdvantage": false, // There's no initiative info in the input object
        "Speed": [monster.speed],
        "Abilities": {},
        "DamageVulnerabilities": [], // There's no damage vulnerabilities info in the input object
        "DamageResistances": monster.damage_resistances ? [monster.damage_resistances] : [],
        "DamageImmunities": monster.damage_immunities ? [monster.damage_immunities] : [],
        "ConditionImmunities": (monster.condition_immunities ?? '').split(', ').filter(Boolean),
        "Saves": [],
        "Skills": [],
        "Senses": String(monster.senses ?? '').match(sensesRegex) ?? [],
        "Languages": [monster.languages],
        // the CR as the sheet writes it: "1/4", not "4" (fractions were cut to their last number until 15 Dec 2026)
        "Challenge": /(\d+\/\d+|\d+)/.exec(String(monster.challenge_rating ?? ''))?.[1] ?? "0",
        "Traits": (monster.abilities ?? []).map(ability => ({ "Name": ability.name, "Content": ability.description })),
        "Actions": (monster.actions ?? []).map(action => ({ "Name": action.name, "Content": action.description })),
        "BonusActions": [], // There's no bonus actions info in the input object
        "Reactions": [], // There's no reactions info in the input object
        "LegendaryActions": monster?.legendary_actions?.map(action => ({ "Name": action.name, "Content": action.description })),
        "MythicActions": [], // There's no mythic actions info in the input object
        "Description": "",
        "Player": "",
        "Version": "3.6.10", // There's no version info in the input object
        "ImageURL": "" // There's no image URL in the input object
    };

    let match;
    while ((match = attributeRegex.exec(monster.attributes)) !== null) {
        // Now we capitalize only the first letter and make the rest lowercase
        const abilityName = match[1].charAt(0) + match[1].slice(1).toLowerCase();
        output.Abilities[abilityName] = Number(match[2]);
    }

    // saves: "CON +6", "Con +6" or "Constitution +6", negatives too, named as Improved Initiative names them ("Con");
    // skills: whole names ("Sleight of Hand", not "Hand") and negatives (the gate follow-ups order, item 3)
    for (const [ab, mod] of Object.entries(readSaveLine(monster.saving_throws))) {
        output.Saves.push({ "Name": ab[0] + ab.slice(1).toLowerCase(), "Modifier": mod });
    }
    for (const m of String(monster.skills ?? '').matchAll(/([A-Za-z][A-Za-z' ]*?)\s*([+\-\u2212]\s*\d+)/g)) {
        output.Skills.push({ "Name": m[1].trim(), "Modifier": Number(m[2].replace(/\s/g, '').replace('\u2212', '-')) });
    }

    return output;
}
