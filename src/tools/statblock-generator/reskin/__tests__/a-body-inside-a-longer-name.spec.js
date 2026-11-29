/**
 * B1 — A BODY FOUND INSIDE A LONGER NAME IS CHECKED AGAINST THE ROUTE CALL'S TYPE (29 Nov).
 *
 * The real sheet calls these in this order: `readPath` reads the path call's answer
 * (StatblockGenerator.vue, inside `pathOn`), `dispatch` turns it into a decision, and once the route
 * call has also returned, `settleVariantBody` settles the body before `chooseLine` runs. These tests
 * call the same three, in the same order, on the call's answer as the recordings hold it.
 */
import { readPath, dispatch, settleVariantBody } from '../path.mjs';

const decide = ({ named, receipt, concept, routeType }) => {
  const fields = { name: '', concept, cr: 4, role: null, edition: '2024' };
  const raw = { assembly: 'twist', assembly_receipt: concept, print_body: named, print_body_receipt: receipt, relation: 'is', species: null, class: null, title: null };
  const read = readPath(raw, { concept, edition: '2024' });
  return { read, decision: settleVariantBody(dispatch(fields, read), read, { routeType, fields }) };
};

describe('B1 — the route type settles a body found inside a longer name', () => {
  it('"Assassin Vine" typed Plant has no print body, and says why', () => {
    const { read, decision } = decide({ named: 'Assassin Vine', receipt: 'assassin vine', concept: 'assassin vine that grapples on hit', routeType: 'Plant' });
    expect(read.found).toBe('head');
    expect(decision.path).toBe('homebrew');
    expect(decision.print_body).toBeNull();
    expect(decision.refusedBody).toMatch(/Assassin Vine.*Plant.*Humanoid/);
  });

  it('"Stone Giant Exile" typed Giant stands on the Stone Giant', () => {
    const { decision } = decide({ named: 'Stone Giant Exile', receipt: 'stone giant exile', concept: 'a stone giant exile', routeType: 'Giant' });
    expect(decision).toMatchObject({ path: 'twist', print_body: 'Stone Giant' });
  });

  it('"Cave Troll" typed Undead is still the Troll — a name at the end is not type-checked', () => {
    const { read, decision } = decide({ named: 'Cave Troll', receipt: 'cave troll', concept: 'an undead cave troll', routeType: 'Undead' });
    expect(read.found).toBe('tail');
    expect(decision).toMatchObject({ path: 'twist', print_body: 'Troll' });
  });

  it('"Assassin Vine" with no route type keeps its body, as today', () => {
    const { decision } = decide({ named: 'Assassin Vine', receipt: 'assassin vine', concept: 'assassin vine', routeType: null });
    expect(decision).toMatchObject({ path: 'twist', print_body: 'Assassin' });
  });

  it('"Bugbear" typed Humanoid is still the Bugbear Warrior — an alias is not type-checked', () => {
    const { read, decision } = decide({ named: 'Bugbear', receipt: 'bugbear', concept: 'bugbear barbarian chief', routeType: 'Humanoid' });
    expect(read.found).toBe('alias');
    expect(decision.print_body).toBe('Bugbear Warrior');
  });
});
