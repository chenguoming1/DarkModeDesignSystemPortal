import React, { useState } from 'react';
import { Button } from '../design-system/Button';
import { Card } from '../design-system/Card';
import { Input } from '../design-system/Input';
import { Badge } from '../design-system/CommonUI';
import { Figma, Download, RefreshCw, Layers, Sliders, CheckCircle2, AlertTriangle, ArrowRight, HelpCircle } from 'lucide-react';
import { colorTokens } from '../../tokens/tokens';

export const FigmaIntegration: React.FC = () => {
  const [fileUrl, setFileUrl] = useState('https://www.figma.com/file/aN98J20Kldsa9u0A/Aether-Design-Tokens');
  const [accessToken, setAccessToken] = useState('');
  const [syncLogs, setSyncLogs] = useState<string[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncSuccess, setSyncSuccess] = useState(false);

  // Simulated syncing sequence
  const handleFigmaSync = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileUrl) return;

    setIsSyncing(true);
    setSyncSuccess(false);
    setSyncLogs([]);

    const steps = [
      'Establishing TLS connection to Figma API endpoint (api.figma.com)...',
      'Verifying Personal Access Credentials...',
      'Retrieving file nodes for layout tree: "Aether-Design-Tokens"...',
      'Searching for styles of type "COLOR" and "GRID"...',
      'Parsing Figma variable paths (color/canvas, color/brand/primary, spacing/xs)...',
      'Cross-referencing contrast ratios for parsed parameters...',
      'Mapping color variable [color/brand/primary] -> HEX #6366f1 (Passed Contrast AA)...',
      'Mapping color variable [color/status/success] -> HEX #34d399 (Passed Contrast AAA)...',
      'Converting spacing vectors [spacing/md] -> 16px constraint...',
      'Writing updated token manifest into local cache...',
      'Design token database is successfully synchronized!'
    ];

    steps.forEach((step, index) => {
      setTimeout(() => {
        setSyncLogs((prev) => [...prev, step]);
        if (index === steps.length - 1) {
          setIsSyncing(false);
          setSyncSuccess(true);
        }
      }, (index + 1) * 400);
    });
  };

  // Convert current design system colors into Figma Variables JSON schema
  const getFigmaJsonSchema = () => {
    const output: Record<string, any> = {
      metadata: {
        system: "Dark Mode Design System",
        version: "1.0.0",
        lastExported: "2026-07-03"
      },
      tokens: {}
    };

    colorTokens.forEach(token => {
      output.tokens[token.variable] = {
        type: "color",
        value: token.hex,
        description: token.description
      };
    });

    return JSON.stringify(output, null, 2);
  };

  return (
    <div className="flex flex-col gap-8 animate-fade-in">
      
      {/* Intro */}
      <div>
        <h2 className="text-xl font-bold text-zinc-50 flex items-center gap-2">
          <Figma className="w-5 h-5 text-indigo-400" />
          Figma Design-to-Code Sync
        </h2>
        <p className="text-zinc-400 text-sm mt-1 max-w-3xl">
          Achieve 100% design-to-code consistency. Map variables between Figma styles and React tailwind tokens to automate UI build audits, eliminating styling drifting between design draft and live deployment.
        </p>
      </div>

      {/* Grid: Connector & Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Figma Connector */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <Card 
            id="figma-connector-card" 
            variant="flat"
            header={
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                <span className="text-xs font-bold text-zinc-200 uppercase tracking-wider">Figma Token Connector</span>
              </div>
            }
          >
            <form onSubmit={handleFigmaSync} className="flex flex-col gap-4">
              <Input
                id="figma-file-url"
                label="Figma File URL or ID"
                value={fileUrl}
                onChange={(e) => setFileUrl(e.target.value)}
                placeholder="https://figma.com/file/..."
                required
              />

              <div className="relative">
                <Input
                  id="figma-access-token"
                  label="Figma Access Token"
                  type="password"
                  value={accessToken}
                  onChange={(e) => setAccessToken(e.target.value)}
                  placeholder="fig_xxxx_xxxxxxxxxxxxxxxxxx"
                  helperText="Tokens are evaluated client-side to synchronize local styles. Never stored on remote servers."
                />
                <HelpCircle className="w-4 h-4 text-zinc-500 absolute top-0.5 right-0 cursor-help" title="Generate this token in your Figma Account Settings under 'Personal access tokens'" />
              </div>

              <Button
                id="figma-sync-btn"
                type="submit"
                variant="primary"
                isLoading={isSyncing}
                icon={<RefreshCw className="w-4 h-4" />}
                className="w-full mt-2"
              >
                Sync Figma Tokens
              </Button>
            </form>
          </Card>

          {/* Export JSON Scheme */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col gap-3">
            <h3 className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
              <Download className="w-3.5 h-3.5 text-indigo-400" />
              Figma Tokens Studio Exporter
            </h3>
            <p className="text-xs text-zinc-400 leading-normal">
              Download this raw JSON configuration containing all system color variables. Paste it directly into Figma Tokens Studio to sync typography and color sets.
            </p>
            
            <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-850 max-h-[140px] overflow-y-auto">
              <pre className="text-[10px] font-mono text-cyan-400 leading-relaxed">
                {getFigmaJsonSchema()}
              </pre>
            </div>
            
            <Button 
              id="export-tokens-json" 
              variant="secondary" 
              size="sm"
              onClick={() => {
                const element = document.createElement("a");
                const file = new Blob([getFigmaJsonSchema()], {type: 'application/json'});
                element.href = URL.createObjectURL(file);
                element.download = "design-tokens-export.json";
                document.body.appendChild(element);
                element.click();
              }}
              className="self-start text-[11px]"
            >
              Download JSON Manifest
            </Button>
          </div>
        </div>

        {/* Sync Status Terminal */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="bg-zinc-950 border border-zinc-800 rounded-xl flex-1 flex flex-col overflow-hidden min-h-[350px]">
            {/* Terminal Header */}
            <div className="bg-zinc-900 px-4 py-2.5 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider ml-2">Console Live Stream</span>
              </div>
              {syncSuccess && <Badge id="terminal-badge" variant="success">Synchronized</Badge>}
            </div>

            {/* Terminal Logs */}
            <div className="p-4 flex-1 font-mono text-[11px] text-zinc-400 overflow-y-auto leading-normal flex flex-col gap-1.5 max-h-[300px]">
              {syncLogs.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center py-16 gap-3 text-zinc-500">
                  <Layers className="w-8 h-8 text-zinc-700 animate-pulse" />
                  <p>Awaiting Figma API link... Enter details and run "Sync Figma Tokens"</p>
                </div>
              ) : (
                syncLogs.map((log, index) => {
                  const isMatchSuccess = log.includes('Passed') || log.includes('successfully');
                  return (
                    <div 
                      key={index} 
                      className={`flex gap-2 ${
                        isMatchSuccess ? 'text-emerald-400' : log.includes('Verifying') ? 'text-indigo-400' : 'text-zinc-400'
                      }`}
                    >
                      <span className="text-zinc-600 select-none">[{index + 1}]</span>
                      <span>{log}</span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Designer Side-by-Side inspector */}
      <div className="flex flex-col gap-4">
        <div>
          <h3 className="text-base font-semibold text-zinc-200">Interactive Inspector Mappings</h3>
          <p className="text-zinc-500 text-xs mt-0.5">
            Visual breakdown of style token links between the design source and React layout variables.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          
          {/* Designer (Figma Workspace) */}
          <div className="flex flex-col gap-4 border-r border-zinc-800 pr-0 md:pr-6">
            <div className="flex items-center gap-2 border-b border-zinc-800 pb-2.5">
              <Figma className="w-4 h-4 text-orange-500" />
              <span className="text-xs font-bold text-zinc-200">Figma Variable Inspector</span>
            </div>

            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 flex flex-col gap-4">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span className="font-mono">Node Selection: Frame 20A</span>
                <span className="bg-zinc-800 px-2 py-0.5 rounded text-[10px]">Button / Primary</span>
              </div>

              {/* Mock Layers */}
              <div className="flex flex-col gap-2.5">
                <div className="bg-zinc-900/60 p-3 rounded-lg border border-zinc-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sliders className="w-3.5 h-3.5 text-zinc-500" />
                    <span className="text-xs font-mono text-zinc-300">Fill (Variable)</span>
                  </div>
                  <span className="text-xs font-mono text-indigo-400 font-bold">color/brand/primary</span>
                </div>

                <div className="bg-zinc-900/60 p-3 rounded-lg border border-zinc-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sliders className="w-3.5 h-3.5 text-zinc-500" />
                    <span className="text-xs font-mono text-zinc-300">Border Radius</span>
                  </div>
                  <span className="text-xs font-mono text-indigo-400 font-bold">radius/lg</span>
                </div>

                <div className="bg-zinc-900/60 p-3 rounded-lg border border-zinc-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sliders className="w-3.5 h-3.5 text-zinc-500" />
                    <span className="text-xs font-mono text-zinc-300">Padding</span>
                  </div>
                  <span className="text-xs font-mono text-indigo-400 font-bold">spacing/md</span>
                </div>
              </div>
            </div>
          </div>

          {/* Developer (Code Mapping) */}
          <div className="flex flex-col gap-4 justify-between">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="text-xs font-bold text-zinc-200">React Token Integration</span>
              </div>

              <div className="flex flex-col gap-3 justify-center">
                <div className="flex items-center gap-4 bg-zinc-950/40 p-2.5 rounded-lg border border-zinc-850/60">
                  <Badge id="map-color" variant="info">Color Mapping</Badge>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono text-orange-400">color/brand/primary</span>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-500" />
                    <span className="font-mono text-emerald-400">bg-indigo-600</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-zinc-950/40 p-2.5 rounded-lg border border-zinc-850/60">
                  <Badge id="map-radius" variant="info">Border Mapping</Badge>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono text-orange-400">radius/lg</span>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-500" />
                    <span className="font-mono text-emerald-400">rounded-lg (8px)</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-zinc-950/40 p-2.5 rounded-lg border border-zinc-850/60">
                  <Badge id="map-spacing" variant="info">Space Mapping</Badge>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono text-orange-400">spacing/md</span>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-500" />
                    <span className="font-mono text-emerald-400">px-4 py-2</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-zinc-950 border border-zinc-850 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-[11px] text-zinc-400 leading-normal">
                By importing variables in this way, if a designer alters <span className="text-zinc-200">color/brand/primary</span> to another shade in Figma, compiling the layout automatically pulls down and rebuilds the React classes without code manual interventions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
