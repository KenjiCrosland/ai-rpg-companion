/**
 * THE THREE COPY ACTIONS, ONE OWNER (Release 1, Part C). The export panel and the sheet bar's Export menu both
 * copy through these, so a fix to one format reaches both.
 *
 * Each returns a promise that resolves true when the text reached the clipboard, false when it did not; the
 * existing toast still fires, and a caller may also confirm in place (the owner's live test: the first click on
 * Export "looked like it did nothing").
 */
import { statblockToMarkdown } from '@/util/convertToMarkdown.mjs';
import { renderStatblock2024Homebrewery } from '../format-2024/render.mjs';
import { convertToImprovedInitiative } from '@/util/convertToImprovedInitiative.mjs';
import { convertToFoundryVTT } from '@/util/convertToFoundryVTT.mjs';
import { useToast } from '@/composables/useToast';

export const ROLL20_EXTENSION_URL = 'https://chromewebstore.google.com/detail/conjure-creature/oepoeaoeoaaedbgobaegpfamofhkbifo';

export function useStatblockExport(getMonster, getColumns = () => 'two_columns') {
  const toast = useToast();
  const copy = (text, ok) => navigator.clipboard.writeText(text)
    .then(() => { toast.success(ok); return true; })
    .catch(() => { toast.error('Failed to copy content.'); return false; });
  const is2024 = () => getMonster()?.format === '2024';
  return {
    is2024,
    copyAsMarkdown: () => copy(
      is2024() ? renderStatblock2024Homebrewery(getMonster()) : statblockToMarkdown(getMonster(), getColumns()),
      'Copied as markdown — paste into Homebrewery to format.'),
    copyAsVTT: () => copy(convertToFoundryVTT(getMonster()), 'Copied for Foundry VTT.'),
    copyAsImprovedInitiative: () => copy(JSON.stringify(convertToImprovedInitiative(getMonster())), 'Copied for Improved Initiative.'),
  };
}
