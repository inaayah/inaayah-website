export interface ArcadeSpotlightGame {
  id: string;
  title: string;
  genre: string;
  tagline: string;
  accent: string;
  icon: string;
  format: string;
  coverImage?: string;
  weight?: number; // Higher weight = featured more often in UTC daily rotation
}

export const ARCADE_GAMES: readonly ArcadeSpotlightGame[] = [
  {
    id: 'outlier',
    title: 'Outlier',
    genre: 'Odd One Out',
    tagline: 'Spot the 1 item that breaks the hidden link across 5 snappy daily rounds spanning Science, Geography, Nature, Space, and History.',
    accent: '#E63946',
    icon: '🎯',
    format: '5 Rapid Rounds · 2 Forgiving Tries',
    weight: 3,
  },
  {
    id: 'atlas',
    title: 'Atlas',
    genre: 'World Geography',
    tagline: 'Match iconic flags, capital cities, and global landmarks across 5 fast daily geography rounds.',
    accent: '#3B82F6',
    icon: '🌍',
    format: '5 Rapid Rounds · 2 Forgiving Tries',
    weight: 3,
  },
  {
    id: 'scale',
    title: 'Scale',
    genre: 'Higher or Lower',
    tagline: 'Call Higher or Lower across 5 daily matchups—landmark heights, animal speeds, mountains, rivers, cities, and planets.',
    accent: '#F59E0B',
    icon: '↕️',
    format: '5 Daily Matchups · 0-Second Rules',
    weight: 3,
  },
  {
    id: 'epoch',
    title: 'Epoch',
    genre: 'Timeline Order',
    tagline: 'Sort 5 iconic historical inventions, space milestones, and discoveries from earliest to latest in 2 tries.',
    accent: '#3B82F6',
    icon: '⏳',
    format: '5 Milestones · 1 Free Year Hint',
    weight: 3,
  },
  {
    id: 'chain',
    title: 'Chain',
    genre: 'Word Ladder',
    tagline: 'Transform the starting 4-letter word into the goal word by changing one letter per rung.',
    accent: '#10B981',
    icon: '🔗',
    format: '4-Letter Word Ladder · Smart Hint',
    weight: 3,
  },
  {
    id: 'gauge',
    title: 'Gauge',
    genre: 'Physical Estimation',
    tagline: 'Pour exact liquid levels, slice areas, count dot swarms, and balance scales by eye—zero rules to memorize.',
    accent: '#F59E0B',
    icon: '⚖️',
    format: '5 Daily Trials · Instant % Reveal',
    weight: 3,
  },
  {
    id: 'pulse',
    title: 'Pulse',
    genre: 'Visual Memory',
    tagline: 'Watch glowing tile constellations flash briefly on a 3×3 or 4×4 grid, then tap them back from memory.',
    accent: '#8B5CF6',
    icon: '⚡',
    format: '5 Escalating Flash Rounds',
    weight: 3,
  },
  {
    id: 'quartet',
    title: 'Quartet',
    genre: 'Word Groups',
    tagline: 'Sort 16 everyday words into 4 hidden themes with 5 forgiving tries and 1 free smart hint.',
    accent: '#3B82F6',
    icon: '🧩',
    format: '4×4 Connections Grid',
    weight: 3,
  },
  {
    id: 'hive',
    title: 'Hive',
    genre: 'Word Honeycomb',
    tagline: 'Spell everyday words from 7 honeycomb letters using the golden center hex. Find 6 words to win or hunt the Pangram.',
    accent: '#F59E0B',
    icon: '🍯',
    format: '7-Letter Honeycomb · Goal 6',
    weight: 3,
  },
  {
    id: 'eyetest',
    title: 'Optik: Daily EyeTest',
    genre: 'Optical Calibration',
    tagline: '5 daily visual calibration rounds drawn from a rotating pool of 20 geometric, typographic, and chromatic benchmarks.',
    accent: '#3B82F6',
    icon: '👁️',
    format: '20-Game Visual Pool · 5 Rounds',
    coverImage: '/images/eyetest-cover.jpg',
    weight: 3,
  },
  {
    id: 'meadow',
    title: 'Meadow',
    genre: 'Tents & Trees',
    tagline: 'Pair every pine tree with an adjacent tent matching row and column counts—no two tents touching.',
    accent: '#10B981',
    icon: '⛺',
    format: '5×5 to 7×7 Daily Clearing',
    weight: 2,
  },
  {
    id: 'mosaic',
    title: 'Mosaic',
    genre: 'Nonogram',
    tagline: 'Chisel hidden pixel constellations using row and column run-length clues with zero guessing.',
    accent: '#A855F7',
    icon: '❖',
    format: '5×5 to 7×7 Pixel Art',
    weight: 2,
  },
  {
    id: 'lexis',
    title: 'Lexis',
    genre: 'Word Deduction',
    tagline: 'Crack the daily 5-letter word using a semantic clue and color-coded letter feedback.',
    accent: '#E63946',
    icon: '🔤',
    format: '5-Letter Daily Word',
    weight: 2,
  },
  {
    id: 'prism',
    title: 'Prism',
    genre: 'Color Matrix',
    tagline: 'Swap tiles into a smooth 2D chromatic gradient between locked anchor corners.',
    accent: '#60A5FA',
    icon: '🎨',
    format: '4×4 & 5×5 Hue Gradient',
    weight: 2,
  },
  {
    id: 'sudoku',
    title: 'Sudoku',
    genre: '6×6 Mini Sudoku',
    tagline: 'Fill every row, column, and 2×3 box with digits 1–6 in a fast, zero-guess daily sprint.',
    accent: '#94A3B8',
    icon: '🔢',
    format: '6×6 Daily Mini Grid',
    weight: 2,
  },
  {
    id: 'sovereign',
    title: 'Sovereign',
    genre: 'Royal Crowns',
    tagline: 'Place one crown in every row, column, and color region without any two crowns touching.',
    accent: '#3B82F6',
    icon: '👑',
    format: '6×6 to 8×8 Kingdom',
  },
  {
    id: 'equinox',
    title: 'Equinox',
    genre: 'Binary Grid',
    tagline: 'Balance equal suns and moons in every line with no three-in-a-row, guided by = and × clues.',
    accent: '#3B82F6',
    icon: '☀️',
    format: '100% Deductive Binary',
  },
  {
    id: 'circuit',
    title: 'Circuit',
    genre: 'Path Relay',
    tagline: 'Draw one continuous path through numbered relays 1 → 2 → 3 while visiting every open tile.',
    accent: '#60A5FA',
    icon: '🔌',
    format: '5×5 & 6×6 Hamiltonian Path',
  },
  {
    id: 'vista',
    title: 'Vista',
    genre: 'Skyscrapers',
    tagline: 'Place tower heights 1–N so the visible skyline from each border matches edge sightlines.',
    accent: '#60A5FA',
    icon: '🏙️',
    format: '4×4 & 5×5 Skyline Grid',
  },
  {
    id: 'span',
    title: 'Span',
    genre: 'Bridge Network',
    tagline: 'Connect numbered islands with single or double orthogonal bridges into one unified network.',
    accent: '#CBD5E1',
    icon: '🌉',
    format: 'Hashi Bridge Puzzle',
  },
  {
    id: 'forge',
    title: 'Forge',
    genre: 'Number Synthesis',
    tagline: 'Combine 6 source numbers with +, −, ×, and ÷ to hit the exact 3-digit target integer.',
    accent: '#3B82F6',
    icon: '⚒️',
    format: 'Daily Target Arithmetic',
  },
  {
    id: 'beacon',
    title: 'Beacon',
    genre: 'Light Up Logic',
    tagline: 'Illuminate every corridor with light beacons without two beacons shining on each other.',
    accent: '#60A5FA',
    icon: '🔆',
    format: 'Akari Starlight Grid',
  },
  {
    id: 'armada',
    title: 'Armada',
    genre: 'Naval Deduction',
    tagline: 'Locate the hidden fleet from row/column tallies and sonar contacts with zero ships touching.',
    accent: '#10B981',
    icon: '🚢',
    format: 'Battleship Solitaire',
  },
  {
    id: 'parcel',
    title: 'Parcel',
    genre: 'Sector Partition',
    tagline: 'Divide the grid into non-overlapping rectangles matching every area beacon.',
    accent: '#F59E0B',
    icon: '📐',
    format: 'Shikaku Area Grid',
  },
  {
    id: 'vault',
    title: 'Vault',
    genre: 'Caged Cipher',
    tagline: 'Fill digits 1–N per row and column so every dashed arithmetic cage hits its math target.',
    accent: '#10B981',
    icon: '🔐',
    format: 'KenKen Math Cages',
  },
  {
    id: 'tessera',
    title: 'Tessera',
    genre: 'Polyomino Packing',
    tagline: 'Rotate, flip, and interlock polyomino tiles around locked obsidian anchors.',
    accent: '#10B981',
    icon: '🧱',
    format: 'Spatial Packing Vault',
  },
  {
    id: 'kinetic',
    title: 'Kinetic',
    genre: 'Ballistics & Orbits',
    tagline: 'Aim trajectories across laser mirrors, gravity wells, and ballistic wind in 5 stages.',
    accent: '#60A5FA',
    icon: '🎯',
    format: '5 Daily Physics Trials',
  },
  {
    id: 'chrono',
    title: 'Chrono',
    genre: 'Millisecond Rhythm',
    tagline: 'Test your internal clock across blind intervals, radar intercepts, and BPM beats.',
    accent: '#3B82F6',
    icon: '⏱️',
    format: '5 Timing Trials',
  },
  {
    id: 'vector',
    title: 'Vector',
    genre: 'Force & Torque',
    tagline: 'Balance thrusters, torque fulcrums, and centers of mass into zero-net equilibrium.',
    accent: '#E63946',
    icon: '🧭',
    format: '5 Statics Stages',
  },
  {
    id: 'roche',
    title: 'Roche',
    genre: 'Orbital Cataclysm',
    tagline: 'Slingshot a rogue probe through an N-body star system to shatter target moons.',
    accent: '#F59E0B',
    icon: '🪐',
    format: 'Daily Orbital System',
  },
];

export const QUICK_PICK_IDS = ['outlier', 'scale', 'atlas', 'eyetest', 'gauge', 'pulse'] as const;

const ARCADE_EPOCH_UTC_MS = Date.UTC(2026, 9, 30); // 2026-10-30

export function getArcadeDayNumber(date: Date = new Date()): number {
  const todayUtcMs = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  return Math.max(1, Math.floor((todayUtcMs - ARCADE_EPOCH_UTC_MS) / 86_400_000) + 1);
}

/**
 * Deterministic daily index into ARCADE_GAMES based on UTC calendar day.
 * Weighted toward instant-play hits while cycling cleanly across all arcade games.
 */
export function getDailyArcadeSpotlightIndex(date: Date = new Date()): number {
  const weightedPool: number[] = [];
  ARCADE_GAMES.forEach((g, idx) => {
    const copies = g.weight ?? 1;
    for (let i = 0; i < copies; i++) weightedPool.push(idx);
  });

  const dateKey = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`;
  let h = 2166136261;
  for (let i = 0; i < dateKey.length; i++) {
    h ^= dateKey.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 2246822507);
  h ^= h >>> 13;
  const unsigned = h >>> 0;
  return weightedPool[unsigned % weightedPool.length];
}
