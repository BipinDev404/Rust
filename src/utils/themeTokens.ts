import type { AppearanceMode } from '../types/rust';

export interface ThemeTokens {
  pageBg: string;
  surface: string;
  surfaceMuted: string;
  spotlightSurface: string;
  spotlightText: string;
  spotlightMuted: string;
  spotlightBorder: string;
  border: string;
  divide: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  primaryBtn: string;
  secondaryBtn: string;
  accentText: string;
  accentBg: string;
  segmentTrack: string;
  segmentActive: string;
  segmentInactive: string;
}

export function getThemeTokens(mode: AppearanceMode): ThemeTokens {
  if (mode === 'porcelain') {
    return {
      pageBg: 'bg-[#FBFBFD] text-zinc-950',
      surface: 'bg-white text-zinc-950',
      surfaceMuted: 'bg-zinc-50 text-zinc-900',
      spotlightSurface: 'bg-zinc-950 text-white',
      spotlightText: 'text-white',
      spotlightMuted: 'text-zinc-300',
      spotlightBorder: 'border-zinc-800',
      border: 'border-zinc-200/90',
      divide: 'divide-zinc-200/90',
      textPrimary: 'text-zinc-950',
      textSecondary: 'text-zinc-700',
      textMuted: 'text-zinc-500',
      primaryBtn:
        'bg-zinc-950 text-white hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950',
      secondaryBtn:
        'bg-white text-zinc-900 border border-zinc-300 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900',
      accentText: 'text-[#C85320]',
      accentBg: 'bg-[#D15722]',
      segmentTrack: 'bg-zinc-100 border border-zinc-200',
      segmentActive: 'bg-white text-zinc-950 shadow-xs',
      segmentInactive: 'text-zinc-600 hover:text-zinc-950',
    };
  }

  if (mode === 'contrast') {
    // High-contrast Apple Keynote dark-and-white split studio:
    // Obsidian dark backdrop paired with crisp pure white editorial panels
    return {
      pageBg: 'bg-[#09090B] text-zinc-100',
      surface: 'bg-white text-zinc-950',
      surfaceMuted: 'bg-zinc-100 text-zinc-900',
      spotlightSurface: 'bg-[#121216] text-white',
      spotlightText: 'text-white',
      spotlightMuted: 'text-zinc-300',
      spotlightBorder: 'border-white/12',
      border: 'border-zinc-200',
      divide: 'divide-zinc-200',
      textPrimary: 'text-zinc-950',
      textSecondary: 'text-zinc-700',
      textMuted: 'text-zinc-500',
      primaryBtn:
        'bg-zinc-950 text-white hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86F38]',
      secondaryBtn:
        'bg-white text-zinc-900 border border-zinc-300 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900',
      accentText: 'text-[#C85320]',
      accentBg: 'bg-[#E86F38]',
      segmentTrack: 'bg-[#16161B] border border-white/10',
      segmentActive: 'bg-white text-zinc-950',
      segmentInactive: 'text-zinc-300 hover:text-white',
    };
  }

  // Default: Obsidian Dark + Crisp White accents
  return {
    pageBg: 'bg-[#09090B] text-zinc-100',
    surface: 'bg-[#121215] text-zinc-100',
    surfaceMuted: 'bg-[#18181C] text-zinc-200',
    spotlightSurface: 'bg-[#121215] text-white',
    spotlightText: 'text-white',
    spotlightMuted: 'text-zinc-300',
    spotlightBorder: 'border-white/10',
    border: 'border-white/10',
    divide: 'divide-white/10',
    textPrimary: 'text-white',
    textSecondary: 'text-zinc-300',
    textMuted: 'text-zinc-400',
    primaryBtn:
      'bg-white text-zinc-950 hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
    secondaryBtn:
      'bg-[#18181C] text-zinc-100 border border-white/15 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
    accentText: 'text-[#F08250]',
    accentBg: 'bg-[#E86F38]',
    segmentTrack: 'bg-[#16161A] border border-white/10',
    segmentActive: 'bg-white text-zinc-950',
    segmentInactive: 'text-zinc-400 hover:text-white',
  };
}
