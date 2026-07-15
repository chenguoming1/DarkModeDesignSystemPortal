export interface ColorToken {
  name: string;
  variable: string;
  hex: string;
  description: string;
  category: 'background' | 'foreground' | 'brand' | 'accent' | 'status';
  contrastWithBg: {
    backgroundHex: string;
    ratio: number;
    wcagAA: boolean;
    wcagAAA: boolean;
  }[];
}

export interface TypographyToken {
  name: string;
  size: string;
  lineHeight: string;
  weight: string;
  sampleText: string;
  description: string;
}

export interface SpacingToken {
  name: string;
  value: string;
  pixels: number;
  description: string;
}

export interface ComponentDocumentation {
  id: string;
  name: string;
  description: string;
  props: {
    name: string;
    type: string;
    required: boolean;
    defaultValue: string;
    description: string;
  }[];
  codeExample: string;
  accessibilityRules: string[];
}

export interface FigmaTokenSync {
  figmaName: string;
  codeToken: string;
  value: string;
  status: 'synced' | 'out_of_sync' | 'unmapped';
  lastSynced: string;
}

export interface AccessibilityTestResult {
  id: string;
  name: string;
  category: 'contrast' | 'aria' | 'keyboard' | 'semantic';
  description: string;
  status: 'passed' | 'failed' | 'warning';
  details: string;
}
