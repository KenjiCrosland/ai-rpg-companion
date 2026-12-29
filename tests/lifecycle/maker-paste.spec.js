import fs from 'node:fs';
import { test, expect } from '@playwright/test';
import { gotoTool } from '../helpers/page-nav.js';

/**
 * THE MAKER'S PASTE START, END TO END (plans/HANDOFF-maker-paste-order-2026-12-13.md, sections 4 and 5). Pasted text is
 * read with no AI: what was read is said in counts, a 2014 caster keeps its spells, a homebrew block pasted with its
 * formatted copy keeps every named ability, and our own Homebrewery export reads back. No request reaches the AI proxy
 * in any of these; the daily generation count does not move.
 *
 * The blocks are written here: a 2014 caster in D&D Beyond's 2014 page layout from SRD 5.1 text, an invented homebrew
 * monster, and a block as our own 2024 Homebrewery export writes it. No site's text.
 */
const MAGE_2014 = `Mage
Medium humanoid (any race), any alignment
Armor Class 12 (15 with mage armor)
Hit Points 40 (9d8)
Speed 30 ft.
STR
9 (-1)
DEX
14 (+2)
CON
11 (+0)
INT
17 (+3)
WIS
12 (+1)
CHA
11 (+0)
Saving Throws Int +6, Wis +4
Skills Arcana +6, History +6
Senses passive Perception 11
Languages any four languages
Challenge 6 (2,300 XP)
Proficiency Bonus +3
Traits

Spellcasting. The mage is a 9th-level spellcaster. Its spellcasting ability is Intelligence (spell save DC 14, +6 to hit with spell attacks). The mage has the following wizard spells prepared:

Cantrips (at will): fire bolt, light, mage hand, prestidigitation

1st level (4 slots): detect magic, mage armor, magic missile, shield

2nd level (3 slots): misty step, suggestion

3rd level (3 slots): counterspell, fireball, fly

4th level (3 slots): greater invisibility, ice storm

5th level (1 slot): cone of cold

Actions

Dagger. Melee or Ranged Weapon Attack: +5 to hit, reach 5 ft. or range 20/60 ft., one target. Hit: 4 (1d4 + 2) piercing damage.`;

// THE 2024 MAGE AS A COPY FROM A PDF GIVES IT (the 5e.tools and PDF order, 14 December): written here from our own SRD 5.2
// data in the layout measured on the SRD PDF. Lines break where the column ends, three scores share a line, the
// small-capital labels come out split ("D ex"), the minus is "−", a label starts a line ("Hit:"), and one word is
// hyphenated at a line's end ("us-" / "ing").
const MAGE_PDF_2024 = `Mage
Medium or Small Humanoid, Neutral
AC 15 Initiative +2 (12)
HP 81 (18d8)
Speed 30 ft.
MOD SAVE MOD SAVE MOD SAVE
Str 9 −1 −1 D ex 14 +2 +2 Con 11 +0 +0
I nt 17 +3 +6 WIS 12 +1 +4 C ha 11 +0 +0
Skills Arcana +6, History +6, Perception +4
Gear Wand
Senses Passive Perception 14
Languages Common and any three languages
CR 6 (XP 2,300; PB +3)
Actions
Multiattack. The mage makes three Arcane Burst attacks.
Arcane Burst. Melee or Ranged Attack Roll: +6, reach 5
ft. or range 120 ft.
Hit: 16 (3d8 + 3) Force damage.
Spellcasting. The mage casts one of the following spells,
us-
ing Intelligence as the spellcasting ability (spell save
DC 14):
At Will: Detect Magic, Light, Mage Armor, Mage Hand,
Prestidigitation
2/Day Each: Fireball, Invisibility
1/Day Each: Cone of Cold, Fly
Bonus Actions
Misty Step (3/Day). The mage casts Misty Step, using the
same spellcasting ability as Spellcasting.
Reactions
Protective Magic (3/Day). The mage casts Counterspell or
Shield in response to the spell's trigger, using the same
spellcasting ability as Spellcasting.`;

// AN INVENTED HOMEBREW BLOCK IN THE SHAPES A REAL MESSY PASTE SHOWED (the messy-block order, 14 December): Initiative on
// the AC line above its DEX modifier, a type with commas inside its brackets, a trait whose name stands alone on its line
// (it lands in no ability), and saving throws that break the arithmetic (STR +9 on STR 16 with PB +2).
const MESSY = `Ironbark Sentinel
Large Construct (Guardian, Warforged, Tree), Lawful Neutral
AC 16    Initiative +7 (17)
HP 52 (8d10 + 8)
Speed 30 ft.
STR\t16\t+3\t+9
DEX\t10\t+0\t+0
CON\t12\t+1\t+1
INT\t6\t−2\t−2
WIS\t10\t+0\t+0
CHA\t6\t−2\t−2
Senses Passive Perception 10
Languages —
CR 3 (XP 700; PB +2)
Traits
Rooted sentinel
While it stands on soil, the sentinel can't be moved against its will.
Barkskin. The sentinel has Resistance to Piercing damage.
Actions
Slam. Melee Attack Roll: +5, reach 5 ft. Hit: 7 (1d8 + 3) Bludgeoning damage.`;

const HOMEBREW = `Rustjaw Hound
Medium Monstrosity, Unaligned
AC 15 (natural armor)    Initiative +2 (12)
HP 52 (8d8 + 16)
Speed 40 ft.
		MOD	SAVE
STR	17	+3	+3
DEX	14	+2	+2
CON	15	+2	+2
		MOD	SAVE
INT	3	−4	−4
WIS	12	+1	+1
CHA	6	−2	−2
Senses Passive Perception 13
Languages None
CR 3 (XP 700; PB +2)
Traits
Iron hunger. The hound can smell metal within 60 feet.
Rust bite aura: Nonmagical metal that touches the hound corrodes.
Actions
Multiattack: The hound makes two bite attacks.
Bite: Melee Weapon Attack: +5 to hit, reach 5 ft., one target. Hit: 1d10+3 piercing damage plus 1d4 acid damage.`;
const HOMEBREW_HTML = HOMEBREW.split('\n').map((l) => {
  const m = /^(Iron hunger|Rust bite aura|Multiattack|Bite)([.:])(.*)$/.exec(l);
  return m ? `<p><strong><em>${m[1]}${m[2]}</em></strong>${m[3]}</p>` : `<p>${l}</p>`;
}).join('');

const HOMEBREWERY_2024 = `{{monster,frame
## Bog Lantern
*Small Fey, Chaotic Neutral*

**AC**         :: 13
**HP**         :: 27 (6d6 + 6)
**Speed**      :: 10 ft., Fly 40 ft. (hover)

**Initiative** :: +3 (13)

|   |   | MOD | SAVE |   |   | MOD | SAVE |   |   | MOD | SAVE |
|:--|:-:|:---:|:----:|:--|:-:|:---:|:----:|:--|:-:|:---:|:----:|
|Str| 6| --2 | --2 |Dex| 16| +3 | +3 |Con| 12| +1 | +1 |
|Int| 10| +0 | +0 |Wis| 14| +2 | +2 |Cha| 15| +2 | +2 |

**Senses**     :: Darkvision 60 ft.; Passive Perception 12
**Languages**  :: Sylvan
**CR**         :: 2 (XP 450; PB +2)

### Traits

***False Light.*** The lantern looks like a lit window from more than 30 feet away.

### Actions

***Scorching Glow.*** *Melee Attack Roll:* +5, reach 5 ft. 10 (2d6 + 3) Fire damage.
}}`;

const library = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('monsters') || '{}'));
const sheets = (lib) => Object.values(lib).filter(Array.isArray).flat();
const quotaOf = (lib) => Object.fromEntries(Object.entries(lib).filter(([, v]) => !Array.isArray(v)));
/** a real paste event, carrying a plain copy and (optionally) a formatted one */
async function paste(page, text, html = '') {
  await page.getByTestId('paste-box').focus();
  await page.getByTestId('paste-box').evaluate((el, { text, html }) => {
    const data = new DataTransfer();
    data.setData('text/plain', text);
    if (html) data.setData('text/html', html);
    el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }));
    el.value = text;
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }, { text, html });
}

let aiCalls;
test.beforeEach(async ({ page }) => {
  aiCalls = [];
  page.on('request', (r) => { if (r.url().includes('/api/ai/')) aiCalls.push(r.url()); });
  await page.setViewportSize({ width: 1440, height: 900 });
  await gotoTool(page, 'statblock-maker');
  await page.getByTestId('maker-start-paste').click();
  await expect(page.getByTestId('paste-start')).toBeVisible();
});
test.afterEach(() => { expect(aiCalls).toEqual([]); });

test.describe('Stat block maker — paste a stat block', () => {
  test('a 2014 caster from D&D Beyond\'s 2014 page: read in counts, opened with its spells, damage as published', async ({ page }) => {
    await paste(page, MAGE_2014);
    await expect(page.getByTestId('paste-edition')).toHaveText('Detected: 2014 rules');
    await expect(page.getByTestId('paste-read')).toHaveText('Read: name, AC, HP, ability scores, CR, 1 trait, 1 action');
    const before = quotaOf(await library(page));
    await page.getByTestId('paste-open').click();
    await expect(page.getByTestId('paste-origin')).toBeVisible();
    await expect(page.locator('#sheet-bar-details')).toBeVisible(); // the balance check's details open
    const [m] = sheets(await library(page));
    expect(m.name).toBe('Mage');
    expect(m.origin).toMatchObject({ kind: 'paste', edition: '2014' });
    expect(m.abilities.find((a) => a.name === 'Spellcasting').description).toMatch(/5th level \(1 slot\): cone of cold/);
    expect(quotaOf(await library(page))).toEqual(before);
  });

  test('a pasted 2014 caster, INT and WIS raised in the editor: its skills, saving throws and passive Perception follow (known-bugs order, item 2)', async ({ page }) => {
    await paste(page, MAGE_2014);
    await page.getByTestId('paste-open').click();
    await page.getByTestId('edit-statblock').click();
    await expect(page.getByTestId('sheet-editor')).toBeVisible();
    await page.getByTestId('edit-INT').fill('21'); // INT 17 to 21: the modifier +3 to +5
    await page.getByTestId('edit-WIS').fill('16'); // WIS 12 to 16: the modifier +1 to +3
    await page.getByTestId('bar-save-edit').click();
    await expect(page.getByTestId('sheet-editor')).toHaveCount(0);
    await page.reload();
    const [m] = sheets(await library(page));
    const n = (line, name) => Number(new RegExp(`${name}\\s*([+-]\\d+)`, 'i').exec(line)?.[1]);
    expect([n(m.skills, 'Arcana'), n(m.skills, 'History'), n(m.saving_throws, 'Int'), n(m.saving_throws, 'Wis'),
      Number(/passive Perception (\d+)/i.exec(m.senses)?.[1])]).toEqual([8, 8, 8, 6, 13]);
  });

  test('a homebrew block with its formatted copy keeps every named ability; as plain text it says which it lost', async ({ page }) => {
    await paste(page, HOMEBREW, HOMEBREW_HTML);
    await expect(page.getByTestId('paste-read')).toHaveText(/2 traits, 2 actions/);
    await expect(page.getByTestId('paste-unread')).toHaveCount(0);
    // the same text, typed (no formatted copy): the patterns read what they can, and the screen says what was read
    await page.getByTestId('paste-box').fill('');
    await page.getByTestId('paste-box').fill(HOMEBREW);
    await expect(page.getByTestId('paste-read')).not.toHaveText(/2 traits/);
    await paste(page, HOMEBREW, HOMEBREW_HTML);
    await page.getByTestId('paste-open').click();
    const [m] = sheets(await library(page));
    expect((m.abilities ?? []).map((a) => a.name)).toEqual(expect.arrayContaining(['Iron hunger', 'Rust bite aura']));
  });

  test('a 2024 stat block copied from a PDF: every ability score read, opened, its damage a round the published one', async ({ page }) => {
    await paste(page, MAGE_PDF_2024);
    await expect(page.getByTestId('paste-edition')).toHaveText('Detected: 2024 rules');
    await expect(page.getByTestId('paste-read')).toContainText('ability scores');
    await expect(page.getByTestId('paste-start')).not.toContainText(/Couldn.t read:[^.]*ability scores/);
    await page.getByTestId('paste-open').click();
    const [m] = sheets(await library(page));
    expect(m.stats).toEqual({ STR: 9, DEX: 14, CON: 11, INT: 17, WIS: 12, CHA: 11 });
    expect(m.sections.Actions.map((e) => e.name)).toEqual(['Multiattack', 'Arcane Burst', 'Spellcasting']);
    expect(m.sections.Actions.find((e) => e.name === 'Spellcasting').text).toMatch(/using Intelligence/);
    await expect(page.locator('#sheet-bar-details').getByTestId('check-dpr')).toHaveAttribute('data-value', '61'); // the details the paste opens
  });

  test('a messy homebrew block: unplaced text is named; the initiative and the whole type are kept; a save is fixed in one click', async ({ page }) => {
    await paste(page, MESSY);
    await expect(page.getByTestId('paste-unplaced')).toBeVisible();
    await expect(page.getByTestId('paste-unplaced')).toContainText('Rooted sentinel');
    // something was not placed: the editor is offered first ("Save and fill it in"); "Save to my library" shows the details
    await expect(page.getByTestId('paste-edit')).toHaveText('Save and fill it in');
    await expect(page.getByTestId('paste-open')).toHaveText('Save to my library');
    await page.getByTestId('paste-open').click();
    let [m] = sheets(await library(page));
    expect([m.initiative_bonus, m.initiative_score, m.type, m.alignment]).toEqual([7, 17, 'Construct (Guardian, Warforged, Tree)', 'Lawful Neutral']);
    // the details the paste opens: the save finding and its two fixes; the proficient one
    await expect(page.locator('#sheet-bar-details').getByTestId('bar-fix-save-prof-STR')).toBeVisible();
    await page.locator('#sheet-bar-details').getByTestId('bar-fix-save-prof-STR').click();
    await expect.poll(async () => sheets(await library(page))[0].saves.STR).toBe(5);
    [m] = sheets(await library(page));
    expect([m.saves.STR, m.initiative_score]).toEqual([5, 17]); // the fix changed the save and nothing else it was not asked to
  });

  test('our own 2024 Homebrewery export reads back; saved, reloaded, the pasted text is still there', async ({ page }) => {
    await paste(page, HOMEBREWERY_2024);
    await expect(page.getByTestId('paste-edition')).toHaveText('Detected: 2024 rules');
    await expect(page.getByTestId('paste-read')).toHaveText('Read: name, AC, HP, ability scores, CR, 1 trait, 1 action');
    await page.getByTestId('paste-open').click();
    const [m] = sheets(await library(page));
    expect([m.name, m.ac, m.hp, m.stats.STR, m.stats.DEX]).toEqual(['Bog Lantern', 13, 27, 6, 16]);
    await page.reload();
    await page.locator('.statblock-row__button', { hasText: 'Bog Lantern' }).click();
    await page.getByTestId('paste-view').click();
    await expect(page.getByTestId('paste-text')).toContainText('***Scorching Glow.***');
  });

});

// THE HOMEBREW FIXTURES (the upcast order's F2 and F3, 27 December): GMs' own blocks, pasted as they were sent
const homebrew = (f) => fs.readFileSync(new URL(`../../src/tools/statblock-generator/format-2024/__tests__/fixtures/homebrew/${f}`, import.meta.url), 'utf8');
test.describe('Stat block maker — what the check leaves out, on pasted homebrew', () => {
  test('read mode: the damage row names the rows it does not count (the emu: its death burst and its bonus-action save)', async ({ page }) => {
    await paste(page, homebrew('yellow-emu.md'));
    await page.getByTestId('paste-open').click();
    const details = page.locator('#sheet-bar-details');
    await expect(details).toBeVisible();
    await expect(details.getByTestId('damage-left-out')).toHaveText('Not counted: Fiery Rejuvanation and Wing Flap. Edit the sheet to say what each counts as.');
  });
  test('edit mode at 1280 × 720: the archfey\'s full check, an arithmetic finding and six spells not counted, fits the side panel', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await paste(page, homebrew('archfey.md'));
    await page.getByTestId('paste-open').click();
    await page.getByTestId('edit-statblock').click(); await expect(page.getByTestId('sheet-editor')).toBeVisible();
    const panel = page.getByTestId('sidebar-check');
    await expect(panel.getByTestId('check-arithmetic')).toHaveCount(1);
    await expect(panel.getByTestId('damage-left-out')).toContainText('6 spells not counted');
    const scroll = await panel.locator('.sidebar-check__body').evaluate((el) => el.scrollHeight - el.clientHeight);
    expect(scroll).toBeLessThanOrEqual(0);
  });
});
