import type { ActionCard, SecretTikiCard, Tiki, CardAction } from './types';

export const INITIAL_TIKIS: Tiki[] = [
  { id: 't1', name: 'Hookipa', color: '#6B7280', symbol: 'Starfish' }, // Gray
  { id: 't2', name: 'Kai',     color: '#3B82F6', symbol: 'Starfish' }, // Blue
  { id: 't3', name: 'Lani',    color: '#F97316', symbol: 'Starfish' }, // Orange
  { id: 't4', name: 'Manu',    color: '#A855F7', symbol: 'Shell' },    // Purple
  { id: 't5', name: 'Nalu',    color: '#22C55E', symbol: 'Shell' },    // Green
  { id: 't6', name: 'Pono',    color: '#EF4444', symbol: 'Shell' },    // Red
  { id: 't7', name: 'Tama',    color: '#EAB308', symbol: 'Fish-bone' },// Yellow
  { id: 't8', name: 'Uka',     color: '#78350F', symbol: 'Fish-bone' },// Brown
  { id: 't9', name: 'Wai',     color: '#EC4899', symbol: 'Fish-bone' } // Pink
];

// Card definition blueprints
const CARD_BLUEPRINTS: Omit<ActionCard, 'id'>[] = [
  { type: 'UP1', name: 'Tiki Up 1', description: 'Move any tiki 1 space up' },
  { type: 'UP2', name: 'Tiki Up 2', description: 'Move any tiki 2 spaces up' },
  { type: 'UP3', name: 'Tiki Up 3', description: 'Move any tiki 3 spaces up' },
  { type: 'TOPPLE', name: 'Tiki Topple', description: 'Move any tiki to the bottom' },
  { type: 'TOAST', name: 'Tiki Toast', description: 'Remove the bottom tiki' }
];

export const generateHand = (playerCount: number): ActionCard[] => {
  // Base setup: 2x UP1, 1x UP2, 1x UP3, 1x TOPPLE, 2x TOAST
  let types: CardAction[] = ['UP1', 'UP1', 'UP2', 'UP3', 'TOPPLE', 'TOAST', 'TOAST'];
  
  // Rule adjustment: 3 or 4 players means remove one UP1 card per player
  if (playerCount > 2) {
    types.splice(types.indexOf('UP1'), 1); // remove one UP1
  }

  return types.map(t => {
    const bp = CARD_BLUEPRINTS.find(b => b.type === t)!;
    return { ...bp, id: Math.random().toString(36).substring(7) };
  });
};

export const generateSecretCards = (count: number): SecretTikiCard[] => {
  // Create a deck of random secret cards. In the real game there are 27 specific combos.
  // For the MVP, we just shuffle the 9 tikis and pick 3 for each player.
  const cards: SecretTikiCard[] = [];
  for (let i = 0; i < count; i++) {
    const shuffled = [...INITIAL_TIKIS].sort(() => Math.random() - 0.5);
    cards.push({
      id: `secret-${i}`,
      topTikiId: shuffled[0].id,
      middleTikiId: shuffled[1].id,
      bottomTikiId: shuffled[2].id,
    });
  }
  return cards;
};
