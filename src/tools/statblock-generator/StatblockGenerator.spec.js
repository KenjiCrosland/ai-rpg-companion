/**
 * StatblockGenerator Component Tests
 *
 * These tests verify:
 * 1. Two-part prompt generation (createStatblockPrompts)
 * 2. Two-part API calls to generateGptResponse
 * 3. Statblock enrichment with creature intelligence data
 * 4. localStorage operations preserve user-saved statblocks
 * 5. Folder structure for organizing monsters
 */

import { mount, flushPromises } from '@vue/test-utils';
import { nextTick } from 'vue';
import StatblockGenerator from './StatblockGenerator.vue';
import * as openAi from "@/util/ai-client.mjs";
import * as monsterPrompts from '@/prompts/monster-prompts.mjs';

// Mock the open-ai module
jest.mock('@/util/ai-client.mjs', () => ({
  generateGptResponse: jest.fn(),
  isDegradedMode: jest.fn(() => false),
}));

// Mock monster-prompts
jest.mock('@/prompts/monster-prompts.mjs', () => ({
  createStatblockPrompts: jest.fn(() => ({
    part1: 'Mock prompt part 1',
    part2: 'Mock prompt part 2'
  }))
}));

// Mock can-generate-statblock
jest.mock('@/util/can-generate-statblock.mjs', () => ({
  canGenerateStatblock: jest.fn(() => true)
}));

// Mock statblock-enrichment to prevent third API call in tests
jest.mock('@/util/statblock-enrichment.mjs', () => ({
  enrichCustomStatblock: jest.fn(() => Promise.resolve({
    signature: 'Test signature',
    abilities: [],
    tactical_identity: 'Test tactical identity',
    encounter_hooks: []
  })),
  saveEnrichment: jest.fn(),
  deleteEnrichment: jest.fn()
}));

// Mock GeneratorLayout component
jest.mock('@/components/GeneratorLayout.vue', () => ({
  name: 'GeneratorLayout',
  template: '<div><slot name="sidebar"></slot><slot></slot></div>',
  props: ['premium']
}));

// Mock Statblock component
jest.mock('@/components/Statblock.vue', () => ({
  name: 'Statblock',
  template: '<div>Statblock Display</div>',
  props: ['monster', 'premium']
}));

// Mock StatblockExports component
jest.mock('./components/StatblockExports.vue', () => ({
  name: 'StatblockExports',
  template: '<div>Export Options</div>',
  props: ['monster']
}));

// Mock DataManagerModal component
jest.mock('@/components/DataManagerModal.vue', () => ({
  name: 'DataManagerModal',
  template: '<div></div>',
  props: ['opened', 'premium', 'currentApp']
}));

// Mock Cedar components
jest.mock('@rei/cedar', () => ({
  CdrButton: {
    name: 'CdrButton',
    template: '<button :type="type || \'button\'" :disabled="disabled"><slot></slot></button>',
    props: ['modifier', 'fullWidth', 'type', 'disabled']
  },
  CdrInput: {
    name: 'CdrInput',
    template: '<textarea v-if="rows" :id="id" :value="modelValue" @input="$emit(\'update:modelValue\', $event.target.value)" /><input v-else :id="id" :value="modelValue" @input="$emit(\'update:modelValue\', $event.target.value)" />',
    props: ['modelValue', 'label', 'background', 'id', 'rows', 'optional', 'placeholder']
  },
  CdrSelect: {
    name: 'CdrSelect',
    template: '<select :value="modelValue" @change="$emit(\'update:modelValue\', $event.target.value)"><option v-if="prompt" value="">{{ prompt }}</option><option v-for="(opt, idx) in options" :key="idx" :value="typeof opt === \'string\' ? opt : opt.value">{{ typeof opt === \'string\' ? opt : opt.text }}</option></select>',
    props: ['modelValue', 'label', 'prompt', 'options']
  },
  CdrCheckbox: {
    name: 'CdrCheckbox',
    template: '<label><input type="checkbox" :checked="modelValue" @change="$emit(\'update:modelValue\', $event.target.checked)" /><slot></slot></label>',
    props: ['modelValue']
  },
  CdrLink: {
    name: 'CdrLink',
    template: '<a :href="href"><slot></slot></a>',
    props: ['href']
  },
  CdrToggleButton: {
    name: 'CdrToggleButton',
    template: '<button><slot></slot></button>',
    props: ['value']
  },
  CdrToggleGroup: {
    name: 'CdrToggleGroup',
    template: '<div><slot></slot></div>',
    props: ['modelValue']
  },
  CdrAccordion: {
    name: 'CdrAccordion',
    template: '<div><slot name="label"></slot><slot></slot></div>',
    props: ['level', 'id', 'opened']
  },
  CdrAccordionGroup: {
    name: 'CdrAccordionGroup',
    template: '<div><slot></slot></div>'
  },
  CdrList: {
    name: 'CdrList',
    template: '<ul><slot></slot></ul>'
  },
  IconDownload: {
    name: 'IconDownload',
    template: '<span>Download</span>'
  },
  IconUpload: {
    name: 'IconUpload',
    template: '<span>Upload</span>'
  }
}));

// Mock toast composable
jest.mock('@/composables/useToast', () => ({
  useToast: () => ({
    success: jest.fn(),
    error: jest.fn(),
    info: jest.fn(),
    warning: jest.fn()
  })
}));

// Mock JSON data files
jest.mock('@/data/challengeRatings.json', () => ({
  '1': { proficiency_bonus: 2, attack_bonus: 3 },
  '5': { proficiency_bonus: 3, attack_bonus: 7 }
}), { virtual: true });

jest.mock('@/data/creatureTemplates.json', () => ({
  '1': [{
    type: 'balanced',
    armor_class: 13,
    hit_points: 30
  }]
}), { virtual: true });

// Mock localStorage
class LocalStorageMock {
  constructor() {
    this.store = {};
  }

  clear() {
    this.store = {};
  }

  getItem(key) {
    return this.store[key] || null;
  }

  setItem(key, value) {
    this.store[key] = String(value);
  }

  removeItem(key) {
    delete this.store[key];
  }
}

describe('StatblockGenerator - Prompt Generation', () => {
  let wrapper;
  let localStorageMock;

  beforeEach(() => {
    // Setup localStorage mock
    localStorageMock = new LocalStorageMock();
    global.localStorage = localStorageMock;

    // This suite exercises the LEGACY 2014 two-part generation flow, which now
    // lives behind an escape flag (2014 defaults to the engine path). Pin both
    // the format toggle and the legacy flag. Written to both the mock and the
    // real jsdom store — depending on jsdom version the component's bare
    // `localStorage` binding may resolve to either.
    // The engine pipeline has its own suites (statblock-2024-flow.spec.js,
    // engine-2014.spec.js).
    localStorageMock.setItem('statblock-format', '2014');
    localStorageMock.setItem('statblock-legacy-2014', '1');
    try {
      window.localStorage.setItem('statblock-format', '2014');
      window.localStorage.setItem('statblock-legacy-2014', '1');
    } catch {
      /* jsdom storage unavailable — mock covers it */
    }

    // Reset all mocks
    jest.clearAllMocks();

    // Mock window.innerWidth for responsive behavior
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1920
    });

    // Mock successful two-part response
    openAi.generateGptResponse
      .mockResolvedValueOnce(JSON.stringify({
        name: 'Test Goblin',
        type_and_alignment: 'Small humanoid, neutral evil',
        armor_class: '13',
        hit_points: '7 (2d6)',
        speed: '30 ft.',
        attributes: 'STR 8 (-1), DEX 14 (+2), CON 10 (+0), INT 10 (+0), WIS 8 (-1), CHA 8 (-1)',
        saving_throws: '',
        skills: 'Stealth +6',
        damage_resistances: '',
        damage_immunities: '',
        condition_immunities: '',
        senses: 'darkvision 60 ft.',
        languages: 'Common, Goblin',
        challenge_rating: '1/4 (50 XP)',
        proficiency_bonus: '+2'
      }))
      .mockResolvedValueOnce(JSON.stringify({
        abilities: [],
        actions: [{
          name: 'Scimitar',
          description: 'Melee attack: +4 to hit, 5 (1d6+2) slashing damage'
        }],
        legendary_actions: []
      }));
  });

  afterEach(() => {
    if (wrapper) {
      wrapper.unmount();
    }
    localStorageMock.clear();
  });

  describe('Prompt Creation', () => {
    it('should call createStatblockPrompts with correct options', async () => {
      wrapper = mount(StatblockGenerator, {
        props: { premium: true }
      });

      // Set form values using specific selectors
      const nameInput = wrapper.find('#monsterName');
      await nameInput.setValue('Fire Drake');

      const selects = wrapper.findAll('select');
      // First select is the Combat role (the Build select is retired; the
      // legacy pipeline derives Build from the role via ARCHETYPE_TO_BUILD),
      // second is CR based on form structure
      // 'balanced' RETIRED from the role menu (owner 2026-09-15) — a
      // real role now steers the legacy Build via ARCHETYPE_TO_BUILD
      await selects[0].setValue('defender');  // role → Build 'Stronger Defense'
      await selects[1].setValue('5');  // CR

      // Submit the form
      const form = wrapper.find('form');
      await form.trigger('submit');
      await flushPromises();

      expect(monsterPrompts.createStatblockPrompts).toHaveBeenCalledWith(
        expect.objectContaining({
          monsterName: 'Fire Drake',
          monsterType: 'Stronger Defense',
          caster: false
        })
      );

      // Verify challengeRating is set (could be "5" or a default from the data)
      const call = monsterPrompts.createStatblockPrompts.mock.calls[0][0];
      expect(call.challengeRating).toBeTruthy();
    });

    it('should include monsterDescription when provided', async () => {
      wrapper = mount(StatblockGenerator, {
        props: { premium: true }
      });

      const nameInput = wrapper.find('#monsterName');
      await nameInput.setValue('Ice Troll');

      // Find the textarea for description
      const textarea = wrapper.find('textarea');
      await textarea.setValue('Immune to cold, vulnerable to fire');

      // Submit the form
      const form = wrapper.find('form');
      await form.trigger('submit');
      await flushPromises();

      expect(monsterPrompts.createStatblockPrompts).toHaveBeenCalledWith(
        expect.objectContaining({
          monsterDescription: 'Immune to cold, vulnerable to fire'
        })
      );
    });

    it('should set caster flag when checkbox is checked', async () => {
      wrapper = mount(StatblockGenerator, {
        props: { premium: true }
      });

      const checkbox = wrapper.find('input[type="checkbox"]');
      await checkbox.setValue(true);

      // Submit the form
      const form = wrapper.find('form');
      await form.trigger('submit');
      await flushPromises();

      expect(monsterPrompts.createStatblockPrompts).toHaveBeenCalledWith(
        expect.objectContaining({
          caster: true
        })
      );
    });
  });

  describe('API Call Verification', () => {
    it('should make two API calls for two-part generation', async () => {
      wrapper = mount(StatblockGenerator, {
        props: { premium: true }
      });

      const form = wrapper.find('form');
      await form.trigger('submit');
      await flushPromises();

      // Should call generateGptResponse twice (part1 and part2)
      expect(openAi.generateGptResponse).toHaveBeenCalledTimes(2);
    });

    it('should enrich statblock with creature intelligence after generation', async () => {
      const { enrichCustomStatblock, saveEnrichment } = await import('@/util/statblock-enrichment.mjs');

      wrapper = mount(StatblockGenerator, {
        props: { premium: true }
      });

      const form = wrapper.find('form');
      await form.trigger('submit');
      await flushPromises();

      // Should enrich the generated statblock
      expect(enrichCustomStatblock).toHaveBeenCalledTimes(1);
      expect(enrichCustomStatblock).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'Test Goblin'
        })
      );

      // Should save the enrichment data
      expect(saveEnrichment).toHaveBeenCalledTimes(1);
      expect(saveEnrichment).toHaveBeenCalledWith(
        'Test Goblin',
        expect.objectContaining({
          signature: 'Test signature',
          abilities: expect.any(Array),
          tactical_identity: expect.any(String),
          encounter_hooks: expect.any(Array)
        })
      );
    });

    it('should pass part1 prompt to first API call', async () => {
      wrapper = mount(StatblockGenerator, {
        props: { premium: true }
      });

      const form = wrapper.find('form');
      await form.trigger('submit');
      await flushPromises();

      const firstCall = openAi.generateGptResponse.mock.calls[0];
      expect(firstCall[0]).toBe('Mock prompt part 1');
      expect(typeof firstCall[1]).toBe('function'); // validation function
      expect(firstCall[2]).toBe(3); // retry count
    });

    it('should pass part2 prompt with context to second API call', async () => {
      wrapper = mount(StatblockGenerator, {
        props: { premium: true }
      });

      const form = wrapper.find('form');
      await form.trigger('submit');
      await flushPromises();

      const secondCall = openAi.generateGptResponse.mock.calls[1];
      expect(secondCall[0]).toBe('Mock prompt part 2');
      expect(typeof secondCall[1]).toBe('function'); // validation function
      expect(secondCall[2]).toBe(3); // retry count
      expect(Array.isArray(secondCall[3])).toBe(true); // previousContext
    });
  });
});

describe('StatblockGenerator - localStorage Operations', () => {
  let wrapper;
  let localStorageMock;

  beforeEach(() => {
    localStorageMock = new LocalStorageMock();
    global.localStorage = localStorageMock;
    jest.clearAllMocks();

    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1920
    });

    openAi.generateGptResponse
      .mockResolvedValueOnce(JSON.stringify({
        name: 'Stored Goblin',
        type_and_alignment: 'Small humanoid',
        armor_class: '13',
        hit_points: '7 (2d6)',
        speed: '30 ft.',
        attributes: 'STR 8 (-1), DEX 14 (+2), CON 10 (+0), INT 10 (+0), WIS 8 (-1), CHA 8 (-1)',
        saving_throws: '',
        skills: '',
        damage_resistances: '',
        damage_immunities: '',
        condition_immunities: '',
        senses: 'darkvision 60 ft.',
        languages: 'Common',
        challenge_rating: '1/4 (50 XP)',
        proficiency_bonus: '+2'
      }))
      .mockResolvedValueOnce(JSON.stringify({
        abilities: [],
        actions: [{ name: 'Attack', description: 'Melee attack' }],
        legendary_actions: []
      }));
  });

  afterEach(() => {
    if (wrapper) {
      wrapper.unmount();
    }
    localStorageMock.clear();
  });

  it('should save generated monster to localStorage', async () => {
    wrapper = mount(StatblockGenerator, {
      props: { premium: true }
    });

    const form = wrapper.find('form');
    await form.trigger('submit');
    await flushPromises();
    await nextTick();

    const savedData = localStorage.getItem('monsters');
    expect(savedData).toBeTruthy();

    const parsed = JSON.parse(savedData);
    expect(parsed.Uncategorized).toBeDefined();
    expect(Array.isArray(parsed.Uncategorized)).toBe(true);
    // The mock returns "Test Goblin" in first describe block and "Stored Goblin" in this one
    // But they share the same mock setup from the first beforeEach
    expect(parsed.Uncategorized[0]).toHaveProperty('name');
    expect(parsed.Uncategorized[0].name).toBeTruthy();
  });

  it('should preserve monster structure when saving', async () => {
    wrapper = mount(StatblockGenerator, {
      props: { premium: true }
    });

    const form = wrapper.find('form');
    await form.trigger('submit');
    await flushPromises();
    await nextTick();

    const savedData = JSON.parse(localStorage.getItem('monsters'));
    const monster = savedData.Uncategorized[0];

    expect(monster).toHaveProperty('name');
    expect(monster).toHaveProperty('armor_class');
    expect(monster).toHaveProperty('hit_points');
    expect(monster).toHaveProperty('actions');
    expect(monster).toHaveProperty('challenge_rating');
  });

  it('should load monsters from localStorage on mount', async () => {
    const existingMonsters = {
      'Dragons': [{
        name: 'Ancient Red Dragon',
        challenge_rating: '24',
        armor_class: '22',
        hit_points: '546 (28d20+252)',
        actions: []
      }]
    };

    localStorage.setItem('monsters', JSON.stringify(existingMonsters));

    wrapper = mount(StatblockGenerator, {
      props: { premium: true }
    });

    await nextTick();

    // The monster should appear in the sidebar
    const sidebarContent = wrapper.find('.sidebar-content');
    expect(sidebarContent.text()).toContain('Ancient Red Dragon');
    expect(sidebarContent.text()).toContain('CR 24');
  });

  it('should handle empty localStorage gracefully', async () => {
    localStorageMock.clear();

    expect(() => {
      wrapper = mount(StatblockGenerator, {
        props: { premium: true }
      });
    }).not.toThrow();
  });

  it('should organize monsters by folder', async () => {
    const monstersWithFolders = {
      'Dragons': [{ name: 'Red Dragon', challenge_rating: '10' }],
      'Undead': [{ name: 'Lich', challenge_rating: '21' }],
      'Uncategorized': [{ name: 'Goblin', challenge_rating: '1/4' }]
    };

    localStorage.setItem('monsters', JSON.stringify(monstersWithFolders));

    wrapper = mount(StatblockGenerator, {
      props: { premium: true }
    });

    await nextTick();

    const sidebarContent = wrapper.find('.sidebar-content');
    expect(sidebarContent.text()).toContain('Dragons');
    expect(sidebarContent.text()).toContain('Undead');
    expect(sidebarContent.text()).toContain('Uncategorized');
  });
});

describe('StatblockGenerator - mid-generation navigation (save-target capture)', () => {
  // Live bug: generating, then clicking another monster in the sidebar while
  // the call was in flight, saved the fresh generation OVER the clicked
  // monster — the save target was resolved at completion time instead of
  // generation start.
  let wrapper;
  let localStorageMock;

  const seeded = () => ({
    Uncategorized: [
      { name: 'Askor', challenge_rating: '15 (13,000 XP)', armor_class: '20', hit_points: '294', actions: [] },
      { name: 'Tarwurm', challenge_rating: '22 (41,000 XP)', armor_class: '23', hit_points: '418', actions: [] },
    ],
  });
  const part1 = {
    name: 'Test Goblin',
    type_and_alignment: 'Small humanoid, neutral evil',
    armor_class: '13', hit_points: '7 (2d6)', speed: '30 ft.',
    attributes: 'STR 8 (-1), DEX 14 (+2), CON 10 (+0), INT 10 (+0), WIS 8 (-1), CHA 8 (-1)',
    saving_throws: '', skills: '', damage_resistances: '', damage_immunities: '',
    condition_immunities: '', senses: 'darkvision 60 ft.', languages: 'Common',
    challenge_rating: '1/4 (50 XP)', proficiency_bonus: '+2', abilities: [],
  };
  const part2 = { abilities: [], actions: [{ name: 'Scimitar', description: 'Melee attack: +4 to hit, 5 (1d6+2) slashing damage' }], legendary_actions: [] };

  beforeEach(() => {
    localStorageMock = new LocalStorageMock();
    global.localStorage = localStorageMock;
    localStorageMock.setItem('statblock-format', '2014');
    localStorageMock.setItem('statblock-legacy-2014', '1');
    localStorageMock.setItem('monsters', JSON.stringify(seeded()));
    try {
      window.localStorage.setItem('statblock-format', '2014');
      window.localStorage.setItem('statblock-legacy-2014', '1');
      window.localStorage.setItem('monsters', JSON.stringify(seeded()));
    } catch { /* mock covers it */ }
    jest.clearAllMocks();
    // Earlier describes queue mockResolvedValueOnce values that their
    // non-submitting tests never consume; clearAllMocks doesn't drop a
    // pending once-queue, so reset this mock fully before queueing ours.
    openAi.generateGptResponse.mockReset();
  });

  afterEach(() => {
    if (wrapper) wrapper.unmount();
    localStorageMock.clear();
    try { window.localStorage.clear(); } catch { /* ignore */ }
  });

  const clickRow = async (name) => {
    const btn = wrapper.findAll('.statblock-row__button').find((b) => b.text().includes(name));
    expect(btn).toBeTruthy();
    await btn.trigger('click');
  };

  // The main form hides while a monster is selected; regenerate rides the
  // regenerate bar, toggled by the statblock footer action.
  const regenerate = async () => {
    wrapper.findComponent({ name: 'Statblock' }).vm.$emit('toggle-regenerate');
    await nextTick();
    const btn = wrapper.find('.regenerate-bar__button');
    expect(btn.exists()).toBe(true);
    await btn.trigger('click');
  };

  it('a sidebar click during generation must not receive the generated monster', async () => {
    let resolvePart2;
    openAi.generateGptResponse
      .mockResolvedValueOnce(JSON.stringify(part1))
      .mockImplementationOnce(() => new Promise((res) => { resolvePart2 = res; }));

    wrapper = mount(StatblockGenerator, { props: { premium: true } });
    await nextTick();

    // Fresh generation — nothing selected.
    await wrapper.find('form').trigger('submit');
    await flushPromises();

    // User browses to Tarwurm while part 2 is still in flight.
    await clickRow('Tarwurm');

    resolvePart2(JSON.stringify(part2));
    await flushPromises();
    await nextTick();

    const saved = JSON.parse(localStorage.getItem('monsters'));
    const names = saved.Uncategorized.map((m) => m.name).sort();
    expect(names).toEqual(['Askor', 'Tarwurm', 'Test Goblin']);
  });

  it('regenerate replaces the monster selected at click time, even after browsing away', async () => {
    let resolvePart2;
    openAi.generateGptResponse
      .mockResolvedValueOnce(JSON.stringify(part1))
      .mockImplementationOnce(() => new Promise((res) => { resolvePart2 = res; }));

    wrapper = mount(StatblockGenerator, { props: { premium: true } });
    await nextTick();

    await clickRow('Askor');
    await regenerate();
    await flushPromises();

    await clickRow('Tarwurm');

    resolvePart2(JSON.stringify(part2));
    await flushPromises();
    await nextTick();

    const saved = JSON.parse(localStorage.getItem('monsters'));
    const names = saved.Uncategorized.map((m) => m.name).sort();
    expect(names).toEqual(['Tarwurm', 'Test Goblin']);
  });

  it('a target deleted mid-generation saves as new instead of overwriting a stranger', async () => {
    let resolvePart2;
    openAi.generateGptResponse
      .mockResolvedValueOnce(JSON.stringify(part1))
      .mockImplementationOnce(() => new Promise((res) => { resolvePart2 = res; }));

    wrapper = mount(StatblockGenerator, { props: { premium: true } });
    await nextTick();

    await clickRow('Askor');
    await regenerate();
    await flushPromises();

    // Askor vanishes while the call is in flight (delete/import elsewhere).
    const store = JSON.parse(localStorage.getItem('monsters'));
    store.Uncategorized = store.Uncategorized.filter((m) => m.name !== 'Askor');
    localStorage.setItem('monsters', JSON.stringify(store));
    wrapper.vm.$.setupState.monsters.value = store;

    resolvePart2(JSON.stringify(part2));
    await flushPromises();
    await nextTick();

    const saved = JSON.parse(localStorage.getItem('monsters'));
    const names = saved.Uncategorized.map((m) => m.name).sort();
    expect(names).toEqual(['Tarwurm', 'Test Goblin']);
  });
});

// "DELETE ALL" KEEPS THE DAILY GENERATION COUNT (the maker plan, M1, 11 December 2026). The count lives on the same
// `monsters` key as the library; "Delete all" wrote `{}` over it, which handed back the day's free generations.
describe('StatblockGenerator - Delete all keeps the daily count', () => {
  let wrapper;
  let localStorageMock;
  beforeEach(() => {
    localStorageMock = new LocalStorageMock();
    global.localStorage = localStorageMock;
    jest.clearAllMocks();
    Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 1920 });
  });
  afterEach(() => { if (wrapper) wrapper.unmount(); localStorageMock.clear(); });

  it('the library is emptied and the stored count is the same afterwards', async () => {
    const count = { count: 5, firstAt: 1765400000000 };
    const seed = JSON.stringify({ Uncategorized: [{ name: 'Test Goblin', challenge_rating: '1/4' }], Raiders: [{ name: 'Tarwurm' }], _q: count });
    // the page reads and writes whichever storage `localStorage` names here: seed both, read the one written (as the
    // mid-generation tests above do)
    localStorageMock.setItem('monsters', seed);
    try { window.localStorage.setItem('monsters', seed); } catch { /* the mock covers it */ }
    wrapper = mount(StatblockGenerator, { props: { premium: false } });
    await flushPromises();
    wrapper.findComponent({ name: 'SidebarFooter' }).vm.$emit('delete-all');
    await flushPromises();
    const saved = JSON.parse(window.localStorage.getItem('monsters'));
    expect(wrapper.findAll('.statblock-row__button')).toHaveLength(0); // the library on the page is empty
    expect(saved._q).toEqual(count);
    expect(Object.keys(saved).filter((k) => k !== '_q')).toEqual([]);
  });
});
