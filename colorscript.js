/* PuzzleScript Next Color Editor - Core Logic */

const SYMBOL_MAP = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

const DEFAULT_PALETTE_LINE = 'color_palette arnecolors red #f44336 darkred #d32f2f lightred #e57373 brown #795548 darkbrown #5d4037 lightbrown #a1887f orange #ff9800 yellow #ffeb3b green #4caf50 darkgreen #388e3c lightgreen #81c784 blue #2196f3 lightblue #64b5f6 darkblue #1976d2 purple #9c27b0 pink #e91e63 black #000000 white #ffffff lightgray #e0e0e0 gray #9e9e9e darkgray #616161';

const DEFAULT_CUSTOM_COLORS_LINE = '(custom_colors deep-purple #673ab7 indigo #3f51b5 cyan #00bcd4 teal #009688 lime #cddc39 amber #ffc107 deep-orange #ff5722 bright-go-away-green #9dbe9c camo-green #8bac71)';

const BASE_FALLBACK_COLORS = {
  'black': '#000000', 'white': '#ffffff', 'gray': '#808080', 'grey': '#808080',
  'darkgray': '#404040', 'darkgrey': '#404040', 'lightgray': '#d3d3d3', 'lightgrey': '#d3d3d3',
  'red': '#ff0000', 'darkred': '#8b0000', 'lightred': '#ffcccb',
  'brown': '#a52a2a', 'darkbrown': '#5c4033', 'lightbrown': '#b5651d',
  'orange': '#ffa500', 'yellow': '#ffff00', 'green': '#008000', 'darkgreen': '#006400',
  'lightgreen': '#90ee90', 'blue': '#0000ff', 'lightblue': '#add8e6', 'darkblue': '#00008b',
  'purple': '#800080', 'pink': '#ffc0cb', 'transparent': 'transparent'
};

const MATERIALIZE_COLORS = {
  "#ffebee": "red-lighten-5",
  "#ffcdd2": "red-lighten-4",
  "#ef9a9a": "red-lighten-3",
  "#e57373": "red-lighten-2",
  "#ef5350": "red-lighten-1",
  "#f44336": "red",
  "#e53935": "red-darken-1",
  "#d32f2f": "red-darken-2",
  "#c62828": "red-darken-3",
  "#b71c1c": "red-darken-4",
  "#ff8a80": "red-accent-1",
  "#ff5252": "red-accent-2",
  "#ff1744": "red-accent-3",
  "#d50000": "red-accent-4",

  "#fce4ec": "pink-lighten-5",
  "#f8bbd0": "pink-lighten-4",
  "#f48fb1": "pink-lighten-3",
  "#f06292": "pink-lighten-2",
  "#ec407a": "pink-lighten-1",
  "#e91e63": "pink",
  "#d81b60": "pink-darken-1",
  "#c2185b": "pink-darken-2",
  "#ad1457": "pink-darken-3",
  "#880e4f": "pink-darken-4",
  "#ff80ab": "pink-accent-1",
  "#ff4081": "pink-accent-2",
  "#f50057": "pink-accent-3",
  "#c51162": "pink-accent-4",

  "#f3e5f5": "purple-lighten-5",
  "#e1bee7": "purple-lighten-4",
  "#ce93d8": "purple-lighten-3",
  "#ba68c8": "purple-lighten-2",
  "#ab47bc": "purple-lighten-1",
  "#9c27b0": "purple",
  "#8e24aa": "purple-darken-1",
  "#7b1fa2": "purple-darken-2",
  "#6a1b9a": "purple-darken-3",
  "#4a148c": "purple-darken-4",
  "#ea80fc": "purple-accent-1",
  "#e040fb": "purple-accent-2",
  "#d500f9": "purple-accent-3",
  "#aa00ff": "purple-accent-4",

  "#ede7f6": "deep-purple-lighten-5",
  "#d1c4e9": "deep-purple-lighten-4",
  "#b39ddb": "deep-purple-lighten-3",
  "#9575cd": "deep-purple-lighten-2",
  "#7e57c2": "deep-purple-lighten-1",
  "#673ab7": "deep-purple",
  "#5e35b1": "deep-purple-darken-1",
  "#512da8": "deep-purple-darken-2",
  "#4527a0": "deep-purple-darken-3",
  "#311b92": "deep-purple-darken-4",
  "#b388ff": "deep-purple-accent-1",
  "#7c4dff": "deep-purple-accent-2",
  "#651fff": "deep-purple-accent-3",
  "#6200ea": "deep-purple-accent-4",

  "#e8eaf6": "indigo-lighten-5",
  "#c5cae9": "indigo-lighten-4",
  "#9fa8da": "indigo-lighten-3",
  "#7986cb": "indigo-lighten-2",
  "#5c6bc0": "indigo-lighten-1",
  "#3f51b5": "indigo",
  "#3949ab": "indigo-darken-1",
  "#303f9f": "indigo-darken-2",
  "#283593": "indigo-darken-3",
  "#1a237e": "indigo-darken-4",
  "#8c9eff": "indigo-accent-1",
  "#536dfe": "indigo-accent-2",
  "#3d5afe": "indigo-accent-3",
  "#304ffe": "indigo-accent-4",

  "#e3f2fd": "blue-lighten-5",
  "#bbdefb": "blue-lighten-4",
  "#90caf9": "blue-lighten-3",
  "#64b5f6": "blue-lighten-2",
  "#42a5f5": "blue-lighten-1",
  "#2196f3": "blue",
  "#1e88e5": "blue-darken-1",
  "#1976d2": "blue-darken-2",
  "#1565c0": "blue-darken-3",
  "#0d47a1": "blue-darken-4",
  "#82b1ff": "blue-accent-1",
  "#448aff": "blue-accent-2",
  "#2979ff": "blue-accent-3",
  "#2962ff": "blue-accent-4",

  "#e1f5fe": "light-blue-lighten-5",
  "#b3e5fc": "light-blue-lighten-4",
  "#81d4fa": "light-blue-lighten-3",
  "#4fc3f7": "light-blue-lighten-2",
  "#29b6f6": "light-blue-lighten-1",
  "#03a9f4": "light-blue",
  "#039be5": "light-blue-darken-1",
  "#0288d1": "light-blue-darken-2",
  "#0277bd": "light-blue-darken-3",
  "#01579b": "light-blue-darken-4",
  "#80d8ff": "light-blue-accent-1",
  "#40c4ff": "light-blue-accent-2",
  "#00b0ff": "light-blue-accent-3",
  "#0091ea": "light-blue-accent-4",

  "#e0f7fa": "cyan-lighten-5",
  "#b2ebf2": "cyan-lighten-4",
  "#80deea": "cyan-lighten-3",
  "#4dd0e1": "cyan-lighten-2",
  "#26c6da": "cyan-lighten-1",
  "#00bcd4": "cyan",
  "#00acc1": "cyan-darken-1",
  "#0097a7": "cyan-darken-2",
  "#00838f": "cyan-darken-3",
  "#006064": "cyan-darken-4",
  "#84ffff": "cyan-accent-1",
  "#18ffff": "cyan-accent-2",
  "#00e5ff": "cyan-accent-3",
  "#00b8d4": "cyan-accent-4",

  "#e0f2f1": "teal-lighten-5",
  "#b2dfdb": "teal-lighten-4",
  "#80cbc4": "teal-lighten-3",
  "#4db6ac": "teal-lighten-2",
  "#26a69a": "teal-lighten-1",
  "#009688": "teal",
  "#00897b": "teal-darken-1",
  "#00796b": "teal-darken-2",
  "#00695c": "teal-darken-3",
  "#004d40": "teal-darken-4",
  "#a7ffeb": "teal-accent-1",
  "#64ffda": "teal-accent-2",
  "#1de9b6": "teal-accent-3",
  "#00bfa5": "teal-accent-4",

  "#e8f5e9": "green-lighten-5",
  "#c8e6c9": "green-lighten-4",
  "#a5d6a7": "green-lighten-3",
  "#81c784": "green-lighten-2",
  "#66bb6a": "green-lighten-1",
  "#4caf50": "green",
  "#43a047": "green-darken-1",
  "#388e3c": "green-darken-2",
  "#2e7d32": "green-darken-3",
  "#1b5e20": "green-darken-4",
  "#b9f6ca": "green-accent-1",
  "#69f0ae": "green-accent-2",
  "#00e676": "green-accent-3",
  "#00c853": "green-accent-4",

  "#f1f8e9": "light-green-lighten-5",
  "#dcedc8": "light-green-lighten-4",
  "#c5e1a5": "light-green-lighten-3",
  "#aed581": "light-green-lighten-2",
  "#9ccc65": "light-green-lighten-1",
  "#8bc34a": "light-green",
  "#7cb342": "light-green-darken-1",
  "#689f38": "light-green-darken-2",
  "#558b2f": "light-green-darken-3",
  "#33691e": "light-green-darken-4",
  "#ccff90": "light-green-accent-1",
  "#b2ff59": "light-green-accent-2",
  "#76ff03": "light-green-accent-3",
  "#64dd17": "light-green-accent-4",

  "#f9fbe7": "lime-lighten-5",
  "#f0f4c3": "lime-lighten-4",
  "#e6ee9c": "lime-lighten-3",
  "#dce775": "lime-lighten-2",
  "#d4e157": "lime-lighten-1",
  "#cddc39": "lime",
  "#c0ca33": "lime-darken-1",
  "#afb42b": "lime-darken-2",
  "#9e9d24": "lime-darken-3",
  "#827717": "lime-darken-4",
  "#f4ff81": "lime-accent-1",
  "#eeff41": "lime-accent-2",
  "#c6ff00": "lime-accent-3",
  "#aeea00": "lime-accent-4",

  "#fffde7": "yellow-lighten-5",
  "#fff9c4": "yellow-lighten-4",
  "#fff59d": "yellow-lighten-3",
  "#fff176": "yellow-lighten-2",
  "#ffee58": "yellow-lighten-1",
  "#ffeb3b": "yellow",
  "#fdd835": "yellow-darken-1",
  "#fbc02d": "yellow-darken-2",
  "#f9a825": "yellow-darken-3",
  "#f57f17": "yellow-darken-4",
  "#ffff8d": "yellow-accent-1",
  "#ffff00": "yellow-accent-2",
  "#ffea00": "yellow-accent-3",
  "#ffd600": "yellow-accent-4",

  "#fff8e1": "amber-lighten-5",
  "#ffecb3": "amber-lighten-4",
  "#ffe082": "amber-lighten-3",
  "#ffd54f": "amber-lighten-2",
  "#ffca28": "amber-lighten-1",
  "#ffc107": "amber",
  "#ffb300": "amber-darken-1",
  "#ffa000": "amber-darken-2",
  "#ff8f00": "amber-darken-3",
  "#ff6f00": "amber-darken-4",
  "#ffe57f": "amber-accent-1",
  "#ffd740": "amber-accent-2",
  "#ffc400": "amber-accent-3",
  "#ffab00": "amber-accent-4",

  "#fff3e0": "orange-lighten-5",
  "#ffe0b2": "orange-lighten-4",
  "#ffcc80": "orange-lighten-3",
  "#ffb74d": "orange-lighten-2",
  "#ffa726": "orange-lighten-1",
  "#ff9800": "orange",
  "#fb8c00": "orange-darken-1",
  "#f57c00": "orange-darken-2",
  "#ef6c00": "orange-darken-3",
  "#e65100": "orange-darken-4",
  "#ffd180": "orange-accent-1",
  "#ffab40": "orange-accent-2",
  "#ff9100": "orange-accent-3",
  "#ff6d00": "orange-accent-4",

  "#fbe9e7": "deep-orange-lighten-5",
  "#ffccbc": "deep-orange-lighten-4",
  "#ffab91": "deep-orange-lighten-3",
  "#ff8a65": "deep-orange-lighten-2",
  "#ff7043": "deep-orange-lighten-1",
  "#ff5722": "deep-orange",
  "#f4511e": "deep-orange-darken-1",
  "#e64a19": "deep-orange-darken-2",
  "#d84315": "deep-orange-darken-3",
  "#bf360c": "deep-orange-darken-4",
  "#ff9e80": "deep-orange-accent-1",
  "#ff6e40": "deep-orange-accent-2",
  "#ff3d00": "deep-orange-accent-3",
  "#dd2c00": "deep-orange-accent-4",

  "#efebe9": "brown-lighten-5",
  "#d7ccc8": "brown-lighten-4",
  "#bcaaa4": "brown-lighten-3",
  "#a1887f": "brown-lighten-2",
  "#8d6e63": "brown-lighten-1",
  "#795548": "brown",
  "#6d4c41": "brown-darken-1",
  "#5d4037": "brown-darken-2",
  "#4e342e": "brown-darken-3",
  "#3e2723": "brown-darken-4",

  "#fafafa": "grey-lighten-5",
  "#f5f5f5": "grey-lighten-4",
  "#eeeeee": "grey-lighten-3",
  "#e0e0e0": "grey-lighten-2",
  "#bdbdbd": "grey-lighten-1",
  "#9e9e9e": "grey",
  "#757575": "grey-darken-1",
  "#616161": "grey-darken-2",
  "#424242": "grey-darken-3",
  "#212121": "grey-darken-4",

  "#eceff1": "blue-grey-lighten-5",
  "#cfd8dc": "blue-grey-lighten-4",
  "#b0bec5": "blue-grey-lighten-3",
  "#90a4ae": "blue-grey-lighten-2",
  "#78909c": "blue-grey-lighten-1",
  "#607d8b": "blue-grey",
  "#546e7a": "blue-grey-darken-1",
  "#455a64": "blue-grey-darken-2",
  "#37474f": "blue-grey-darken-3",
  "#263238": "blue-grey-darken-4",

  "#000000": "black",
  "#ffffff": "white"
};

const SAMPLE_GAME_SCRIPT = `title Sample Color Demo
author PuzzleScript Powertools

========
OBJECTS
========

Background .
lightgreen green
11111
01111
11101
11111
10111

Wall #
brown darkbrown
00010
11111
01000
11111
00010

Player P
black orange white blue
.000.
.111.
22222
.333.
.3.3.

Crate *
yellow orange darkbrown
00002
01112
01212
01112
22222

Target O
red white
.....
.000.
.010.
.000.
.....

=======
LEGEND
=======

. = Background
# = Wall
P = Player
* = Crate
O = Target

=======
LEVELS
=======

( Level 1 )
#######
#P....#
#..*..#
#...O.#
#######

( Level 2 )
########
#P..#..#
#.*.*..#
#..OO..#
########`;

let colorState = {
  preludeLines: [],
  paletteBaseName: 'arnecolors',
  paletteColors: [],      // [{ name: 'red', hex: '#f44336' }, ...]
  customColors: [],       // [{ name: 'deep-purple', hex: '#673ab7' }, ...]
  objects: {},            // { Name: { name, symbol, colorTokens: [], matrix: [], copyDirective: null } }
  objectOrder: [],
  legend: {},             // { 'P': ['Player'], ... }
  levels: [],             // [{ title: 'Level 1', grid: [['#',...]] }]
  selectedLevelIndex: 0,
  zoom: 1.0,
  baseTileSize: 32,
  undoStack: [],
  redoStack: []
};

let editingSwatch = { listType: null, index: -1 };
let editingSpriteName = null;
let tempSpriteColorTokens = [];
let colorMapCanvas, colorMapCtx;
let selectedRelatedHex = null;
let draggedSpriteSlotIdx = null;
let customColorNameUserSupplied = false;

/* Initialize Application */
window.addEventListener('DOMContentLoaded', () => {
  colorMapCanvas = document.getElementById('colorMapCanvas');
  colorMapCtx = colorMapCanvas.getContext('2d');

  window.addEventListener('keydown', handleColorKeyDown);

  loadAutoSaveColor();
  if (colorState.objectOrder.length === 0) {
    parseFullGameScript(SAMPLE_GAME_SCRIPT);
  }
  refreshSavedColorStatesDropdown();
});

/* Parse Palette & Custom Color Tokens */
function parseColorPairs(tokens) {
  const result = [];
  for (let i = 0; i < tokens.length; i += 2) {
    const name = tokens[i];
    const hex = tokens[i + 1];
    if (name && hex && hex.startsWith('#')) {
      result.push({ name: name, hex: normalizeHex(hex) });
    }
  }
  return result;
}

function normalizeHex(hex) {
  let h = hex.trim();
  if (!h.startsWith('#')) h = '#' + h;
  if (h.length === 4) {
    h = '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3];
  }
  return h.toLowerCase();
}

/* Resolve a Color Token (Named Swatch or Hex) to CSS Hex */
function resolveColorTokenToHex(token) {
  if (!token) return 'transparent';
  const lower = token.toLowerCase();
  if (lower === 'transparent') return 'transparent';
  if (token.startsWith('#')) return normalizeHex(token);

  const inCustom = colorState.customColors.find(c => c.name.toLowerCase() === lower);
  if (inCustom) return inCustom.hex;

  const inPalette = colorState.paletteColors.find(c => c.name.toLowerCase() === lower);
  if (inPalette) return inPalette.hex;

  return BASE_FALLBACK_COLORS[lower] || '#808080';
}

/* Parse Full PuzzleScript Game File */
function processImportGameFile() {
  const rawText = document.getElementById('importGameText').value;
  const errBox = document.getElementById('importGameError');
  errBox.classList.add('d-none');

  if (!rawText.trim()) {
    errBox.innerText = 'Please paste a PuzzleScript game file.';
    errBox.classList.remove('d-none');
    return;
  }

  pushColorUndoState();
  const ok = parseFullGameScript(rawText);
  if (ok) {
    const importModalEl = document.getElementById('importGameModal');
    const importModal = bootstrap.Modal.getInstance(importModalEl);
    if (importModal) importModal.hide();

    // Collect unique raw hex codes from all imported sprites
    const uniqueHexes = collectSpriteRawHexes();
    if (uniqueHexes.length > 0) {
      promptHexColorNaming(uniqueHexes);
    } else {
      showColorToast('Game imported successfully!');
      autoSaveColor();
    }
  }
}

/* Build and open the Hex Naming Modal */
function promptHexColorNaming(hexList) {
  const container = document.getElementById('hexNamingListContainer');
  container.innerHTML = '';

  // Track already-used color names so suggestions don't collide
  const usedNames = new Set([
    ...colorState.paletteColors.map(c => c.name.toLowerCase()),
    ...colorState.customColors.map(c => c.name.toLowerCase())
  ]);

  hexList.forEach((hex, idx) => {
    // Check if an existing palette/custom color already has this exact hex
    const existingMatch =
      colorState.paletteColors.find(c => c.hex.toLowerCase() === hex) ||
      colorState.customColors.find(c => c.hex.toLowerCase() === hex);

    let suggestedName = existingMatch ? existingMatch.name : getNearestMaterializeName(hex);
    if (!suggestedName) suggestedName = `custom-color-${idx + 1}`;

    // Deduplicate suggested name if not an exact existing match
    if (!existingMatch) {
      let baseName = suggestedName;
      let counter = 1;
      while (usedNames.has(suggestedName.toLowerCase())) {
        suggestedName = `${baseName}-${counter++}`;
      }
      usedNames.add(suggestedName.toLowerCase());
    }

    // Find which sprites use this hex
    const usingSprites = colorState.objectOrder.filter(objName => {
      const obj = colorState.objects[objName];
      return obj && obj.colorTokens.some(t => t.startsWith('#') && normalizeHex(t) === hex);
    });

    const row = document.createElement('div');
    row.className = 'd-flex flex-wrap align-items-center justify-content-between gap-2 p-2 bg-dark rounded border border-secondary hex-naming-row';
    row.dataset.hex = hex;

    row.innerHTML = `
      <div class="d-flex align-items-center gap-2">
        <input class="form-check-input mt-0 hex-apply-check" type="checkbox" checked title="Convert this hex to a named color">
        <span class="rounded border border-light flex-shrink-0" style="width: 26px; height: 26px; background-color: ${hex};"></span>
        <div>
          <div class="small font-monospace text-light fw-bold">${hex}</div>
          <div class="text-secondary" style="font-size: 0.72rem;" title="${usingSprites.join(', ')}">
            Used in ${usingSprites.length} sprite${usingSprites.length === 1 ? '' : 's'}
          </div>
        </div>
      </div>

      <div class="d-flex align-items-center gap-2 flex-grow-1 justify-content-end" style="min-width: 220px;">
        <span class="small text-secondary"><i class="fa-solid fa-arrow-right"></i></span>
        <input type="text" class="form-control form-control-sm font-monospace hex-name-input" style="max-width: 220px;" value="${suggestedName}">
      </div>
    `;

    container.appendChild(row);
  });

  const modal = new bootstrap.Modal(document.getElementById('nameHexColorsModal'));
  modal.show();
}

function parseFullGameScript(rawText) {
  const lines = rawText.split('\n').map(l => l.trim());

  let section = 'PRELUDE';
  let preludeLines = [];
  let hasColorPalette = false;
  let hasCustomColors = false;
  let paletteBaseName = 'arnecolors';
  let paletteColors = [];
  let customColors = [];

  let parsedObjects = {};
  let parsedObjectsLower = {};
  let objectOrder = [];
  let currentObj = null;

  let rawLegend = {};
  let rawLegendOrder = [];

  let levels = [];
  let currentLevelLines = [];
  let pendingLevelTitle = '';

  const sectionHeaders = ['OBJECTS', 'LEGEND', 'SOUNDS', 'COLLISIONLAYERS', 'RULES', 'WINCONDITIONS', 'LEVELS'];

  // Helper to match inline custom color syntax: (name)#hex
  const inlineCustomRegex = /^\(([^)]+)\)(#[0-9a-fA-F]{3,6})$/;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Check section header transitions
    const upper = line.toUpperCase();
    if (sectionHeaders.includes(upper)) {
      if (currentObj) {
        parsedObjects[currentObj.name] = currentObj;
        parsedObjectsLower[currentObj.name.toLowerCase()] = currentObj;
        currentObj = null;
      }
      if (section === 'LEVELS' && currentLevelLines.length > 0) {
        levels.push(buildLevelObject(pendingLevelTitle, currentLevelLines, levels.length));
        currentLevelLines = [];
        pendingLevelTitle = '';
      }
      section = upper;
      continue;
    }

    if (line.startsWith('=')) continue;

    // --- PRELUDE ---
    if (section === 'PRELUDE') {
      if (!line) continue;

      if (line.toLowerCase().startsWith('color_palette')) {
        hasColorPalette = true;
        const tokens = line.split(/\s+/);
        if (tokens.length > 2) {
          paletteBaseName = tokens[1];
          paletteColors = parseColorPairs(tokens.slice(2));
        } else {
          paletteBaseName = tokens[1] || 'arnecolors';
          const defaultTokens = DEFAULT_PALETTE_LINE.split(/\s+/).slice(2);
          paletteColors = parseColorPairs(defaultTokens);
        }
      } else if (/^\(\s*custom_colors\b/i.test(line)) {
        hasCustomColors = true;
        const inner = line.replace(/^\(\s*custom_colors\s*/i, '').replace(/\)\s*$/, '').trim();
        customColors = parseColorPairs(inner.split(/\s+/));
      } else {
        preludeLines.push(line);
      }
      continue;
    }

    // --- OBJECTS ---
    if (section === 'OBJECTS') {
      if (!line || line.startsWith('(') || line.startsWith('//')) {
        // Note: A line starting with (name)#hex is a color line, NOT a comment!
        if (!line || !inlineCustomRegex.test(line.split(/\s+/)[0])) {
          if (currentObj) {
            parsedObjects[currentObj.name] = currentObj;
            parsedObjectsLower[currentObj.name.toLowerCase()] = currentObj;
            currentObj = null;
          }
          continue;
        }
      }

      const tokens = line.split(/\s+/);
      const isColorsLine = tokens.every(t =>
        t.startsWith('#') ||
        inlineCustomRegex.test(t) ||
        BASE_FALLBACK_COLORS[t.toLowerCase()] ||
        paletteColors.some(c => c.name.toLowerCase() === t.toLowerCase()) ||
        customColors.some(c => c.name.toLowerCase() === t.toLowerCase())
      );

      if (currentObj && isColorsLine && currentObj.colorTokens.length === 0) {
        // Normalize (name)#hex -> name and register in customColors
        currentObj.colorTokens = tokens.map(t => {
          const match = t.match(inlineCustomRegex);
          if (match) {
            const cName = match[1].trim();
            const cHex = normalizeHex(match[2]);

            const existingCustom = customColors.find(c => c.name.toLowerCase() === cName.toLowerCase());
            const existingPalette = paletteColors.find(c => c.name.toLowerCase() === cName.toLowerCase());
            if (!existingPalette) {
              if (existingCustom) {
                existingCustom.hex = cHex;
              } else {
                customColors.push({ name: cName, hex: cHex });
              }
            }
            return cName;
          }
          return t;
        });
      } else if (currentObj && /^copy:/i.test(line)) {
        currentObj.copyDirective = line;
      } else if (currentObj && (/^[0-9a-zA-Z\.\#\*\+]+$/.test(line) && currentObj.colorTokens.length > 0)) {
        currentObj.matrix.push(line);
      } else {
        if (currentObj) {
          parsedObjects[currentObj.name] = currentObj;
          parsedObjectsLower[currentObj.name.toLowerCase()] = currentObj;
        }

        const nameParts = line.split(/\s+/);
        let name = nameParts[0];
        let sym = '';

        if (nameParts.length > 1 && nameParts[nameParts.length - 1].length === 1) {
          sym = nameParts[nameParts.length - 1];
          name = nameParts.slice(0, -1).join(' ');
        }

        currentObj = {
          name: name,
          symbol: sym,
          colorTokens: [],
          matrix: [],
          copyDirective: null
        };
        objectOrder.push(name);

        if (sym && sym.length === 1) {
          rawLegend[sym] = name;
          if (!rawLegendOrder.includes(sym)) rawLegendOrder.push(sym);
        }
      }
      continue;
    }

    // --- LEGEND ---
    if (section === 'LEGEND') {
      if (!line || line.startsWith('(') || line.startsWith('//')) continue;
      if (line.includes('=')) {
        const eqIdx = line.indexOf('=');
        const key = line.slice(0, eqIdx).trim();
        const valStr = line.slice(eqIdx + 1).trim();
        rawLegend[key] = valStr;
        if (!rawLegendOrder.includes(key)) rawLegendOrder.push(key);
      }
      continue;
    }

    // --- LEVELS ---
    if (section === 'LEVELS') {
      if (!line) {
        if (currentLevelLines.length > 0) {
          levels.push(buildLevelObject(pendingLevelTitle, currentLevelLines, levels.length));
          currentLevelLines = [];
          pendingLevelTitle = '';
        }
        continue;
      }

      if (line.startsWith('(') && line.endsWith(')')) {
        if (currentLevelLines.length > 0) {
          levels.push(buildLevelObject(pendingLevelTitle, currentLevelLines, levels.length));
          currentLevelLines = [];
        }
        pendingLevelTitle = line.slice(1, -1).trim();
        continue;
      }

      if (line.toLowerCase().startsWith('message ')) {
        if (currentLevelLines.length > 0) {
          levels.push(buildLevelObject(pendingLevelTitle, currentLevelLines, levels.length));
          currentLevelLines = [];
        }
        if (!pendingLevelTitle) {
          pendingLevelTitle = line.slice(8).trim();
        }
        continue;
      }

      currentLevelLines.push(line);
    }
  }

  if (currentObj) {
    parsedObjects[currentObj.name] = currentObj;
    parsedObjectsLower[currentObj.name.toLowerCase()] = currentObj;
  }
  if (section === 'LEVELS' && currentLevelLines.length > 0) {
    levels.push(buildLevelObject(pendingLevelTitle, currentLevelLines, levels.length));
  }

  // Inject default color_palette if missing
  if (!hasColorPalette) {
    const defaultTokens = DEFAULT_PALETTE_LINE.split(/\s+/);
    paletteBaseName = defaultTokens[1];
    paletteColors = parseColorPairs(defaultTokens.slice(2));
  }

  // Merge default custom_colors if missing
  if (!hasCustomColors) {
    const inner = DEFAULT_CUSTOM_COLORS_LINE.replace(/^\(\s*custom_colors\s*/i, '').replace(/\)\s*$/, '').trim();
    const defaultCustoms = parseColorPairs(inner.split(/\s+/));
    defaultCustoms.forEach(dc => {
      if (!customColors.some(c => c.name.toLowerCase() === dc.name.toLowerCase())) {
        customColors.push(dc);
      }
    });
  }

  // Resolve copy: directives if present
  Object.values(parsedObjects).forEach(obj => {
    if (obj.copyDirective && obj.matrix.length === 0) {
      const match = obj.copyDirective.match(/copy:([^\s]+)/i);
      if (match) {
        const src = parsedObjectsLower[match[1].toLowerCase()];
        if (src && src.matrix.length > 0) {
          obj.matrix = [...src.matrix];
        }
      }
    }
  });

  // Resolve Legend mappings
  let filteredLegend = {};
  rawLegendOrder.forEach(key => {
    if (key.length !== 1) return;
    const valStr = rawLegend[key];
    if (!valStr || /\bor\b/i.test(valStr)) return;

    const targetNames = valStr.split(/\s+and\s+/i).map(s => s.trim());
    const resolved = targetNames.map(n => parsedObjectsLower[n.toLowerCase()]);
    if (resolved.length > 0 && resolved.every(Boolean)) {
      filteredLegend[key] = resolved.map(o => o.name);
    }
  });

  if (levels.length === 0) {
    levels.push({
      title: 'Level 1',
      grid: Array.from({ length: 8 }, () => Array(8).fill('.'))
    });
  }

  colorState.preludeLines = preludeLines;
  colorState.paletteBaseName = paletteBaseName;
  colorState.paletteColors = paletteColors;
  colorState.customColors = customColors;
  colorState.objects = parsedObjects;
  colorState.objectOrder = objectOrder;
  colorState.legend = filteredLegend;
  colorState.levels = levels;
  colorState.selectedLevelIndex = 0;

  refreshAllColorEditorUI();
  autoFitColorMapZoom();
  return true;
}

function buildLevelObject(title, lines, idx) {
  const w = Math.max(...lines.map(l => l.length));
  const grid = lines.map(l => {
    const chars = Array.from(l);
    while (chars.length < w) chars.push('.');
    return chars;
  });
  return {
    title: title || `Level ${idx + 1}`,
    grid: grid
  };
}

/* Refresh All UI Views */
function refreshAllColorEditorUI() {
  renderColorSwatchesList();
  renderSpritesPreviewUI();
  renderLevelSelectDropdown();
  renderColorMapCanvas();
  updateColorExportOutputs();
}

/* 1. Render Left Column Color Swatches */
function renderColorSwatchesList() {
  const container = document.getElementById('colorSwatchesList');
  if (!container) return;
  container.innerHTML = '';

  const sortSelect = document.getElementById('colorSortSelect');
  const mode = colorState.sortMode || (sortSelect ? sortSelect.value : 'name');
  if (sortSelect && sortSelect.value !== mode) {
    sortSelect.value = mode;
  }

  // Precompute HSL and sprite usage count for sorting
  const combinedColors = [
    ...colorState.paletteColors.map((item, idx) => ({ item, listType: 'palette', index: idx })),
    ...colorState.customColors.map((item, idx) => ({ item, listType: 'custom', index: idx }))
  ].map(entry => {
    const { r, g, b } = hexToRgb(entry.item.hex);
    const hsl = rgbToHsl(r, g, b);
    const usageCount = getSpritesUsingColor(entry.item.name).length;
    return { ...entry, hsl, usageCount };
  });

  combinedColors.sort((a, b) => {
    if (mode === 'hue') {
      // Group achromatic grays/black/white together at the end, sorted dark -> light
      const aNeutral = a.hsl.s < 8;
      const bNeutral = b.hsl.s < 8;
      if (aNeutral !== bNeutral) return aNeutral ? 1 : -1;
      if (aNeutral && bNeutral) return a.hsl.l - b.hsl.l;
      if (a.hsl.h !== b.hsl.h) return a.hsl.h - b.hsl.h;
      return a.hsl.l - b.hsl.l;
    }
    if (mode === 'lightness') {
      if (a.hsl.l !== b.hsl.l) return a.hsl.l - b.hsl.l;
      return a.hsl.h - b.hsl.h;
    }
    if (mode === 'saturation') {
      if (a.hsl.s !== b.hsl.s) return a.hsl.s - b.hsl.s;
      return a.hsl.l - b.hsl.l;
    }
    if (mode === 'usage') {
      if (b.usageCount !== a.usageCount) return b.usageCount - a.usageCount;
    }
    return a.item.name.localeCompare(b.item.name, undefined, { sensitivity: 'base' });
  });

  combinedColors.forEach(({ item, listType, index, usageCount }) => {
    container.appendChild(createSwatchRow(item, listType, index, mode === 'usage' ? usageCount : null));
  });
}

function createSwatchRow(item, listType, index, usageCount = null) {
  const row = document.createElement('div');
  row.className = 'd-flex align-items-center justify-content-between p-1 px-2 rounded border border-secondary bg-dark';
  row.style.cursor = 'pointer';
  row.title = `Click to edit ${item.name} (${item.hex})`;
  row.onclick = () => openEditSwatchModal(listType, index);

  const rightMeta = usageCount !== null
    ? `<span class="badge bg-secondary ms-1" style="font-size: 0.68rem;" title="Used in ${usageCount} sprite(s)">${usageCount}</span>`
    : `<span class="small font-monospace text-secondary ms-1" style="font-size: 0.72rem;">${item.hex}</span>`;

  row.innerHTML = `
    <div class="d-flex align-items-center gap-2 overflow-hidden">
      <span class="rounded border border-light flex-shrink-0" style="width: 18px; height: 18px; background-color: ${item.hex};"></span>
      <span class="small font-monospace text-light text-truncate">${item.name}</span>
    </div>
    ${rightMeta}
  `;
  return row;
}

/* Swatch Editor Modal (Hex, RGB, HSL) */
function openEditSwatchModal(listType, index) {
  editingSwatch = { listType, index };
  const item = listType === 'palette'
    ? colorState.paletteColors[index]
    : colorState.customColors[index];
  if (!item) return;

  const alertBox = document.getElementById('swatchModalAlert');
  if (alertBox) {
    alertBox.classList.add('d-none');
    alertBox.innerText = '';
  }

  document.getElementById('swatchModalName').innerText = item.name;
  document.getElementById('swatchNameInput').value = item.name;

  const renameHint = document.getElementById('swatchRenameHint');
  if (renameHint) {
    if (listType === 'palette') {
      renameHint.classList.remove('d-none');
    } else {
      renameHint.classList.add('d-none');
    }
  }

  closeRelatedSwatchAction();
  syncSwatchFromHex(item.hex);

  const modal = new bootstrap.Modal(document.getElementById('editSwatchModal'));
  modal.show();
}

function updateOldRelatedSwatchPreview() {
  const select = document.getElementById('relatedReplaceTargetSelect');
  const oldBox = document.getElementById('oldRelatedSwatchBox');
  if (!select || !oldBox || !select.value) return;

  const [listType, idxStr] = select.value.split(':');
  const idx = parseInt(idxStr, 10);

  let targetItem = null;
  if (listType === 'palette') {
    targetItem = colorState.paletteColors[idx];
  } else if (listType === 'custom') {
    targetItem = colorState.customColors[idx];
  }

  if (targetItem) {
    oldBox.style.backgroundColor = targetItem.hex;
    oldBox.title = `Old Color: ${targetItem.name} (${targetItem.hex})`;
  }
}

/* Open Action Prompt When a 16x16 Related Color Swatch is Clicked */
function openRelatedSwatchAction(hex) {
  selectedRelatedHex = normalizeHex(hex);

  const actionBox = document.getElementById('relatedSwatchActionBox');
  actionBox.classList.remove('d-none');

  document.getElementById('selectedRelatedSwatchBox').style.backgroundColor = selectedRelatedHex;
  document.getElementById('selectedRelatedHexLabel').innerText = selectedRelatedHex;

  // Suggest nearest unique Materialize color name
  const usedNames = new Set([
    ...colorState.paletteColors.map(c => c.name.toLowerCase()),
    ...colorState.customColors.map(c => c.name.toLowerCase())
  ]);
  let baseSuggestion = getNearestMaterializeName(selectedRelatedHex) || 'custom-color';
  let finalSuggestion = baseSuggestion;
  let counter = 1;
  while (usedNames.has(finalSuggestion.toLowerCase())) {
    finalSuggestion = `${baseSuggestion}-${counter++}`;
  }
  document.getElementById('relatedNewCustomName').value = finalSuggestion;

  // Populate existing colors dropdown (defaulting to the currently edited swatch)
  const select = document.getElementById('relatedReplaceTargetSelect');
  select.innerHTML = '';

  colorState.paletteColors.forEach((c, idx) => {
    const opt = document.createElement('option');
    opt.value = `palette:${idx}`;
    opt.innerText = `${c.name} (${c.hex})`;
    if (editingSwatch.listType === 'palette' && editingSwatch.index === idx) {
      opt.selected = true;
    }
    select.appendChild(opt);
  });

  colorState.customColors.forEach((c, idx) => {
    const opt = document.createElement('option');
    opt.value = `custom:${idx}`;
    opt.innerText = `${c.name} (${c.hex})`;
    if (editingSwatch.listType === 'custom' && editingSwatch.index === idx) {
      opt.selected = true;
    }
    select.appendChild(opt);
  });

  updateOldRelatedSwatchPreview();
}


function syncSwatchFromHex(rawHex) {
  let hex = rawHex.trim();
  if (!hex.startsWith('#')) hex = '#' + hex;
  if (!/^#[0-9a-fA-F]{6}$/.test(hex)) {
    document.getElementById('swatchHexInput').value = rawHex;
    return;
  }
  hex = hex.toLowerCase();

  document.getElementById('swatchHexInput').value = hex;
  document.getElementById('swatchNativePicker').value = hex;
  document.getElementById('swatchPreviewBar').style.backgroundColor = hex;

  const { r, g, b } = hexToRgb(hex);
  document.getElementById('swatchRInput').value = r;
  document.getElementById('swatchGInput').value = g;
  document.getElementById('swatchBInput').value = b;

  const { h, s, l } = rgbToHsl(r, g, b);
  document.getElementById('swatchHInput').value = h;
  document.getElementById('swatchSInput').value = s;
  document.getElementById('swatchLInput').value = l;

  renderRelatedColors(hex);
}

function syncSwatchFromRGB() {
  const r = clamp(parseInt(document.getElementById('swatchRInput').value, 10) || 0, 0, 255);
  const g = clamp(parseInt(document.getElementById('swatchGInput').value, 10) || 0, 0, 255);
  const b = clamp(parseInt(document.getElementById('swatchBInput').value, 10) || 0, 0, 255);

  const hex = rgbToHex(r, g, b);
  document.getElementById('swatchHexInput').value = hex;
  document.getElementById('swatchNativePicker').value = hex;
  document.getElementById('swatchPreviewBar').style.backgroundColor = hex;

  const { h, s, l } = rgbToHsl(r, g, b);
  document.getElementById('swatchHInput').value = h;
  document.getElementById('swatchSInput').value = s;
  document.getElementById('swatchLInput').value = l;

  renderRelatedColors(hex);
}

function syncSwatchFromHSL() {
  const h = clamp(parseInt(document.getElementById('swatchHInput').value, 10) || 0, 0, 360);
  const s = clamp(parseInt(document.getElementById('swatchSInput').value, 10) || 0, 0, 100);
  const l = clamp(parseInt(document.getElementById('swatchLInput').value, 10) || 0, 0, 100);

  const { r, g, b } = hslToRgb(h, s, l);
  const hex = rgbToHex(r, g, b);

  document.getElementById('swatchHexInput').value = hex;
  document.getElementById('swatchNativePicker').value = hex;
  document.getElementById('swatchPreviewBar').style.backgroundColor = hex;

  document.getElementById('swatchRInput').value = r;
  document.getElementById('swatchGInput').value = g;
  document.getElementById('swatchBInput').value = b;

  renderRelatedColors(hex);
}


/* Apply Color Hex and/or Rename Changes */
function applySwatchEdit() {
  const alertBox = document.getElementById('swatchModalAlert');
  if (alertBox) alertBox.classList.add('d-none');

  const rawHex = document.getElementById('swatchHexInput').value.trim();
  const hex = normalizeHex(rawHex);
  if (!/^#[0-9a-fA-F]{6}$/.test(hex)) {
    showSwatchModalAlert('Invalid hex color value.');
    return;
  }

  const newName = document.getElementById('swatchNameInput').value.trim().replace(/\s+/g, '-');
  if (!newName) {
    showSwatchModalAlert('Color name cannot be empty.');
    return;
  }
  if (newName.toLowerCase() === 'transparent') {
    showSwatchModalAlert('"transparent" is a reserved keyword.');
    return;
  }

  const currentItem = editingSwatch.listType === 'palette'
    ? colorState.paletteColors[editingSwatch.index]
    : colorState.customColors[editingSwatch.index];
  if (!currentItem) return;

  const oldName = currentItem.name;
  const isRenamed = newName.toLowerCase() !== oldName.toLowerCase();

  // Check for duplicate names across palette and custom colors
  if (isRenamed) {
    const duplicateInPalette = colorState.paletteColors.some(
      (c, idx) => !(editingSwatch.listType === 'palette' && idx === editingSwatch.index) && c.name.toLowerCase() === newName.toLowerCase()
    );
    const duplicateInCustom = colorState.customColors.some(
      (c, idx) => !(editingSwatch.listType === 'custom' && idx === editingSwatch.index) && c.name.toLowerCase() === newName.toLowerCase()
    );

    if (duplicateInPalette || duplicateInCustom) {
      showSwatchModalAlert(`The color name "${newName}" is already in use. Please choose a unique name.`);
      return;
    }
  }

  pushColorUndoState();

  if (editingSwatch.listType === 'palette') {
    if (isRenamed) {
      // Remove from paletteColors and move to customColors
      colorState.paletteColors.splice(editingSwatch.index, 1);
      colorState.customColors.push({ name: newName, hex: hex });
    } else {
      currentItem.name = newName;
      currentItem.hex = hex;
    }
  } else if (editingSwatch.listType === 'custom') {
    currentItem.name = newName;
    currentItem.hex = hex;
  }

  // Update any sprites referencing the old color name
  if (oldName !== newName) {
    const oldLower = oldName.toLowerCase();
    colorState.objectOrder.forEach(objName => {
      const obj = colorState.objects[objName];
      if (!obj || !obj.colorTokens) return;
      obj.colorTokens = obj.colorTokens.map(tok =>
        tok.toLowerCase() === oldLower ? newName : tok
      );
    });
  }

  const modalEl = document.getElementById('editSwatchModal');
  const modal = bootstrap.Modal.getInstance(modalEl);
  if (modal) modal.hide();

  refreshAllColorEditorUI();
  autoSaveColor();
  showColorToast(isRenamed ? `Renamed "${oldName}" to "${newName}"!` : 'Swatch color updated!');
}


/* Add New Custom Color */
function openAddCustomColorModal() {
  customColorNameUserSupplied = false;
  const nameInput = document.getElementById('newCustomColorName');
  const noteEl = document.getElementById('newCustomColorSuggestionNote');

  nameInput.value = '';
  document.getElementById('newCustomColorHex').value = '#ffd700';
  document.getElementById('newCustomColorPicker').value = '#ffd700';

  if (noteEl) {
    noteEl.innerText = '';
    noteEl.classList.add('d-none');
  }

  suggestMaterializeName('#ffd700');

  const modal = new bootstrap.Modal(document.getElementById('addCustomColorModal'));
  modal.show();
}

function handleCustomNameManualInput() {
  const nameInput = document.getElementById('newCustomColorName');
  const hexInput = document.getElementById('newCustomColorHex');
  if (!nameInput || !hexInput) return;

  // Mark as user-supplied if non-empty; reset if cleared back to empty
  customColorNameUserSupplied = nameInput.value.trim().length > 0;
  suggestMaterializeName(hexInput.value);
}

function addNewCustomColor() {
  const rawName = document.getElementById('newCustomColorName').value.trim().replace(/\s+/g, '-');
  const hexInput = document.getElementById('newCustomColorHex');
  const rawHex = hexInput.value.trim();

  // Accept 3- or 6-digit hex codes with or without a leading '#'
  if (!/^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(rawHex)) {
    showColorToast('Enter a valid color name and hex value.');
    return;
  }

  const hex = normalizeHex(rawHex);
  hexInput.value = hex;

  if (!rawName) {
    showColorToast('Enter a valid color name and hex value.');
    return;
  }

  pushColorUndoState();
  colorState.customColors.push({ name: rawName, hex: hex });

  const modalEl = document.getElementById('addCustomColorModal');
  const modal = bootstrap.Modal.getInstance(modalEl);
  if (modal) modal.hide();

  refreshAllColorEditorUI();
  autoSaveColor();
  showColorToast(`Added custom color "${rawName}".`);
}

/* 2. Render Middle-Top Sprites Section */
function renderSpritesPreviewUI() {
  const container = document.getElementById('spritesPreviewContainer');
  if (!container) return;
  container.innerHTML = '';

  colorState.objectOrder.forEach(objName => {
    const obj = colorState.objects[objName];
    if (!obj) return;

    const slot = document.createElement('div');
    slot.className = 'palette-item';
    slot.style.cursor = 'pointer';
    slot.title = `Click to edit ${obj.name} colors`;
    slot.onclick = () => openEditSpriteColorsModal(obj.name);

    const thumb = createSpriteThumbnailCanvas(obj, 28);
    slot.appendChild(thumb);

    const label = document.createElement('span');
    label.className = 'small font-monospace text-light';
    label.innerText = obj.name;
    slot.appendChild(label);

    container.appendChild(slot);
  });
}

function createSpriteThumbnailCanvas(obj, size = 28, overrideTokens = null) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  canvas.className = 'palette-thumb bg-checkerboard';
  const ctx = canvas.getContext('2d');
  drawSpriteObjectOnCanvas(ctx, obj, 0, 0, size, overrideTokens);
  return canvas;
}

function drawSpriteObjectOnCanvas(ctx, obj, xPos, yPos, size, overrideTokens = null) {
  const tokens = overrideTokens || obj.colorTokens || [];
  const resolvedColors = tokens.map(t => resolveColorTokenToHex(t));

  if (obj.matrix && obj.matrix.length > 0) {
    const rows = obj.matrix.length;
    const cols = obj.matrix[0].length;
    const cellW = size / cols;
    const cellH = size / rows;

    for (let r = 0; r < rows; r++) {
      const y1 = Math.floor(yPos + r * cellH);
      const y2 = Math.ceil(yPos + (r + 1) * cellH);

      for (let c = 0; c < cols; c++) {
        const ch = obj.matrix[r][c];
        const colorIdx = (ch === '.' || ch === ' ') ? -1 : SYMBOL_MAP.indexOf(ch);
        if (colorIdx >= 0 && colorIdx < resolvedColors.length) {
          const fill = resolvedColors[colorIdx];
          if (fill && fill !== 'transparent') {
            const x1 = Math.floor(xPos + c * cellW);
            const x2 = Math.ceil(xPos + (c + 1) * cellW);
            ctx.fillStyle = fill;
            ctx.fillRect(x1, y1, x2 - x1, y2 - y1);
          }
        }
      }
    }
  } else if (resolvedColors.length > 0 && resolvedColors[0] !== 'transparent') {
    ctx.fillStyle = resolvedColors[0];
    ctx.fillRect(Math.floor(xPos), Math.floor(yPos), Math.ceil(size), Math.ceil(size));
  }
}

/* Modal: Edit Individual Sprite Colors */
function openEditSpriteColorsModal(objName) {
  const obj = colorState.objects[objName];
  if (!obj) return;

  editingSpriteName = objName;
  tempSpriteColorTokens = [...(obj.colorTokens || [])];

  document.getElementById('spriteModalTitle').innerText = objName;
  renderSpriteModalSlots();
  updateSpriteModalPreview();

  const modal = new bootstrap.Modal(document.getElementById('editSpriteColorsModal'));
  modal.show();
}

/* Compute and Render 16x16 Swatches for Related Color Harmonies & Adjustments */
function renderRelatedColors(baseHex) {
  const container = document.getElementById('relatedColorsContainer');
  if (!container) return;
  container.innerHTML = '';

  const { r, g, b } = hexToRgb(baseHex);
  const { h, s, l } = rgbToHsl(r, g, b);

  const hslHex = (hue, sat, light) => {
    const wrappedH = ((hue % 360) + 360) % 360;
    const clampedS = clamp(sat, 0, 100);
    const clampedL = clamp(light, 0, 100);
    const rgb = hslToRgb(wrappedH, clampedS, clampedL);
    return rgbToHex(rgb.r, rgb.g, rgb.b);
  };

  const groups = [
    { label: 'Saturation +10%', colors: [hslHex(h, s + 10, l)] },
    { label: 'Saturation -10%', colors: [hslHex(h, s - 10, l)] },
    { label: 'Brightness +10%', colors: [hslHex(h, s, l + 10)] },
    { label: 'Brightness -10%', colors: [hslHex(h, s, l - 10)] },
    { label: 'Complementary', colors: [hslHex(h + 180, s, l)] },
    { label: 'Split Complementary', colors: [hslHex(h + 150, s, l), hslHex(h + 210, s, l)] },
    { label: 'Analogous', colors: [hslHex(h - 30, s, l), hslHex(h + 30, s, l)] },
    { label: 'Triad', colors: [hslHex(h + 120, s, l), hslHex(h + 240, s, l)] },
    { label: 'Square', colors: [hslHex(h + 90, s, l), hslHex(h + 180, s, l), hslHex(h + 270, s, l)] },
    { label: 'Tetrad', colors: [hslHex(h + 60, s, l), hslHex(h + 180, s, l), hslHex(h + 240, s, l)] }
  ];

  groups.forEach(group => {
    const row = document.createElement('div');
    row.className = 'd-flex align-items-center justify-content-between py-1 px-1 border-bottom border-secondary-subtle';

    const labelSpan = document.createElement('span');
    labelSpan.className = 'small text-light';
    labelSpan.style.fontSize = '0.78rem';
    labelSpan.innerText = group.label;

    const swatchesWrap = document.createElement('div');
    swatchesWrap.className = 'd-flex align-items-center gap-1';

    group.colors.forEach(hex => {
      const swatchBtn = document.createElement('button');
      swatchBtn.type = 'button';
      swatchBtn.className = 'p-0 border border-light rounded-1 flex-shrink-0';
      swatchBtn.style.width = '16px';
      swatchBtn.style.height = '16px';
      swatchBtn.style.backgroundColor = hex;
      swatchBtn.title = `${group.label}: ${hex} (Click to Add or Replace)`;
      swatchBtn.onclick = () => openRelatedSwatchAction(hex);

      swatchesWrap.appendChild(swatchBtn);
    });

    row.appendChild(labelSpan);
    row.appendChild(swatchesWrap);
    container.appendChild(row);
  });
}

/* Modal: Render Sprite Color Slots (Unified Combobox + Up/Down & Drag-and-Drop Reordering) */
function renderSpriteModalSlots() {
  const container = document.getElementById('spriteColorSlotsContainer');
  container.innerHTML = '';

  const sortedNamedColors = [
    ...colorState.paletteColors.map(c => ({ name: c.name, hex: c.hex })),
    ...colorState.customColors.map(c => ({ name: c.name, hex: c.hex }))
  ].sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));

  const allColorOptions = [
    ...sortedNamedColors,
    { name: 'transparent', hex: 'transparent' }
  ];

  const moveSlot = (fromIdx, toIdx) => {
    if (toIdx < 0 || toIdx >= tempSpriteColorTokens.length || fromIdx === toIdx) return;
    const [moved] = tempSpriteColorTokens.splice(fromIdx, 1);
    tempSpriteColorTokens.splice(toIdx, 0, moved);
    renderSpriteModalSlots();
    updateSpriteModalPreview();
  };

  tempSpriteColorTokens.forEach((token, idx) => {
    const resolvedHex = resolveColorTokenToHex(token);
    const symbolChar = SYMBOL_MAP[idx] || idx;

    const row = document.createElement('div');
    row.className = 'd-flex align-items-center gap-1 p-2 bg-dark rounded border border-secondary';
    row.dataset.slotIndex = idx;

    // 1. Drag Grip Handle
    const dragHandle = document.createElement('span');
    dragHandle.className = 'text-secondary px-1 d-flex align-items-center';
    dragHandle.style.cursor = 'grab';
    dragHandle.title = 'Drag to reorder';
    dragHandle.innerHTML = '<i class="fa-solid fa-grip-vertical"></i>';

    dragHandle.addEventListener('mousedown', () => {
      row.draggable = true;
    });
    dragHandle.addEventListener('mouseup', () => {
      row.draggable = false;
    });

    row.addEventListener('dragstart', (e) => {
      draggedSpriteSlotIdx = idx;
      row.classList.add('opacity-50', 'border-primary');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', String(idx));
    });

    row.addEventListener('dragend', () => {
      row.draggable = false;
      draggedSpriteSlotIdx = null;
      container.querySelectorAll('[data-slot-index]').forEach(el => {
        el.classList.remove('opacity-50', 'border-primary', 'border-info');
      });
    });

    row.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (draggedSpriteSlotIdx === null || draggedSpriteSlotIdx === idx) return;
      e.dataTransfer.dropEffect = 'move';
      row.classList.add('border-info');
    });

    row.addEventListener('dragleave', () => {
      row.classList.remove('border-info');
    });

    row.addEventListener('drop', (e) => {
      e.preventDefault();
      row.classList.remove('border-info');
      if (draggedSpriteSlotIdx !== null && draggedSpriteSlotIdx !== idx) {
        moveSlot(draggedSpriteSlotIdx, idx);
      }
    });

    // 2. Move Up / Move Down Compact Button Group
    const moveGroup = document.createElement('div');
    moveGroup.className = 'btn-group-vertical btn-group-sm flex-shrink-0';
    moveGroup.setAttribute('role', 'group');

    const upBtn = document.createElement('button');
    upBtn.type = 'button';
    upBtn.className = 'btn btn-outline-secondary py-0 px-1';
    upBtn.style.fontSize = '0.6rem';
    upBtn.style.lineHeight = '1.1';
    upBtn.innerHTML = '<i class="fa-solid fa-chevron-up"></i>';
    upBtn.title = 'Move Up';
    upBtn.disabled = idx === 0;
    upBtn.onclick = () => moveSlot(idx, idx - 1);

    const downBtn = document.createElement('button');
    downBtn.type = 'button';
    downBtn.className = 'btn btn-outline-secondary py-0 px-1';
    downBtn.style.fontSize = '0.6rem';
    downBtn.style.lineHeight = '1.1';
    downBtn.innerHTML = '<i class="fa-solid fa-chevron-down"></i>';
    downBtn.title = 'Move Down';
    downBtn.disabled = idx === tempSpriteColorTokens.length - 1;
    downBtn.onclick = () => moveSlot(idx, idx + 1);

    moveGroup.appendChild(upBtn);
    moveGroup.appendChild(downBtn);

    // 3. Slot Symbol Badge (0, 1, 2...)
    const badge = document.createElement('span');
    badge.className = 'badge bg-secondary font-monospace mx-1';
    badge.innerText = symbolChar;

    // 4. Unified Combobox (Swatch Addon + Single Text/Hex Input + Dropdown Trigger)
    const comboGroup = document.createElement('div');
    comboGroup.className = 'input-group input-group-sm flex-grow-1 position-relative';

    const swatchAddon = document.createElement('span');
    swatchAddon.className = 'input-group-text bg-dark border-secondary px-2';

    const swatchBox = document.createElement('span');
    swatchBox.className = 'rounded border border-light flex-shrink-0';
    swatchBox.style.width = '16px';
    swatchBox.style.height = '16px';
    swatchAddon.appendChild(swatchBox);

    const updateSwatchVisual = (hex) => {
      if (hex === 'transparent') {
        swatchBox.style.backgroundColor = 'transparent';
        swatchBox.style.backgroundImage = 'linear-gradient(45deg, #555 25%, transparent 25%), linear-gradient(-45deg, #555 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #555 75%), linear-gradient(-45deg, transparent 75%, #555 75%)';
        swatchBox.style.backgroundSize = '8px 8px';
      } else {
        swatchBox.style.backgroundImage = 'none';
        swatchBox.style.backgroundColor = hex;
      }
    };
    updateSwatchVisual(resolvedHex);

    const textInput = document.createElement('input');
    textInput.type = 'text';
    textInput.className = 'form-control font-monospace text-light bg-dark border-secondary';
    textInput.placeholder = 'color name or #hex';
    textInput.value = token;

    const dropdownBtn = document.createElement('button');
    dropdownBtn.type = 'button';
    dropdownBtn.className = 'btn btn-outline-secondary dropdown-toggle dropdown-toggle-split px-2';
    dropdownBtn.setAttribute('data-bs-toggle', 'dropdown');
    dropdownBtn.setAttribute('aria-expanded', 'false');
    dropdownBtn.title = 'Choose from Palette / Custom Colors';

    const menu = document.createElement('ul');
    menu.className = 'dropdown-menu dropdown-menu-dark dropdown-menu-end shadow p-1 w-100';
    menu.style.maxHeight = '220px';
    menu.style.overflowY = 'auto';

    allColorOptions.forEach(opt => {
      const li = document.createElement('li');
      const itemBtn = document.createElement('button');
      itemBtn.type = 'button';
      itemBtn.className = `dropdown-item d-flex align-items-center justify-content-between py-1 px-2 rounded small font-monospace ${opt.name.toLowerCase() === token.toLowerCase() ? 'active' : ''}`;

      const itemSwatchStyle = opt.hex === 'transparent'
        ? 'background-image: linear-gradient(45deg, #666 25%, transparent 25%), linear-gradient(-45deg, #666 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #666 75%), linear-gradient(-45deg, transparent 75%, #666 75%); background-size: 8px 8px;'
        : `background-color: ${opt.hex};`;

      itemBtn.innerHTML = `
        <span class="d-flex align-items-center gap-2 text-truncate">
          <span class="rounded border border-light flex-shrink-0" style="width: 16px; height: 16px; ${itemSwatchStyle}"></span>
          <span class="text-truncate">${opt.name}</span>
        </span>
        <span class="text-secondary ms-2" style="font-size: 0.7rem;">${opt.hex === 'transparent' ? '' : opt.hex}</span>
      `;

      itemBtn.onclick = () => {
        tempSpriteColorTokens[idx] = opt.name;
        textInput.value = opt.name;
        updateSwatchVisual(opt.hex);
        menu.querySelectorAll('.dropdown-item').forEach(el => el.classList.remove('active'));
        itemBtn.classList.add('active');
        updateSpriteModalPreview();
      };

      li.appendChild(itemBtn);
      menu.appendChild(li);
    });

    textInput.oninput = () => {
      const val = textInput.value.trim();
      tempSpriteColorTokens[idx] = val;
      const hex = resolveColorTokenToHex(val);
      updateSwatchVisual(hex);

      // Sync active highlight in dropdown menu
      const valLower = val.toLowerCase();
      menu.querySelectorAll('.dropdown-item').forEach(el => {
        const nameSpan = el.querySelector('span span:last-child');
        el.classList.toggle('active', nameSpan && nameSpan.innerText.toLowerCase() === valLower);
      });

      updateSpriteModalPreview();
    };

    comboGroup.appendChild(swatchAddon);
    comboGroup.appendChild(textInput);
    comboGroup.appendChild(dropdownBtn);
    comboGroup.appendChild(menu);

    // 5. Delete Slot Button
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn btn-outline-danger btn-sm px-2 ms-1';
    delBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    delBtn.title = 'Remove Color Slot';
    delBtn.onclick = () => {
      if (tempSpriteColorTokens.length <= 1) return;
      tempSpriteColorTokens.splice(idx, 1);
      renderSpriteModalSlots();
      updateSpriteModalPreview();
    };

    row.appendChild(dragHandle);
    row.appendChild(moveGroup);
    row.appendChild(badge);
    row.appendChild(comboGroup);
    row.appendChild(delBtn);
    container.appendChild(row);
  });
}

function addSpriteColorSlot() {
  const defaultColor = colorState.paletteColors[0]?.name || '#ffffff';
  tempSpriteColorTokens.push(defaultColor);
  renderSpriteModalSlots();
  updateSpriteModalPreview();
}

function updateSpriteModalPreview() {
  const canvas = document.getElementById('spriteModalPreviewCanvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const obj = colorState.objects[editingSpriteName];
  if (obj) {
    drawSpriteObjectOnCanvas(ctx, obj, 0, 0, canvas.width, tempSpriteColorTokens);
  }
}

/* Apply Assigned Names to Custom Colors & Replace Hexes in Sprites */
function applyHexColorNaming() {
  const rows = document.querySelectorAll('#hexNamingListContainer .hex-naming-row');
  const hexToNameMap = {};

  rows.forEach(row => {
    const isChecked = row.querySelector('.hex-apply-check')?.checked;
    const hex = row.dataset.hex;
    const rawName = row.querySelector('.hex-name-input')?.value.trim().replace(/\s+/g, '-');

    if (isChecked && hex && rawName) {
      hexToNameMap[hex] = rawName;

      // Add to customColors if not already in paletteColors or customColors
      const existsInPalette = colorState.paletteColors.some(c => c.name.toLowerCase() === rawName.toLowerCase());
      const existingCustom = colorState.customColors.find(c => c.name.toLowerCase() === rawName.toLowerCase());

      if (!existsInPalette) {
        if (existingCustom) {
          existingCustom.hex = hex;
        } else {
          colorState.customColors.push({ name: rawName, hex: hex });
        }
      }
    }
  });

  // Replace matching hex tokens in all sprites with their new names
  colorState.objectOrder.forEach(objName => {
    const obj = colorState.objects[objName];
    if (!obj || !obj.colorTokens) return;

    obj.colorTokens = obj.colorTokens.map(tok => {
      if (tok.startsWith('#')) {
        const norm = normalizeHex(tok);
        if (hexToNameMap[norm]) {
          return hexToNameMap[norm];
        }
      }
      return tok;
    });
  });

  const modalEl = document.getElementById('nameHexColorsModal');
  const modal = bootstrap.Modal.getInstance(modalEl);
  if (modal) modal.hide();

  refreshAllColorEditorUI();
  autoSaveColor();
  showColorToast(`Named ${Object.keys(hexToNameMap).length} hex color(s) and updated sprites!`);
}

function applySpriteColorsEdit() {
  if (!editingSpriteName || !colorState.objects[editingSpriteName]) return;

  pushColorUndoState();
  colorState.objects[editingSpriteName].colorTokens = tempSpriteColorTokens.filter(t => t.length > 0);

  const modalEl = document.getElementById('editSpriteColorsModal');
  const modal = bootstrap.Modal.getInstance(modalEl);
  if (modal) modal.hide();

  refreshAllColorEditorUI();
  autoSaveColor();
  showColorToast(`Updated colors for ${editingSpriteName}!`);
}

/* 3. Render Middle-Bottom Maps Preview Section */
function renderLevelSelectDropdown() {
  const select = document.getElementById('levelSelectMenu');
  if (!select) return;
  select.innerHTML = '';

  colorState.levels.forEach((lvl, idx) => {
    const opt = document.createElement('option');
    opt.value = idx;
    opt.innerText = lvl.title || `Level ${idx + 1}`;
    if (idx === colorState.selectedLevelIndex) opt.selected = true;
    select.appendChild(opt);
  });
}

function selectPreviewLevel(idxStr) {
  const idx = parseInt(idxStr, 10);
  if (!isNaN(idx) && idx >= 0 && idx < colorState.levels.length) {
    colorState.selectedLevelIndex = idx;
    autoFitColorMapZoom();
  }
}

function setColorSortMode(mode) {
  colorState.sortMode = mode || 'name';
  renderColorSwatchesList();
}

function renderColorMapCanvas() {
  const level = colorState.levels[colorState.selectedLevelIndex];
  if (!level || !level.grid || level.grid.length === 0) return;

  const h = level.grid.length;
  const w = level.grid[0].length;
  const tileSize = Math.max(4, Math.round((colorState.baseTileSize || 32) * (colorState.zoom || 1.0)));

  colorMapCanvas.width = w * tileSize;
  colorMapCanvas.height = h * tileSize;
  colorMapCtx.clearRect(0, 0, colorMapCanvas.width, colorMapCanvas.height);

  const defaultBGObj = colorState.objects['Background'] || Object.values(colorState.objects)[0];

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const sym = level.grid[y][x];
      const objNames = colorState.legend[sym];

      if (defaultBGObj && (!objNames || !objNames.includes('Background'))) {
        drawSpriteObjectOnCanvas(colorMapCtx, defaultBGObj, x * tileSize, y * tileSize, tileSize);
      }

      if (objNames && objNames.length > 0) {
        objNames.forEach(objName => {
          const obj = colorState.objects[objName];
          if (obj) {
            drawSpriteObjectOnCanvas(colorMapCtx, obj, x * tileSize , y * tileSize, tileSize);
          }
        });
      }
    }
  }

  // Optional Grid Lines
  const showGrid = document.getElementById('toggleColorMapGrid')?.checked;
  if (showGrid && tileSize >= 4) {
    colorMapCtx.strokeStyle = 'rgba(128, 128, 128, 0.35)';
    colorMapCtx.lineWidth = 1;
    for (let x = 0; x <= w; x++) {
      colorMapCtx.beginPath();
      colorMapCtx.moveTo(x * tileSize + 0.5, 0);
      colorMapCtx.lineTo(x * tileSize + 0.5, colorMapCanvas.height);
      colorMapCtx.stroke();
    }
    for (let y = 0; y <= h; y++) {
      colorMapCtx.beginPath();
      colorMapCtx.moveTo(0, y * tileSize + 0.5);
      colorMapCtx.lineTo(colorMapCanvas.width, y * tileSize + 0.5);
      colorMapCtx.stroke();
    }
  }

  document.getElementById('colorZoomBadge').innerText = `${Math.round((colorState.zoom || 1.0) * 100)}%`;
  document.getElementById('colorMapDimInfo').innerHTML = `<i class="fa-solid fa-border-none me-1"></i> ${w} x ${h}`;
}

function zoomColorMap(delta) {
  const current = colorState.zoom || 1.0;
  colorState.zoom = Math.max(0.15, Math.min(3.0, Math.round((current + delta) * 100) / 100));
  renderColorMapCanvas();
}

function autoFitColorMapZoom() {
  const wrapper = document.getElementById('colorMapCanvasWrapper');
  const level = colorState.levels[colorState.selectedLevelIndex];
  if (!wrapper || !level || !level.grid || level.grid.length === 0) return;

  const h = level.grid.length;
  const w = level.grid[0].length;
  const availW = Math.max(100, wrapper.clientWidth - 32);
  const availH = Math.max(100, (wrapper.clientHeight || 480) - 32);

  const baseSize = colorState.baseTileSize || 32;
  const targetTileSize = Math.min(availW / w, availH / h);
  colorState.zoom = Math.max(0.15, Math.min(2.5, targetTileSize / baseSize));

  renderColorMapCanvas();
}

function panColorMap(direction) {
  const wrapper = document.getElementById('colorMapCanvasWrapper');
  if (!wrapper) return;
  const step = 96;
  if (direction === 'left') wrapper.scrollBy({ left: -step, behavior: 'smooth' });
  if (direction === 'right') wrapper.scrollBy({ left: step, behavior: 'smooth' });
  if (direction === 'up') wrapper.scrollBy({ top: -step, behavior: 'smooth' });
  if (direction === 'down') wrapper.scrollBy({ top: step, behavior: 'smooth' });
}


/* Export Outputs (Prelude & Objects with (name)#hex for Custom Colors) */
function updateColorExportOutputs() {
  // --- PRELUDE ---
  const palettePairs = colorState.paletteColors.map(c => `${c.name} ${c.hex}`).join(' ');
  const paletteLine = `color_palette ${colorState.paletteBaseName} ${palettePairs}`.trim();

  const customPairs = colorState.customColors.map(c => `${c.name} ${c.hex}`).join(' ');
  const customLine = customPairs ? `(custom_colors ${customPairs})` : '';

  const preludeOut = [
    ...colorState.preludeLines,
    paletteLine,
    customLine
  ].filter(Boolean).join('\n');

  document.getElementById('exportPreludeOutput').value = preludeOut;

  // --- OBJECTS ---
  // Map custom color names (lowercase) -> "(name)#hex"
  const customColorLookup = {};
  colorState.customColors.forEach(c => {
    customColorLookup[c.name.toLowerCase()] = `(${c.name})${c.hex}`;
  });

  let objectBlocks = [];
  colorState.objectOrder.forEach(objName => {
    const obj = colorState.objects[objName];
    if (!obj) return;

    const header = obj.symbol ? `${obj.name} ${obj.symbol}` : obj.name;
    const formattedTokens = (obj.colorTokens || []).map(tok => {
      const customFormatted = customColorLookup[tok.toLowerCase()];
      return customFormatted ? customFormatted : tok;
    });
    const colorsLine = formattedTokens.join(' ');

    if (obj.copyDirective) {
      objectBlocks.push(`${header}\n${colorsLine}\n${obj.copyDirective}`);
    } else if (obj.matrix && obj.matrix.length > 0) {
      objectBlocks.push(`${header}\n${colorsLine}\n${obj.matrix.join('\n')}`);
    } else {
      objectBlocks.push(`${header}\n${colorsLine}`);
    }
  });

  const objectsHeader = '=======\nOBJECTS\n=======';
  document.getElementById('exportObjectsOutput').value = objectBlocks.length > 0
    ? `${objectsHeader}\n\n${objectBlocks.join('\n\n')}`
    : objectsHeader;
}

/* Scan all sprites for unique raw hex tokens (normalized to #rrggbb) */
function collectSpriteRawHexes() {
  const seen = new Set();
  const hexList = [];

  colorState.objectOrder.forEach(objName => {
    const obj = colorState.objects[objName];
    if (!obj || !obj.colorTokens) return;

    obj.colorTokens.forEach(tok => {
      if (tok.startsWith('#')) {
        const norm = normalizeHex(tok);
        if (/^#[0-9a-f]{6}$/.test(norm) && !seen.has(norm)) {
          seen.add(norm);
          hexList.push(norm);
        }
      }
    });
  });

  return hexList;
}

function confirmAddRelatedAsCustom() {
  if (!selectedRelatedHex) return;
  const rawName = document.getElementById('relatedNewCustomName').value.trim().replace(/\s+/g, '-');
  if (!rawName) {
    showColorToast('Please enter a custom color name.');
    return;
  }

  const existsInPalette = colorState.paletteColors.some(c => c.name.toLowerCase() === rawName.toLowerCase());
  const existsInCustom = colorState.customColors.some(c => c.name.toLowerCase() === rawName.toLowerCase());
  if (existsInPalette || existsInCustom) {
    showColorToast(`Color name "${rawName}" already exists.`);
    return;
  }

  pushColorUndoState();
  colorState.customColors.push({ name: rawName, hex: selectedRelatedHex });

  closeRelatedSwatchAction();
  refreshAllColorEditorUI();
  autoSaveColor();
  showColorToast(`Added custom color "${rawName}" (${selectedRelatedHex})!`);
}

function confirmReplaceWithRelated() {
  if (!selectedRelatedHex) return;
  const targetVal = document.getElementById('relatedReplaceTargetSelect').value;
  if (!targetVal) return;

  const [listType, idxStr] = targetVal.split(':');
  const idx = parseInt(idxStr, 10);

  pushColorUndoState();
  let replacedName = '';

  if (listType === 'palette' && colorState.paletteColors[idx]) {
    colorState.paletteColors[idx].hex = selectedRelatedHex;
    replacedName = colorState.paletteColors[idx].name;
  } else if (listType === 'custom' && colorState.customColors[idx]) {
    colorState.customColors[idx].hex = selectedRelatedHex;
    replacedName = colorState.customColors[idx].name;
  }

  // If the replaced color is the one currently open in the modal, sync the inputs too
  if (editingSwatch.listType === listType && editingSwatch.index === idx) {
    syncSwatchFromHex(selectedRelatedHex);
  }

  closeRelatedSwatchAction();
  refreshAllColorEditorUI();
  autoSaveColor();
  showColorToast(`Replaced "${replacedName}" with ${selectedRelatedHex}!`);
}

function copyTextField(id) {
  const el = document.getElementById(id);
  if (!el || !el.value) return;

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(el.value).then(() => showColorToast('Copied to clipboard!'));
  } else {
    el.select();
    try {
      document.execCommand('copy');
      showColorToast('Copied to clipboard!');
    } catch (e) {
      showColorToast('Copy failed.');
    }
  }
}

/* Undo / Redo & LocalStorage Persistence */
function cloneColorStateSnapshot() {
  return JSON.stringify({
    preludeLines: colorState.preludeLines,
    paletteBaseName: colorState.paletteBaseName,
    paletteColors: colorState.paletteColors,
    customColors: colorState.customColors,
    objects: colorState.objects,
    objectOrder: colorState.objectOrder,
    legend: colorState.legend,
    levels: colorState.levels,
    selectedLevelIndex: colorState.selectedLevelIndex
  });
}

function closeRelatedSwatchAction() {
  selectedRelatedHex = null;
  const actionBox = document.getElementById('relatedSwatchActionBox');
  if (actionBox) actionBox.classList.add('d-none');
}

function restoreColorStateSnapshot(jsonStr) {
  const data = JSON.parse(jsonStr);
  Object.assign(colorState, data);
  refreshAllColorEditorUI();
}

function pushColorUndoState() {
  colorState.redoStack = [];
  colorState.undoStack.push(cloneColorStateSnapshot());
  if (colorState.undoStack.length > 40) colorState.undoStack.shift();
  updateColorUndoRedoButtons();
}

function undoColor() {
  if (colorState.undoStack.length === 0) return;
  colorState.redoStack.push(cloneColorStateSnapshot());
  const prev = colorState.undoStack.pop();
  restoreColorStateSnapshot(prev);
  updateColorUndoRedoButtons();
  autoSaveColor();
}

function redoColor() {
  if (colorState.redoStack.length === 0) return;
  colorState.undoStack.push(cloneColorStateSnapshot());
  const next = colorState.redoStack.pop();
  restoreColorStateSnapshot(next);
  updateColorUndoRedoButtons();
  autoSaveColor();
}

function updateColorUndoRedoButtons() {
  document.getElementById('btnColorUndo').disabled = colorState.undoStack.length === 0;
  document.getElementById('btnColorRedo').disabled = colorState.redoStack.length === 0;
}

function resetColorEditor() {
  pushColorUndoState();
  parseFullGameScript(SAMPLE_GAME_SCRIPT);
  autoSaveColor();
  showColorToast('Reset to default color palette!');
}

function autoSaveColor() {
  try {
    localStorage.setItem('psce_autosave', cloneColorStateSnapshot());
  } catch (e) {
    console.warn('Color AutoSave failed:', e);
  }
}

function loadAutoSaveColor() {
  try {
    const raw = localStorage.getItem('psce_autosave');
    if (raw) {
      restoreColorStateSnapshot(raw);
    }
  } catch (e) {
    console.warn('Failed to load color autosave:', e);
  }
}

function saveColorStateManual() {
  const titleLine = colorState.preludeLines.find(l => l.toLowerCase().startsWith('title '));
  const gameTitle = titleLine ? titleLine.slice(6).trim() : 'Color Palette';
  const dateStr = new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString();
  const keyName = `${gameTitle} - ${dateStr}`;

  try {
    localStorage.setItem(keyName, cloneColorStateSnapshot());
    let keys = getColorKeys();
    if (!keys.includes(keyName)) {
      keys.unshift(keyName);
      localStorage.setItem('psce_saved_keys', JSON.stringify(keys));
    }
    refreshSavedColorStatesDropdown();
    const select = document.getElementById('savedColorStatesSelect');
    if (select) select.value = keyName;
    showColorToast(`Saved session as "${keyName}"!`);
  } catch (e) {
    showColorToast('Failed to save session.');
  }
}

function getColorKeys() {
  try {
    const raw = localStorage.getItem('psce_saved_keys');
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function refreshSavedColorStatesDropdown() {
  const select = document.getElementById('savedColorStatesSelect');
  if (!select) return;

  select.innerHTML = '<option value="" disabled selected>-- load session --</option>';

  if (localStorage.getItem('psce_autosave')) {
    const opt = document.createElement('option');
    opt.value = 'psce_autosave';
    opt.innerText = 'Auto Save';
    select.appendChild(opt);
  }

  getColorKeys().forEach(key => {
    if (localStorage.getItem(key)) {
      const opt = document.createElement('option');
      opt.value = key;
      opt.innerText = key;
      select.appendChild(opt);
    }
  });
}

function loadSelectedColorState(key) {
  if (!key) return;
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      pushColorUndoState();
      restoreColorStateSnapshot(raw);
      autoFitColorMapZoom();
      showColorToast('Loaded color session!');
    }
  } catch (e) {
    showColorToast('Error loading session.');
  }
}

function deleteSelectedColorState() {
  const select = document.getElementById('savedColorStatesSelect');
  const key = select ? select.value : '';
  if (!key) {
    showColorToast('Select a saved session to delete.');
    return;
  }

  if (key === 'psce_autosave') {
    localStorage.removeItem('psce_autosave');
    showColorToast('Cleared Auto Save session.');
  } else {
    localStorage.removeItem(key);
    const keys = getColorKeys().filter(k => k !== key);
    localStorage.setItem('psce_saved_keys', JSON.stringify(keys));
    showColorToast('Deleted session.');
  }
  refreshSavedColorStatesDropdown();
}

/* Delete Color if Unused by Any Sprite */
function deleteSwatchColor() {
  const alertBox = document.getElementById('swatchModalAlert');
  if (alertBox) alertBox.classList.add('d-none');

  const currentItem = editingSwatch.listType === 'palette'
    ? colorState.paletteColors[editingSwatch.index]
    : colorState.customColors[editingSwatch.index];
  if (!currentItem) return;

  const usingSprites = getSpritesUsingColor(currentItem.name);
  if (usingSprites.length > 0) {
    showSwatchModalAlert(
      `Cannot delete "${currentItem.name}" because it is still used by: ${usingSprites.join(', ')}`
    );
    return;
  }

  pushColorUndoState();

  if (editingSwatch.listType === 'palette') {
    colorState.paletteColors.splice(editingSwatch.index, 1);
  } else if (editingSwatch.listType === 'custom') {
    colorState.customColors.splice(editingSwatch.index, 1);
  }

  const modalEl = document.getElementById('editSwatchModal');
  const modal = bootstrap.Modal.getInstance(modalEl);
  if (modal) modal.hide();

  refreshAllColorEditorUI();
  autoSaveColor();
  showColorToast(`Deleted unused color "${currentItem.name}".`);
}

/* Keyboard Shortcuts */
function handleColorKeyDown(e) {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;

  if (e.ctrlKey || e.metaKey) {
    if (e.key === 'z' || e.key === 'Z') {
      e.preventDefault();
      if (e.shiftKey) redoColor(); else undoColor();
      return;
    } else if (e.key === 'y' || e.key === 'Y') {
      e.preventDefault();
      redoColor();
      return;
    }
  }

  if (e.key === 'ArrowUp') { e.preventDefault(); panColorMap('up'); }
  else if (e.key === 'ArrowDown') { e.preventDefault(); panColorMap('down'); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); panColorMap('left'); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); panColorMap('right'); }
  else if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomColorMap(0.1); }
  else if (e.key === '-' || e.key === '_') { e.preventDefault(); zoomColorMap(-0.1); }
  else if (e.key === '0') { e.preventDefault(); autoFitColorMapZoom(); }
}

/* Color Space Conversion Helpers */
function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  return {
    r: parseInt(clean.substring(0, 2), 16),
    g: parseInt(clean.substring(2, 4), 16),
    b: parseInt(clean.substring(4, 6), 16)
  };
}

function rgbToHex(r, g, b) {
  const toHex = n => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

function hslToRgb(h, s, l) {
  h /= 360; s /= 100; l /= 100;
  let r, g, b;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255)
  };
}

function showColorToast(msg) {
  document.getElementById('colorToastMessage').innerText = msg;
  const toastEl = document.getElementById('colorToast');
  const toast = new bootstrap.Toast(toastEl, { delay: 2500 });
  toast.show();
}

function showSwatchModalAlert(msg) {
  const alertBox = document.getElementById('swatchModalAlert');
  if (alertBox) {
    alertBox.innerText = msg;
    alertBox.classList.remove('d-none');
  } else {
    showColorToast(msg);
  }
}

/* Skip Naming & Keep Raw Hexes */
function skipHexColorNaming() {
  const modalEl = document.getElementById('nameHexColorsModal');
  const modal = bootstrap.Modal.getInstance(modalEl);
  if (modal) modal.hide();

  autoSaveColor();
  showColorToast('Game imported (kept raw hex codes).');
}

function suggestMaterializeName(hexVal) {
  const nameInput = document.getElementById('newCustomColorName');
  const noteEl = document.getElementById('newCustomColorSuggestionNote');
  if (!nameInput) return;

  const suggestion = getNearestMaterializeName(hexVal);
  if (!suggestion) return;

  if (!customColorNameUserSupplied && !nameInput.value.trim()) {
    nameInput.value = suggestion;
    if (noteEl) {
      noteEl.innerText = '';
      noteEl.classList.add('d-none');
    }
  } else if (customColorNameUserSupplied) {
    if (noteEl) {
      noteEl.innerText = `Suggested name ${suggestion}`;
      noteEl.classList.remove('d-none');
    }
  } else {
    // Field was auto-filled previously and not manually edited; keep updating the auto-fill
    nameInput.value = suggestion;
    if (noteEl) {
      noteEl.innerText = '';
      noteEl.classList.add('d-none');
    }
  }
}

function getNearestMaterializeName(hexVal) {
  const normalized = normalizeHex(hexVal);
  if (!/^#[0-9a-f]{6}$/.test(normalized)) return '';

  if (MATERIALIZE_COLORS[normalized]) {
    return MATERIALIZE_COLORS[normalized];
  }

  const target = hexToRgb(normalized);
  let nearestName = '';
  let minDistance = Infinity;

  for (const [hexKey, colorName] of Object.entries(MATERIALIZE_COLORS)) {
    const candidate = hexToRgb(hexKey);
    const dist =
      (target.r - candidate.r) ** 2 +
      (target.g - candidate.g) ** 2 +
      (target.b - candidate.b) ** 2;

    if (dist < minDistance) {
      minDistance = dist;
      nearestName = colorName;
    }
  }

  return nearestName;
}

/* Helper: Find all sprites currently referencing a given color name */
function getSpritesUsingColor(colorName) {
  const targetLower = colorName.toLowerCase();
  const usingSprites = [];

  colorState.objectOrder.forEach(objName => {
    const obj = colorState.objects[objName];
    if (obj && obj.colorTokens && obj.colorTokens.some(t => t.toLowerCase() === targetLower)) {
      usingSprites.push(obj.name);
    }
  });

  return usingSprites;
}