import React from 'react';
import { colorTokens, typographyTokens, spacingTokens } from '../../tokens/tokens';
import { Sparkles, Clipboard, Check } from 'lucide-react';

export const TokenViewer: React.FC = () => {
  const [copiedToken, setCopiedToken] = React.useState<string | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedToken(text);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  return (
    <div className="flex flex-col gap-8 animate-fade-in">
      
      {/* Intro */}
      <div>
        <h2 className="text-xl font-bold text-zinc-50 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          Active Token Registry
        </h2>
        <p className="text-zinc-400 text-sm mt-1 max-w-3xl">
          Design tokens are the visual atoms of our design system. These variables represent the platform color, spacing, and typography choices optimized for high contrast, dark-mode first experiences.
        </p>
      </div>

      {/* Colors Section */}
      <div className="flex flex-col gap-4">
        <div>
          <h3 className="text-base font-semibold text-zinc-200">Color System & WCAG Contrast Metrics</h3>
          <p className="text-zinc-500 text-xs mt-0.5">
            Color values are mapped against major dark surface tiers (#09090b Canvas, #18181b Surface, and #27272a Card) to verify contrast compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {colorTokens.map((token) => (
            <div 
              key={token.name} 
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col gap-4"
            >
              {/* Color Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-12 h-12 rounded-lg shadow-inner border border-zinc-700 shrink-0" 
                    style={{ backgroundColor: token.hex }}
                  />
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-50">{token.name}</h4>
                    <p className="text-zinc-400 text-xs mt-0.5">{token.description}</p>
                  </div>
                </div>

                <button
                  onClick={() => copyToClipboard(token.hex)}
                  className="p-1.5 rounded bg-zinc-950/40 hover:bg-zinc-800 border border-zinc-800/80 text-zinc-400 hover:text-zinc-100 transition-all text-xs flex items-center gap-1.5 cursor-pointer"
                  title="Copy hex code"
                >
                  {copiedToken === token.hex ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Clipboard className="w-3.5 h-3.5" />}
                  <span className="font-mono text-[10px]">{token.hex}</span>
                </button>
              </div>

              {/* Code variable */}
              <div className="flex items-center justify-between bg-zinc-950/45 px-3 py-1.5 rounded-lg border border-zinc-800/50">
                <span className="text-xs text-zinc-500 font-mono">Tailwind Utility:</span>
                <button 
                  onClick={() => copyToClipboard(token.variable)}
                  className="font-mono text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors cursor-pointer"
                >
                  {token.variable}
                </button>
              </div>

              {/* Contrast metrics */}
              {token.contrastWithBg && token.contrastWithBg.length > 0 && (
                <div className="mt-1 flex flex-col gap-2">
                  <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">
                    WCAG 2.1 Contrast Audits:
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {token.contrastWithBg.map((metric) => (
                      <div 
                        key={metric.backgroundHex} 
                        className="bg-zinc-950/20 rounded-lg p-2 border border-zinc-850 flex flex-col items-center justify-center text-center"
                      >
                        <span className="text-[9px] text-zinc-500 font-mono">{metric.backgroundHex}</span>
                        <span className={`text-xs font-bold font-mono mt-1 ${metric.wcagAA ? 'text-emerald-400' : 'text-amber-500'}`}>
                          {metric.ratio}:1
                        </span>
                        <div className="flex gap-1 mt-1">
                          <span 
                            className={`text-[8px] px-1 py-0.2 rounded font-semibold ${
                              metric.wcagAA ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/30' : 'bg-red-950/40 text-red-400 border border-red-900/20'
                            }`}
                          >
                            AA
                          </span>
                          <span 
                            className={`text-[8px] px-1 py-0.2 rounded font-semibold ${
                              metric.wcagAAA ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/30' : 'bg-zinc-800/50 text-zinc-500'
                            }`}
                          >
                            AAA
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Typography Section */}
      <div className="flex flex-col gap-4">
        <div>
          <h3 className="text-base font-semibold text-zinc-200">Typography Scale</h3>
          <p className="text-zinc-500 text-xs mt-0.5">
            Responsive sizing hierarchies optimized for maximum layout legibility across screens.
          </p>
        </div>

        <div className="border border-zinc-800 bg-zinc-900 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-950/25">
                  <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-wider">Style Context</th>
                  <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-wider">Specs (Size / Lead / Weight)</th>
                  <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-wider">Interactive Spec Sample</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-850">
                {typographyTokens.map((token) => (
                  <tr key={token.name} className="hover:bg-zinc-850/20 transition-colors">
                    <td className="p-4 max-w-xs">
                      <div className="font-semibold text-sm text-zinc-100">{token.name}</div>
                      <div className="text-xs text-zinc-400 mt-1">{token.description}</div>
                    </td>
                    <td className="p-4 font-mono text-[11px] text-zinc-400 whitespace-nowrap">
                      <div>Size: {token.size}</div>
                      <div>Lead: {token.lineHeight}</div>
                      <div>Weight: {token.weight}</div>
                    </td>
                    <td className="p-4 text-zinc-50">
                      <div className={`
                        ${token.size.split(' ')[0]} 
                        ${token.lineHeight.split(' ')[0]} 
                        ${token.weight.split(' ')[0]}
                        truncate max-w-md
                      `}>
                        {token.sampleText}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Spacing Section */}
      <div className="flex flex-col gap-4">
        <div>
          <h3 className="text-base font-semibold text-zinc-200">Spacing & Layout Scales</h3>
          <p className="text-zinc-500 text-xs mt-0.5">
            A 4px-base layout system designed to align structural margins, grids, and paddings consistently.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {spacingTokens.map((token) => (
            <div 
              key={token.name} 
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex items-center justify-between gap-4"
            >
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-zinc-100">{token.name}</span>
                <span className="text-[10px] text-zinc-500">{token.description}</span>
                <span className="text-[10px] font-mono text-indigo-400 mt-1 bg-indigo-950/20 border border-indigo-900/30 px-2 py-0.5 rounded self-start">
                  {token.value}
                </span>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-mono font-bold text-zinc-400">{token.pixels}px</span>
                <div className="w-24 bg-zinc-950/50 h-8 rounded border border-zinc-850 flex items-center px-1">
                  <div 
                    className="bg-indigo-500 h-6 rounded-sm opacity-80"
                    style={{ width: `${Math.max(2, token.pixels * 1.5)}px` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
