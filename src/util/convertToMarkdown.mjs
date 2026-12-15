/**
 * A 2014 SCORES LINE as "15 (+2)" for each of the six, whether the line carries its modifiers ("STR 15 (+2), …", as the
 * page writes it) or not ("STR 15, DEX 16, …", as the SRD 5.1 file and a served 2014 printing write it). The exports read
 * it through here: without the modifiers the Foundry export threw and the Markdown one printed "15 undefined" (found by
 * the published-monster order, 15 December).
 */
export function scoresWithMods(attributes) {
  return String(attributes ?? '').split(',').map((a) => a.trim()).filter(Boolean).map((a) => {
    const m = /(\d+)\s*(\([+\-−]\d+\))?/.exec(a);
    if (!m) return a;
    if (m[2]) return `${m[1]} ${m[2].replace('−', '-')}`;
    const mod = Math.floor((Number(m[1]) - 10) / 2);
    return `${m[1]} (${mod >= 0 ? '+' : ''}${mod})`;
  });
}

export function convertLoreToMarkdown(loreObj) {
  let markdown = '';

  markdown += `# Historic Summary of ${loreObj.subject}\n\n`;
  markdown += `${loreObj.timelineSummary}\n\n`;
  markdown += `${loreObj.currentState}\n\n`;

  markdown += `# Full Historic Timeline of ${loreObj.subject}\n\n`;

  if (loreObj.timelineEvents > 0) {
    loreObj.timelineEvents.forEach((timelineEvent) => {
      markdown += `### ${timelineEvent.title}\n\n`;
      markdown += `#### ${timelineEvent.eventYear}\n\n`;
      markdown += `#### ${timelineEvent.details}\n\n`;
    });
  }
  return markdown;
}

export function convertLocationsToMarkdown(locations) {
  let markdown = '';

  locations.forEach((location, index) => {
    // If it's the first location, use an h1 with '#' instead of '##'.
    markdown +=
      index === 0 ? `# ${location.name}\n\n` : `## ${location.name}\n\n`;
    markdown += `${location.description}\n\n`;

    if (location.npcs && location.npcs.length > 0) {
      markdown += `### NPCs in ${location.name}\n\n`;
      location.npcs.forEach((npc) => {
        markdown += `#### ${npc.character_name}\n\n`;
        if (npc.read_aloud_description) {
          markdown += `{{descriptive \n${npc.read_aloud_description}\n}}\n\n`;
        }
        markdown += `${npc.description_of_position}\n\n`;
        markdown += `${npc.reason_for_being_there}\n\n`;
        markdown += `${npc.distinctive_feature_or_mannerism}\n\n`;
        markdown += `${npc.character_secret}\n\n`;

        if (npc.relationships) {
          markdown += `##### Relationships\n\n`;
          Object.entries(npc.relationships).forEach(
            ([relationshipName, relationshipDescription]) => {
              markdown += `- **${relationshipName}**: ${relationshipDescription}\n`;
            },
          );
          markdown += '\n';
        }

        if (npc.roleplaying_tips) {
          markdown += `{{note\n##### Roleplaying Tips\n${npc.roleplaying_tips}\n}}`;
        }
      });
    }
  });

  return addPageBreaks(markdown);
}

const parseRarity = (rarity) => {
  return rarity.split(' // ')[0];
};

export function convertItemToMarkdown(item) {
  let markdown = `#### ${item.name}\n\n`;
  let attunement = '';
  if (item.requires_attunement) {
    const restriction = (item.attunement_restriction || '').trim();
    attunement = restriction
      ? ` (requires attunement ${restriction})`
      : ' (requires attunement)';
  }
  markdown += `*${item.item_type}, ${parseRarity(item.rarity)}${attunement}*\n\n`;
  markdown += `:\n\n`;
  if (item.physical_description) {
    markdown += `${item.physical_description}\n\n`;
    markdown += `:\n\n`;
  }
  if (item.modifier_sentence) {
    markdown += `*${item.modifier_sentence}*\n\n`;
    markdown += `:\n\n`;
  }
  Object.entries(item.features || {}).forEach(([featureName, featureDescription]) => {
    markdown += `**${featureName}.** ${featureDescription}\n\n`;
    markdown += `:\n\n`;
  });
  if (item.lore) {
    markdown += `**Lore.** ${item.lore}\n\n`;
  }

  return addPageBreaks(markdown);
}

export function convertEncounterToMarkdown(
  locationReadAloud,
  encounterDescription,
  monsters,
) {
  let markdown = `### ${encounterDescription.place_name}\n\n`;
  markdown += `{{descriptive \n${locationReadAloud}\n}}\n\n`;
  markdown += `${encounterDescription.encounter_intro} \n\n`;
  markdown += `${encounterDescription.environmental_twist} \n\n`;
  markdown += `${encounterDescription.non_combat_objective} \n\n`;
  markdown += `${encounterDescription.potential_event} \n\n`;
  markdown += `${encounterDescription.encounter_aftermath} \n\n`;

  monsters.forEach((monster) => {
    if (monster.statblock) {
      markdown +=
        statblockToMarkdown(monster.statblock, 'two_columns') + '\n\n';
    }
  });

  return markdown;
}

export function convertDungeonToMarkdown(
  dungeonName,
  dungeonSummary,
  detailedRooms,
) {
  let markdown = `# ${dungeonName}\n\n`;

  // Dungeon Summary Details
  markdown += `### General Description\n${dungeonSummary.general_description}\n\n`;
  markdown += `{{descriptive\n${dungeonSummary.historical_background}\n}}\n\n`;
  markdown += `### Current Situation\n${dungeonSummary.current_situation}\n\n`;
  markdown += `${dungeonSummary.adventurers_motivation}\n\n`;
  markdown += `{{note\n${dungeonSummary.secret}\n}}\n\n`;
  markdown += `### Features\n${dungeonSummary.environmental_features}\n\n`;
  markdown += `### Factions or NPCs\n${dungeonSummary.factions_or_npcs}\n\n`;

  // Iterating through detailed rooms
  if (detailedRooms && detailedRooms.length > 0) {
    detailedRooms.forEach((room, index) => {
      markdown += `## ${index + 1}. ${room.room_name}\n`;
      markdown += `${room.read_aloud_description}\n\n`;
      markdown += `${room.detailed_description.dungeon_room_dimensions}\n\n`;
      markdown += `${room.detailed_description.unique_feature_extra_details}\n\n`;
      markdown += `${room.detailed_description.interactive_element_extra_details}\n\n`;
      if (room.detailed_description.hidden_secret) {
        markdown += `${room.detailed_description.hidden_secret}\n\n`;
      }

      if (
        room.detailed_description.npc_or_monster_list &&
        room.detailed_description.npc_or_monster_list.length > 0
      ) {
        room.detailed_description.npc_or_monster_list.forEach((npc) => {
          markdown += `### ${npc.name}\n`;
          markdown += `${npc.description}\n\n`;
          markdown += `${npc.motivation}\n\n`;
          if (npc.statblock) {
            markdown +=
              statblockToMarkdown(npc.statblock, 'two_columns') + '\n\n'; // Assuming you have this function defined
          }
        });
      }
    });
  }

  return dungeonPageBreaks(markdown);
}

function addPageBreaks(text) {
  const pageBreak = '\\page';
  const maxCharacters = 4800;
  let result = '';
  let remainingText = text;

  while (remainingText.length > maxCharacters) {
    let lastSpaceIndex = remainingText.slice(0, maxCharacters).lastIndexOf(' ');
    result +=
      remainingText.slice(0, lastSpaceIndex) + '\n\n' + pageBreak + '\n\n';
    remainingText = remainingText.slice(lastSpaceIndex + 1);
  }

  result += remainingText;
  return result;
}

function dungeonPageBreaks(text) {
  const pageBreak = '\\page';
  const maxCharacters = 4800;
  let result = '';
  let remainingText = text;

  while (remainingText.length > 0) {
    // Check if the remaining text is shorter than the max limit
    if (remainingText.length <= maxCharacters) {
      result += remainingText;
      break;
    }

    let breakPoint = maxCharacters;
    let lastSpaceIndex = remainingText.lastIndexOf(' ', breakPoint);
    let specialStart = remainingText.lastIndexOf('{{monster', breakPoint);
    let specialEnd = remainingText.indexOf('}}', specialStart) + 2;

    // Adjust break point if it's inside a special section
    if (
      specialStart !== -1 &&
      specialEnd < breakPoint &&
      specialEnd > specialStart
    ) {
      breakPoint = specialEnd;
    } else if (lastSpaceIndex !== -1 && lastSpaceIndex > specialStart) {
      breakPoint = lastSpaceIndex;
    }

    result += remainingText.slice(0, breakPoint) + '\n\n' + pageBreak + '\n\n';
    remainingText = remainingText.slice(breakPoint).trimStart();
  }

  return result;
}

export function convertNPCToMarkdown(npc) {
  let markdown = `### ${npc.character_name.toUpperCase()}\n\n`;

  if (npc.read_aloud_description) {
    markdown += `{{descriptive\n${npc.read_aloud_description}\n}}\n\n`;
  }

  if (npc.combined_details) {
    const paragraphs = npc.combined_details.split('\n\n');
    paragraphs.forEach(para => {
      markdown += `${para}\n:\n\n`;
    });
  }

  if (npc.relationships && Object.keys(npc.relationships).length > 0) {
    markdown += `#### Relationships\n:\n\n`;
    Object.entries(npc.relationships).forEach(([name, description]) => {
      markdown += `**${name}:** ${description}\n:\n\n`;
    });
  }

  // Add statblock if it exists
  if (npc.statblock && npc.statblock.name) {
    markdown += statblockToMarkdown(npc.statblock, 'two_columns') + '\n\n';
  }

  return markdown;
}

export function convertNPCToPlainText(npc) {
  const characterName = npc.character_name.toUpperCase();
  const dashes = '-'.repeat(characterName.length);
  let plainText = `${characterName}\n${dashes}\n\n`;

  if (npc.read_aloud_description) {
    plainText += `${npc.read_aloud_description}\n\n`;
  }

  if (npc.combined_details) {
    const paragraphs = npc.combined_details.split('\n\n');
    paragraphs.forEach(para => {
      plainText += `${para}\n\n`;
    });
  }

  if (npc.relationships && Object.keys(npc.relationships).length > 0) {
    plainText += `Relationships\n\n`;
    Object.entries(npc.relationships).forEach(([name, description]) => {
      plainText += `${name}: ${description}\n\n`;
    });
  }

  // Add statblock if it exists
  if (npc.statblock && npc.statblock.name) {
    plainText += statblockToPlainText(npc.statblock) + '\n\n';
  }

  return plainText;
}

export function statblockToPlainText(obj) {
  let plainText = '';

  plainText += `${obj.name.toUpperCase()}\n`;
  plainText += `${'='.repeat(obj.name.length)}\n\n`;
  plainText += `${obj.type_and_alignment}\n\n`;
  plainText += `Armor Class: ${obj.armor_class}\n`;
  plainText += `Hit Points: ${obj.hit_points}\n`;
  plainText += `Speed: ${obj.speed}\n\n`;

  // Attributes
  plainText += 'STR     DEX     CON     INT     WIS     CHA\n';
  scoresWithMods(obj.attributes).forEach((v) => {
    plainText += `${v}  `;
  });
  plainText += '\n\n';

  if (obj.saving_throws?.trim() !== '') {
    plainText += `Saving Throws: ${obj.saving_throws}\n`;
  }
  if (obj.skills?.trim() !== '') {
    plainText += `Skills: ${obj.skills}\n`;
  }
  if (obj.damage_resistances?.trim() !== '') {
    plainText += `Damage Resistances: ${obj.damage_resistances}\n`;
  }
  if (obj.damage_immunities?.trim() !== '') {
    plainText += `Damage Immunities: ${obj.damage_immunities}\n`;
  }
  plainText += `Condition Immunities: ${obj.condition_immunities}\n`;
  plainText += `Senses: ${obj.senses}\n`;
  plainText += `Languages: ${obj.languages}\n`;
  plainText += `Challenge: ${obj.challenge_rating}\n\n`;

  // Abilities
  if (obj.abilities && obj.abilities.length > 0) {
    obj.abilities.forEach((ability) => {
      plainText += `${ability.name}. ${ability.description}\n\n`;
    });
  }

  // Actions
  plainText += 'ACTIONS\n-------\n';
  obj.actions.forEach((action) => {
    plainText += `${action.name}. ${action.description}\n\n`;
  });

  // Reactions (the SRD 5.1 file keeps them as a list of their own; a sheet the app writes folds them into abilities)
  if (obj.reactions && obj.reactions.length > 0) {
    plainText += 'REACTIONS\n---------\n';
    obj.reactions.forEach((action) => {
      plainText += `${action.name}. ${action.description}\n\n`;
    });
  }

  // Legendary Actions
  if (obj.legendary_actions && obj.legendary_actions.length > 0) {
    plainText += 'LEGENDARY ACTIONS\n-----------------\n';
    obj.legendary_actions.forEach((action) => {
      plainText += `${action.name}. ${action.description}\n\n`;
    });
  }

  return plainText;
}

export function statblockToMarkdown(obj, columns) {
  let wide = '';
  if (columns === 'two_columns') {
    wide = ',wide';
  }
  let markdown = `{{monster,frame${wide}\n`;
  markdown += `## ${obj.name}\n`;
  markdown += `*${obj.type_and_alignment}*\n___\n`;
  markdown += `**Armor Class** :: ${obj.armor_class}\n`;
  markdown += `**Hit Points**  :: ${obj.hit_points}\n`;
  markdown += `**Speed**       :: ${obj.speed}\n`;
  if (obj.saving_throws?.trim() !== '') {
    markdown += `**Saving Throws** :: ${obj.saving_throws}\n`;
  }
  if (obj.skills?.trim() !== '') {
    markdown += `**Skills** :: ${obj.skills}\n`;
  }
  if (obj.damage_resistances?.trim() !== '') {
    markdown += `**Damage Resistances** :: ${obj.damage_resistances}\n`;
  }
  if (obj.damage_immunities?.trim() !== '') {
    markdown += `**Damage Immunities** :: ${obj.damage_immunities}\n`;
  }
  markdown += '___\n';

  const attrs = scoresWithMods(obj.attributes);
  markdown +=
    '|  STR  |  DEX  |  CON  |  INT  |  WIS  |  CHA  |\n|:-----:|:-----:|:-----:|:-----:|:-----:|:-----:|\n';
  attrs.forEach((v, index) => {
    // Include the entire attribute string between the pipes
    markdown += `|${v}`;
    if (index === attrs.length - 1) {
      // If it is the last attribute
      markdown += '|'; // Add a single pipe at the end
    }
  });
  markdown += '\n___\n';

  markdown += `**Condition Immunities** :: ${obj.condition_immunities}\n`;
  markdown += `**Senses**               :: ${obj.senses}\n`;
  markdown += `**Languages**            :: ${obj.languages}\n`;
  markdown += `**Challenge**            :: ${obj.challenge_rating}\n___\n`;

  obj.abilities.forEach((ability) => {
    markdown += `***${ability.name}.*** ${ability.description}\n:\n`;
  });

  markdown += '### Actions\n';
  obj.actions.forEach((action) => {
    markdown += `***${action.name}.*** ${action.description}\n:\n`;
  });
  if (obj.reactions?.length) {
    markdown += '### Reactions\n';
    obj.reactions.forEach((action) => {
      markdown += `***${action.name}.*** ${action.description}\n:\n`;
    });
  }
  if (obj.legendary_actions) {
    markdown += '### Legendary Actions\n';
    obj.legendary_actions.forEach((action) => {
      markdown += `***${action.name}.*** ${action.description}\n:\n`;
    });
  }

  markdown += '}}\n';

  return markdown;
}
