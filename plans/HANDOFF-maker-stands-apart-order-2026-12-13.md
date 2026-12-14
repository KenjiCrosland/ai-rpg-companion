# Order: the maker stands apart from the AI tools

**For:** Opus, building. **From:** Fable, 13 December 2026, after talking it through with Kenji.
**Not committed; commit on Kenji's word. Two wordings below wait on him; build the rest and leave those two as marked.**

## 0. Why

Kenji, 13 December: "I don't want to advertise that I have a suite of ai tools, but I also don't want to look like I'm
hiding it. The whole reason I'm doing a 'maker' is for the SEO benefit and also that this will go over better to the
reddit crowd." And on saying "no AI" on the page: "We don't need to say no ai. Why say a feature we don't have …
unnecessary attention. Include the faq."

So the maker's page makes no claim about AI in its headline, carries nothing that advertises the other tools, answers
the question once in its FAQ, and links to the generator once. This also carries out his ruling of 11 December (no
handoffs between maker and generator in the first release), which the shared sheet let slip.

## 1. What changes

1. **No tool dropdown on the maker.** `GeneratorLayout.vue` renders `ToolNavigation` ("Current Tool") on every tool.
   The maker's page does not show it. Every other tool keeps it as it is.
2. **The maker is not in that dropdown on the other tools.** Remove its entry from `src/data/tool-navigation.js`.
   (This also removes the dead link the audit named, `AUDIT-maker-m1-m3-2026-12-13.md` 3.2.) Keep the maker's URL in
   `src/util/navigation.mjs`: item 4 needs it.
3. **No "Use in encounter" and no "Create NPC" on the maker's sheet.** Both lead into AI tools. Hidden on the maker
   only: the primary button in `SheetBar.vue` and the card footer action on both cards. One switch on the workspace,
   named for what it means (not folded into `ai`: these are links to other tools, not model calls). "Linked NPCs"
   stays: it shows the GM's own links, when they exist.
4. **Links.** (Revised the same day; Fable's recommendation, **waiting on Kenji's yes**.)
   - **Generator → maker: yes, now.** One line on the generator's first screen, under the form, through
     `navigateToTool`. It is how a new page gets found from one that already ranks. **Wording waits on Kenji.**
   - **Maker → generator: not on the first screen in the first pass** (before the page is posted publicly). The
     generator is named, with a link, only inside the FAQ answer (section 2). Revisit after the launch.
5. **The WordPress template** (`wordpress/rpg-companion-statblock-maker.php`): drop my draft's sentence about the
   generator and the other tools from the section under the app, and add an FAQ block in the generator template's
   markup with one entry for now (wording in section 2). The rest of that section's text is Kenji's to write.
6. **Nothing on the maker says "no AI"** outside that FAQ entry. Check the page and the template for any such line
   (the build has none in the app; my SEO draft says "without AI" in its first sentence: take it out).

## 2. Wording waiting on Kenji

- **Maker → generator.** He found "The generator uses AI" apologetic. Candidates, all naming AI as what the tool does:
  - A. "Rather start from an idea? The AI statblock generator drafts one from a sentence." (Fable's pick)
  - B. "Start from an idea instead: describe a monster and the AI generator drafts it."
  - C. "Rather start from an idea? The generator drafts one for you." (the brief's; the word "AI" is on the page it
    opens)
- **Generator → maker.** Proposed: "Have a stat block already, or want to build one by hand? Open the Stat Block Maker."
- **FAQ, two entries** (Kenji, 13 December: say plainly that AI was used in development and helped derive the
  templates from SRD creatures). Drafts for him to reword; every statement in them is checked against the build:
  - "Does the stat block maker use AI?" / "No. Nothing on your sheet is generated, and nothing you type is sent to an
    AI model. A creature template is fixed text scaled by arithmetic, and the balance check compares your numbers with
    the monsters in the D&D System Reference Document. If you want a first draft written from an idea, the
    [statblock generator] is a separate tool that does that with AI."
  - "Was AI used to make it?" / "Yes, in building it. The code was written with an AI coding assistant, which also
    helped derive the creature templates from monsters in the System Reference Document. Where a template follows a
    published monster its card says which one; the rest are original designs and are marked that way."
  Facts behind the second answer: 53 of the 93 templates cite an SRD monster and 40 are marked `invented`
  (`reskin/donors.mjs`), which is what each card's "built from" line shows. Do not write that every template comes
  from an SRD creature.

Until he chooses, build the generator's link with the proposed line, put the FAQ drafts in as they stand, and say so
in the report. Candidates A to C are kept for when the maker's own link is added.

## 3. Tests

End to end (mocked suite; the maker's tests already assert no request reaches the AI proxy):
- the maker's page has no tool dropdown, no "Use in encounter" and no "Create NPC", on a template's sheet and on a
  generated sheet opened there;
- the generator's page still has all three, and its dropdown does not list the maker;
- the generator's link opens the maker; the maker's first screen has no link to the generator.

Mutation proofs: the switch that hides the two buttons ignored (maker test red); the dropdown shown on the maker
(red). Run each filter unmutated first.

Cadence: `npx jest src/tools/statblock-generator src/tools/statblock-maker src/util src/components src/parchment src/composables src/data --maxWorkers=2 --silent`,
`npm run build`, `npm run test:e2e:mocked`. No generation code is touched; no replay needed.

## 4. Not in this order

- The name a template's sheet arrives with (the audit's 3.1): waiting on Kenji's word on "Unnamed Grappler".
- Whether the maker ever gets the AI paste read or "Draft this for me" (the plan's M2 and M4). With the FAQ saying
  the maker does not use AI, adding either means changing that answer. Kenji has not ruled.
- A spelling for the two tools' names ("Statblock" on the generator, "Stat Block" on the maker). Left as they are.
