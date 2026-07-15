import { ColorToken, TypographyToken, SpacingToken } from '../types/design-system';

// Relative Luminance Calculator for WCAG Accessibility Contrast
export function getRelativeLuminance(hex: string): number {
  const cleanHex = hex.replace('#', '');
  if (cleanHex.length !== 6) return 0;
  
  const r = parseInt(cleanHex.substring(0, 2), 16) / 255;
  const g = parseInt(cleanHex.substring(2, 4), 16) / 255;
  const b = parseInt(cleanHex.substring(4, 6), 16) / 255;

  const a = [r, g, b].map((v) => {
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });

  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

export function getContrastRatio(hex1: string, hex2: string): number {
  const lum1 = getRelativeLuminance(hex1);
  const lum2 = getRelativeLuminance(hex2);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return Number(((brightest + 0.05) / (darkest + 0.05)).toFixed(2));
}

export const colorTokens: ColorToken[] = [
  // Backgrounds
  {
    name: 'Obsidian Black (Canvas)',
    variable: 'bg-zinc-950',
    hex: '#09090b',
    description: 'The primary canvas background. High depth, pure dark.',
    category: 'background',
    contrastWithBg: [
      { backgroundHex: '#09090b', ratio: 1.0, wcagAA: false, wcagAAA: false }
    ]
  },
  {
    name: 'Charcoal (Surface)',
    variable: 'bg-zinc-900',
    hex: '#18181b',
    description: 'Surface background for primary containers, sidebar and cards.',
    category: 'background',
    contrastWithBg: []
  },
  {
    name: 'Card Fill (Elevated)',
    variable: 'bg-zinc-800',
    hex: '#27272a',
    description: 'Elevated background for interactive cards, dropdowns and dialogs.',
    category: 'background',
    contrastWithBg: []
  },
  
  // Foregrounds
  {
    name: 'Pristine White (High Contrast Text)',
    variable: 'text-zinc-50',
    hex: '#fafafa',
    description: 'Used for primary headers and high contrast readouts.',
    category: 'foreground',
    contrastWithBg: []
  },
  {
    name: 'Muted Silver (Secondary Text)',
    variable: 'text-zinc-300',
    hex: '#d4d4d8',
    description: 'Used for body copy, descriptions, and supporting information.',
    category: 'foreground',
    contrastWithBg: []
  },
  {
    name: 'Dark Lead (Muted Text)',
    variable: 'text-zinc-500',
    hex: '#71717a',
    description: 'Used for secondary captions, disabled text, and placeholders.',
    category: 'foreground',
    contrastWithBg: []
  },

  // Brand Indigo
  {
    name: 'Neon Violet (Brand Primary)',
    variable: 'bg-indigo-500',
    hex: '#6366f1',
    description: 'Main brand identity color. Used for primary call-to-actions.',
    category: 'brand',
    contrastWithBg: []
  },
  {
    name: 'Electric Blue (Brand Secondary)',
    variable: 'bg-cyan-500',
    hex: '#06b6d4',
    description: 'Secondary brand highlight. Highly vibrant accent for key interactive focus.',
    category: 'brand',
    contrastWithBg: []
  },

  // Statuses
  {
    name: 'Emerald (Success)',
    variable: 'text-emerald-400',
    hex: '#34d399',
    description: 'Used to denote successful operations, active badges, or verified logs.',
    category: 'status',
    contrastWithBg: []
  },
  {
    name: 'Crimson (Error)',
    variable: 'text-red-400',
    hex: '#f87171',
    description: 'Used to denote failures, destructive actions, or critical warnings.',
    category: 'status',
    contrastWithBg: []
  },
  {
    name: 'Amber (Warning)',
    variable: 'text-amber-400',
    hex: '#fbbf24',
    description: 'Used for non-blocking alerts, system sync warnings, or attention items.',
    category: 'status',
    contrastWithBg: []
  }
];

// Populate contrast metrics for foreground tokens against standard dark backgrounds
colorTokens.forEach(token => {
  if (token.category === 'foreground' || token.category === 'brand' || token.category === 'status') {
    const bg1 = '#09090b'; // Zinc 950 Canvas
    const bg2 = '#18181b'; // Zinc 900 Surface
    const bg3 = '#27272a'; // Zinc 800 Elevated
    
    token.contrastWithBg = [
      {
        backgroundHex: bg1,
        ratio: getContrastRatio(token.hex, bg1),
        wcagAA: getContrastRatio(token.hex, bg1) >= 4.5,
        wcagAAA: getContrastRatio(token.hex, bg1) >= 7.0
      },
      {
        backgroundHex: bg2,
        ratio: getContrastRatio(token.hex, bg2),
        wcagAA: getContrastRatio(token.hex, bg2) >= 4.5,
        wcagAAA: getContrastRatio(token.hex, bg2) >= 7.0
      },
      {
        backgroundHex: bg3,
        ratio: getContrastRatio(token.hex, bg3),
        wcagAA: getContrastRatio(token.hex, bg3) >= 4.5,
        wcagAAA: getContrastRatio(token.hex, bg3) >= 7.0
      }
    ];
  }
});

export const typographyTokens: TypographyToken[] = [
  {
    name: 'Display Extra Large',
    size: 'text-4xl (36px)',
    lineHeight: 'leading-tight (40px)',
    weight: 'font-bold (700)',
    sampleText: 'Modern Interfaces Built For Dark Mode',
    description: 'Used for hero typography, visual entry points, and presentation pages.'
  },
  {
    name: 'Header Large',
    size: 'text-2xl (24px)',
    lineHeight: 'leading-snug (32px)',
    weight: 'font-semibold (600)',
    sampleText: 'Documentation Portal & Token Registry',
    description: 'Used for major content sections, panel headers, and modal titles.'
  },
  {
    name: 'Header Medium',
    size: 'text-lg (18px)',
    lineHeight: 'leading-normal (28px)',
    weight: 'font-medium (500)',
    sampleText: 'Automated Accessibility Scans',
    description: 'Used for sub-sections, card titles, and standard interactive widgets.'
  },
  {
    name: 'Body Regular',
    size: 'text-sm (14px)',
    lineHeight: 'leading-relaxed (22px)',
    weight: 'font-normal (400)',
    sampleText: 'The system automatically checks contrast parameters against WCAG 2.1 specifications during runtime compilation to identify contrast drift.',
    description: 'Standard paragraph, text fields, lists, and reading containers.'
  },
  {
    name: 'Mono Technical Data',
    size: 'text-xs (12px)',
    lineHeight: 'leading-none (12px)',
    weight: 'font-mono (400)',
    sampleText: 'const ratio = (L1 + 0.05) / (L2 + 0.05);',
    description: 'Used for code snippets, design tokens, status metadata, and data tables.'
  }
];

export const spacingTokens: SpacingToken[] = [
  { name: 'None', value: 'p-0 / m-0', pixels: 0, description: 'Zero spacing. Used for nested layout borders.' },
  { name: '4XS (Extra Extra Extra Small)', value: 'p-0.5 / m-0.5', pixels: 2, description: 'Micro alignment offsets and status indicator pads.' },
  { name: '3XS (Extra Extra Small)', value: 'p-1 / m-1', pixels: 4, description: 'Badge padding and compact button borders.' },
  { name: '2XS (Extra Small)', value: 'p-2 / m-2', pixels: 8, description: 'Standard padding for tags, text lists, and cell margins.' },
  { name: 'XS (Small)', value: 'p-3 / m-3', pixels: 12, description: 'Intermediate density. Ideal for input inner fields.' },
  { name: 'MD (Medium)', value: 'p-4 / m-4', pixels: 16, description: 'Standard container padding, gaps for bento cards.' },
  { name: 'LG (Large)', value: 'p-6 / m-6', pixels: 24, description: 'Spacious padding for high-density cards and header wraps.' },
  { name: 'XL (Extra Large)', value: 'p-8 / m-8', pixels: 32, description: 'Hero section containers and large dialogue boundaries.' }
];
