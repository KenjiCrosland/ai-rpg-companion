/**
 * THE ABILITY NAMES A PASTE DECLARES (fix 6 of the maker's paste order; plans/HANDOFF-maker-paste-order-2026-12-13.md).
 * Copying from a web page puts a formatted copy beside the plain text, and in it a stat block's ability names are bold
 * (the page shows them that way). This reads them: the text of every paragraph's opening bold run. What the page marks
 * is what is read; nothing here judges wording. The parser starts a row at each such name (`parseStatblockText(text,
 * { names })`); with no formatted copy, it has none and its own patterns apply.
 */
const BLOCKS = 'p, div, li, dd, td';
const isBold = (el) => /^(?:STRONG|B)$/.test(el.tagName)
  || /font-weight\s*:\s*(?:bold|[6-9]00)/i.test(el.getAttribute?.('style') ?? '');
/** the paragraph's first piece of content, if it is an element that is, or holds only, bold text */
function openingBold(block) {
  let node = block.firstChild;
  while (node && node.nodeType === 3 && !node.textContent.trim()) node = node.nextSibling;
  for (let el = node; el && el.nodeType === 1; el = el.firstElementChild) {
    if (isBold(el)) return el;
    if (el.childNodes.length !== 1 && el.textContent.trim() !== el.firstElementChild?.textContent.trim()) return null;
  }
  return null;
}

/**
 * @param html the paste's `text/html`
 * @param parser a DOMParser (the browser's; a test or script passes jsdom's)
 * A name ends at its first full stop or colon that a space or the end of the bold run follows: an author who bolded
 * "Vicious Greatsword. Melee Attack Roll:" declared the name "Vicious Greatsword" (the audit of 13 December; 1 of 14 real
 * homebrew pages). The page's own punctuation, not its wording.
 * @returns the declared names, each as the page wrote it with its closing full stop or colon taken off, in order
 */
export function namesFromHtml(html, parser = typeof DOMParser !== 'undefined' ? new DOMParser() : null) {
  if (!html || !parser) return [];
  const doc = parser.parseFromString(String(html), 'text/html');
  const out = [];
  for (const block of doc.querySelectorAll(BLOCKS)) {
    if (block.querySelector(BLOCKS)) continue; // the innermost block only
    const bold = openingBold(block);
    if (!bold) continue;
    const run = bold.textContent.replace(/\s+/g, ' ').trim();
    const name = (/^(.*?)[.:](?:\s|$)/.exec(run)?.[1] ?? run).trim();
    if (!name || name.length > 80 || !block.textContent.trim().startsWith(bold.textContent.trim())) continue;
    if (!out.includes(name)) out.push(name);
  }
  return out;
}
