/**
 * THE 2024 SHEET'S WRITTEN CR LINE, "5 (XP 1,800; PB +3)". A 2024 sheet keeps its CR as numbers (`cr_str`, `xp`, `pb`);
 * this line is derived from them for the readers that take the line (the library row and its CR sort, the stat block
 * search, the NPC context). Written by assembly, the 2014-to-2024 conversion, the maker's starts, the sheet editor and
 * the library's load step, all through this one function (plans/HANDOFF-maker-known-bugs-order-2026-12-14.md, item 1).
 * No imports, so the library composable can take it without the generator.
 */
export function crLine2024({ cr_str: crStr, xp, pb }) {
  const p = pb ?? 2;
  return `${crStr} (XP ${(xp ?? 0).toLocaleString('en-US')}; PB ${p >= 0 ? '+' : ''}${p})`;
}
