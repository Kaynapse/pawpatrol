// Pup configuration — single source of truth for everything pup-related.
// Claude Code: import this wherever you need pup data. Do not hardcode pup
// properties anywhere else in the codebase.

export const PUPS = {
  chase: {
    id: 'chase',
    name: 'Chase',
    color: '#4A90D9',
    colorDark: '#2C5F8A',
    snoutColor: '#F5D5A0',
    badgeColor: '#FFD700',
    tool: 'megaphone',
    toolEffect: 'shockwave',  // visual: expanding ring of pixels from tap point
    toolColor: '#FFD700',
    scene: 'city',
    sceneColors: { sky: '#87CEEB', ground: '#555555', accent: '#FF6B00' },
    goodObjects: ['citizen', 'kitten', 'puppy'],
    badObjects: ['mudpuddle', 'cone', 'boulder'],
    voiceClip: 'sounds/chase.mp3',
    unlocked: true,
  },
  marshall: {
    id: 'marshall',
    name: 'Marshall',
    color: '#E84040',
    colorDark: '#A02020',
    snoutColor: '#F5D5A0',
    badgeColor: '#FFD700',
    tool: 'hose',
    toolEffect: 'waterstream',  // visual: arc of blue pixel dots shooting up
    toolColor: '#4FC3F7',
    scene: 'forest',
    sceneColors: { sky: '#87CEEB', ground: '#4A7C3F', accent: '#8B4513' },
    goodObjects: ['cat_tree', 'bird', 'rabbit'],
    badObjects: ['smoke', 'rock', 'thorn'],
    voiceClip: 'sounds/marshall.mp3',
    unlocked: false,
  },
  rubble: {
    id: 'rubble',
    name: 'Rubble',
    color: '#F5A623',
    colorDark: '#B87A10',
    snoutColor: '#F5D5A0',
    badgeColor: '#FFD700',
    tool: 'crane',
    toolEffect: 'scoopbeam',  // visual: yellow vertical line shoots up, widens at hit
    toolColor: '#F5A623',
    scene: 'construction',
    sceneColors: { sky: '#FFA500', ground: '#8B6914', accent: '#666666' },
    goodObjects: ['puppy', 'hardhat', 'toolbox'],
    badObjects: ['boulder', 'beam', 'rubble_chunk'],
    voiceClip: 'sounds/rubble.mp3',
    unlocked: false,
  },
  rocky: {
    id: 'rocky',
    name: 'Rocky',
    color: '#4CAF50',
    colorDark: '#2E7D32',
    snoutColor: '#9E9E9E',
    badgeColor: '#FFD700',
    tool: 'arm',
    toolEffect: 'robotarm',  // visual: segmented arm extends pixel by pixel upward
    toolColor: '#9E9E9E',
    scene: 'beach',
    sceneColors: { sky: '#87CEEB', ground: '#F4D03F', accent: '#1E90FF' },
    goodObjects: ['can', 'bottle', 'newspaper'],
    badObjects: ['oil', 'garbage', 'plastic'],
    voiceClip: 'sounds/rocky.mp3',
    unlocked: false,
  },
  zuma: {
    id: 'zuma',
    name: 'Zuma',
    color: '#FF7043',
    colorDark: '#BF360C',
    snoutColor: '#F5D5A0',
    badgeColor: '#FFD700',
    tool: 'hovercraft',
    toolEffect: 'net',  // visual: horizontal net pixels fan out from tap center
    toolColor: '#90EE90',
    scene: 'ocean',
    sceneColors: { sky: '#87CEEB', ground: '#1E90FF', accent: '#00BFFF' },
    goodObjects: ['swimmer', 'dolphin', 'crab'],
    badObjects: ['jellyfish', 'wave', 'shark'],
    voiceClip: 'sounds/zuma.mp3',
    unlocked: false,
  },
  skye: {
    id: 'skye',
    name: 'Skye',
    color: '#F48FB1',
    colorDark: '#C2185B',
    snoutColor: '#F5D5A0',
    badgeColor: '#FFD700',
    tool: 'helicopter',
    toolEffect: 'claw',  // visual: claw drops from above toward tap point
    toolColor: '#F48FB1',
    scene: 'sky',
    sceneColors: { sky: '#B3E5FC', ground: '#FFFFFF', accent: '#90CAF9' },
    goodObjects: ['bird', 'balloon', 'kite_rescue'],
    badObjects: ['stormcloud', 'kite_tangle', 'thunder'],
    voiceClip: 'sounds/skye.mp3',
    unlocked: false,
  },
}

// Ordered list for the pup select screen — Chase always first
export const PUP_ORDER = ['chase', 'marshall', 'rubble', 'rocky', 'zuma', 'skye']

// Global pixel art color palette — use ONLY these values anywhere in the game canvas
export const PALETTE = {
  // Pup signature colors
  chase:    '#4A90D9',
  marshall: '#E84040',
  rubble:   '#F5A623',
  rocky:    '#4CAF50',
  zuma:     '#FF7043',
  skye:     '#F48FB1',
  // Common
  black:    '#000000',
  white:    '#FFFFFF',
  tan:      '#F5D5A0',
  gold:     '#FFD700',
  border:   '#2C1810',
  // Environments
  sky:      '#87CEEB',
  ground:   '#8B6914',
  // Object states
  goodGlow: '#90EE90',   // green tint border on rescueable objects
  badTint:  '#FF6B6B',   // red tint border on hazard objects
  // HUD
  hudBg:    '#1A1A2E',
  hudText:  '#FFFFFF',
  starFull: '#FFD700',
  starEmpty:'#555555',
}
