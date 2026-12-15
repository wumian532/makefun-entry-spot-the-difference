// Viewport coordinates (1280x800, exact 16:10 aspect matching 768x480 cover preview),
// side-by-side plate geometry, HUD regions, clickable buttons, and editorial palette.

export const VIEWPORT = {
  width: 1280,
  height: 800,
};

export const PLATE_SIZE = {
  width: 596,
  height: 580,
};

export const LEFT_PLATE = {
  index: 0,
  x: 24,
  y: 98,
  width: PLATE_SIZE.width,
  height: PLATE_SIZE.height,
  title: 'PLATE A · ARCHIVE ORIGINAL',
};

export const RIGHT_PLATE = {
  index: 1,
  x: 660,
  y: 98,
  width: PLATE_SIZE.width,
  height: PLATE_SIZE.height,
  title: 'PLATE B · ALTERED PROOF',
};

export const HEADER_BAR = {
  x: 18,
  y: 12,
  width: 1244,
  height: 74,
};

export const FOOTER_BAR = {
  x: 18,
  y: 694,
  width: 1244,
  height: 94,
};

export const TOP_BUTTONS = [
  { id: 'mode', label: 'TIMED', hotkey: 'T', x: 1030, y: 24, width: 76, height: 32 },
  { id: 'sound', label: 'SOUND', hotkey: 'M', x: 1112, y: 24, width: 70, height: 32 },
  { id: 'cases', label: 'CASES', hotkey: 'C', x: 1188, y: 24, width: 64, height: 32 },
];

export const ACTION_BUTTONS = [
  { id: 'hint', label: 'HINT RADAR', hotkey: 'H', x: 852, y: 708, width: 148, height: 64 },
  { id: 'loupe', label: '2.2x LOUPE', hotkey: 'Z', x: 1008, y: 708, width: 124, height: 64 },
  { id: 'next', label: 'NEXT CASE', hotkey: 'N', x: 1140, y: 708, width: 110, height: 64 },
];

export const FOLIO_THEME = {
  deskDark: '#12151f',
  deskMid: '#1a2030',
  panelBg: '#202638',
  panelBorder: '#3d4766',
  matCream: '#f4ebd7',
  matShadow: '#cbbba0',
  inkDark: '#231e1c',
  brass: '#e3b556',
  brassBright: '#ffd87d',
  brassDeep: '#9e7222',
  emerald: '#2fc48b',
  emeraldSoft: 'rgba(47, 196, 139, 0.22)',
  vermilion: '#e95348',
  vermilionSoft: 'rgba(233, 83, 72, 0.24)',
  amber: '#f79f38',
  ivory: '#faf4e6',
  mutedText: '#a9b3ce',
  fontDisplay: '"Georgia", "Palatino Linotype", serif',
  fontUi: '"Trebuchet MS", "Segoe UI", system-ui, sans-serif',
  fontMono: '"Consolas", "Courier New", monospace',
};
