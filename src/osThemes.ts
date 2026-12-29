export type OSThemeId =
  | 'sequoia-dark'
  | 'sonoma-horizon'
  | 'ventura-amber'
  | 'monterey-purple'
  | 'midnight-pro';

export interface OSTheme {
  id: OSThemeId;
  name: string;
  osLabel: string;
  desktopBg: string;
  gridColor: string;
  activeTitleBar: string;
  inactiveTitleBar: string;
  previewSwatches: [string, string, string];
}

export const OS_THEMES: Record<OSThemeId, OSTheme> = {
  'sequoia-dark': {
    id: 'sequoia-dark',
    name: 'macOS Sequoia',
    osLabel: 'macOS 15',
    desktopBg: 'bg-gradient-to-br from-[#090d16] via-[#131936] to-[#23123a]',
    gridColor: 'rgba(139,92,246,0.08)',
    activeTitleBar: 'bg-gray-800/85 backdrop-blur-xl text-white border-b border-white/10',
    inactiveTitleBar: 'bg-gray-900/80 text-gray-400 border-b border-white/5',
    previewSwatches: ['#131936', '#06b6d4', '#a855f7'],
  },
  'sonoma-horizon': {
    id: 'sonoma-horizon',
    name: 'macOS Sonoma',
    osLabel: 'macOS 14',
    desktopBg: 'bg-gradient-to-br from-[#062c30] via-[#0d3b46] to-[#091826]',
    gridColor: 'rgba(34,211,238,0.09)',
    activeTitleBar: 'bg-slate-800/85 backdrop-blur-xl text-white border-b border-white/10',
    inactiveTitleBar: 'bg-slate-900/80 text-gray-400 border-b border-white/5',
    previewSwatches: ['#062c30', '#0d3b46', '#22d3ee'],
  },
  'ventura-amber': {
    id: 'ventura-amber',
    name: 'macOS Ventura',
    osLabel: 'macOS 13',
    desktopBg: 'bg-gradient-to-br from-[#1f1024] via-[#31183b] to-[#120b1f]',
    gridColor: 'rgba(244,114,182,0.08)',
    activeTitleBar: 'bg-zinc-900/85 backdrop-blur-xl text-white border-b border-white/10',
    inactiveTitleBar: 'bg-zinc-950/80 text-gray-400 border-b border-white/5',
    previewSwatches: ['#31183b', '#f472b6', '#f59e0b'],
  },
  'monterey-purple': {
    id: 'monterey-purple',
    name: 'macOS Monterey',
    osLabel: 'macOS 12',
    desktopBg: 'bg-gradient-to-br from-[#1a0b2e] via-[#2b0f4a] to-[#0f071c]',
    gridColor: 'rgba(192,132,252,0.09)',
    activeTitleBar: 'bg-gray-900/85 backdrop-blur-xl text-white border-b border-white/10',
    inactiveTitleBar: 'bg-gray-950/80 text-gray-400 border-b border-white/5',
    previewSwatches: ['#1a0b2e', '#9333ea', '#ec4899'],
  },
  'midnight-pro': {
    id: 'midnight-pro',
    name: 'Space Black Pro',
    osLabel: 'macOS Pro',
    desktopBg: 'bg-gradient-to-br from-[#05070a] via-[#111827] to-[#090d14]',
    gridColor: 'rgba(148,163,184,0.07)',
    activeTitleBar: 'bg-neutral-900/90 backdrop-blur-xl text-white border-b border-white/10',
    inactiveTitleBar: 'bg-neutral-950/85 text-gray-500 border-b border-white/5',
    previewSwatches: ['#05070a', '#111827', '#38bdf8'],
  },
};
