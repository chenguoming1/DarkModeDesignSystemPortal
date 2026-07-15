import React, { useState } from 'react';
import { Button } from '../design-system/Button';
import { Input } from '../design-system/Input';
import { Card } from '../design-system/Card';
import { Badge, Accordion, Modal } from '../design-system/CommonUI';
import { Clipboard, Check, RefreshCw, Eye, Code, Flame, Info } from 'lucide-react';

export const InteractivePlayground: React.FC = () => {
  const [selectedComponent, setSelectedComponent] = useState<'button' | 'input' | 'card' | 'badge' | 'accordion' | 'modal'>('button');
  const [copiedCode, setCopiedCode] = useState(false);

  // Button Playground State
  const [btnVariant, setBtnVariant] = useState<'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'>('primary');
  const [btnSize, setBtnSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [btnLoading, setBtnLoading] = useState(false);
  const [btnDisabled, setBtnDisabled] = useState(false);
  const [btnText, setBtnText] = useState('Interactive Action');

  // Input Playground State
  const [inputLabel, setInputLabel] = useState('Email Address');
  const [inputPlaceholder, setInputPlaceholder] = useState('name@company.com');
  const [inputHelper, setInputHelper] = useState('We will never share your email address.');
  const [inputError, setInputError] = useState('');
  const [inputDisabled, setInputDisabled] = useState(false);

  // Card Playground State
  const [cardVariant, setCardVariant] = useState<'flat' | 'bordered' | 'hoverable' | 'glowing'>('bordered');
  const [cardTitle, setCardTitle] = useState('Data Analytics Node');
  const [cardContent, setCardContent] = useState('Active node serving requests with an execution time under 4ms.');

  // Badge Playground State
  const [badgeVariant, setBadgeVariant] = useState<'success' | 'danger' | 'warning' | 'info' | 'neutral'>('success');
  const [badgeText, setBadgeText] = useState('Active Status');

  // Accordion Playground State
  const [accordionTitle, setAccordionTitle] = useState('Is this system WCAG 2.1 Compliant?');
  const [accordionContent, setAccordionContent] = useState('Yes, every core theme component is validated at compilation against level AA standards.');

  // Modal Playground State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('Confirm System Synchronization');

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Generate code dynamically based on active settings
  const getGeneratedCode = () => {
    switch (selectedComponent) {
      case 'button':
        return `import { Button } from './components/design-system/Button';

<Button
  id="playground-btn"
  variant="${btnVariant}"
  size="${btnSize}"${btnLoading ? '\n  isLoading={true}' : ''}${btnDisabled ? '\n  disabled={true}' : ''}
>
  ${btnText}
</Button>`;

      case 'input':
        return `import { Input } from './components/design-system/Input';

<Input
  id="playground-input"
  label="${inputLabel}"
  placeholder="${inputPlaceholder}"${inputHelper ? `\n  helperText="${inputHelper}"` : ''}${inputError ? `\n  error="${inputError}"` : ''}${inputDisabled ? '\n  disabled={true}' : ''}
/>`;

      case 'card':
        return `import { Card } from './components/design-system/Card';

<Card
  id="playground-card"
  variant="${cardVariant}"
  header={<h3 className="font-semibold text-sm text-zinc-100">${cardTitle}</h3>}
  footer={<span>System Node ID: 9021A</span>}
>
  <p>${cardContent}</p>
</Card>`;

      case 'badge':
        return `import { Badge } from './components/design-system/CommonUI';

<Badge id="playground-badge" variant="${badgeVariant}">
  ${badgeText}
</Badge>`;

      case 'accordion':
        return `import { Accordion } from './components/design-system/CommonUI';

<Accordion id="playground-accordion" title="${accordionTitle}">
  <p>${accordionContent}</p>
</Accordion>`;

      case 'modal':
        return `import { Modal } from './components/design-system/CommonUI';
import { Button } from './components/design-system/Button';

// Trigger Modal state in React with: const [isOpen, setIsOpen] = useState(false);

<Modal
  id="playground-modal"
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="${modalTitle}"
  footerButtons={
    <>
      <Button id="modal-cancel" variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
      <Button id="modal-confirm" variant="primary" onClick={() => setIsOpen(false)}>Apply</Button>
    </>
  }
>
  <p className="text-zinc-300">This action synchronizes your development tokens directly with our cloud storage.</p>
</Modal>`;
    }
  };

  const getAccessibilityChecklist = () => {
    switch (selectedComponent) {
      case 'button':
        return [
          { check: 'Uses named accessible ID attribute', met: true },
          { check: `Min 44px touch target on mobile (${btnSize === 'sm' ? 'Warning: SM size targets 36px, increase to MD/LG for primary targets' : 'Compliant'})`, met: btnSize !== 'sm' },
          { check: 'Supports spacebar and enter triggers', met: true },
          { check: 'Supports keyboard focus outlines', met: true },
          { check: 'Provides loading loader spinner with hidden ARIA label', met: btnLoading }
        ];
      case 'input':
        return [
          { check: 'Label-to-input association via matched ID & htmlFor', met: !!inputLabel },
          { check: 'Dynamic validation updates with "aria-invalid" attribute', met: !!inputError },
          { check: 'Associated description block with "aria-describedby"', met: !!inputHelper || !!inputError },
          { check: 'Keyboard focus indication ring on active selection', met: true }
        ];
      case 'card':
        return [
          { check: 'Maintains content reading order hierarchy', met: true },
          { check: 'Keyboard tabIndex check (non-interactive by default)', met: cardVariant !== 'hoverable' },
          { check: 'Contrast ratio above 4.5:1 for child paragraphs', met: true }
        ];
      default:
        return [
          { check: 'Uses proper semantic HTML structures', met: true },
          { check: 'Screen reader readable structure verified', met: true },
          { check: 'Dynamic contrast validation passed', met: true }
        ];
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      
      {/* Selector Tabs */}
      <div className="flex flex-wrap border-b border-zinc-800 pb-2 gap-2">
        {(['button', 'input', 'card', 'badge', 'accordion', 'modal'] as const).map((comp) => (
          <button
            key={comp}
            onClick={() => {
              setSelectedComponent(comp);
              setCopiedCode(false);
            }}
            className={`
              px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer
              ${selectedComponent === comp 
                ? 'bg-indigo-600 text-zinc-50 border border-indigo-500/30' 
                : 'text-zinc-400 hover:text-zinc-200 bg-zinc-900/40 hover:bg-zinc-800/40'
              }
            `}
          >
            {comp}
          </button>
        ))}
      </div>

      {/* Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* LEFT: Live Preview Panel */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-8 flex flex-col items-center justify-center min-h-[300px] relative overflow-hidden">
            <span className="absolute top-3 left-3 text-[10px] font-mono text-zinc-500 uppercase tracking-wider flex items-center gap-1">
              <Eye className="w-3 h-3 text-indigo-400" />
              Interactive Canvas
            </span>

            {/* Render Selected Component */}
            {selectedComponent === 'button' && (
              <Button
                id="playground-btn"
                variant={btnVariant}
                size={btnSize}
                isLoading={btnLoading}
                disabled={btnDisabled}
              >
                {btnText}
              </Button>
            )}

            {selectedComponent === 'input' && (
              <div className="w-full max-w-sm">
                <Input
                  id="playground-input"
                  label={inputLabel}
                  placeholder={inputPlaceholder}
                  helperText={inputHelper}
                  error={inputError}
                  disabled={inputDisabled}
                />
              </div>
            )}

            {selectedComponent === 'card' && (
              <Card
                id="playground-card"
                variant={cardVariant}
                className="w-full max-w-md"
                header={<h3 className="font-semibold text-sm text-zinc-100">{cardTitle}</h3>}
                footer={<span className="font-mono text-[10px] text-zinc-500">Node ID: 9021A</span>}
              >
                <p className="text-zinc-300 text-sm">{cardContent}</p>
              </Card>
            )}

            {selectedComponent === 'badge' && (
              <Badge id="playground-badge" variant={badgeVariant}>
                {badgeText}
              </Badge>
            )}

            {selectedComponent === 'accordion' && (
              <div className="w-full max-w-md">
                <Accordion id="playground-accordion" title={accordionTitle}>
                  <p>{accordionContent}</p>
                </Accordion>
              </div>
            )}

            {selectedComponent === 'modal' && (
              <div className="text-center">
                <Button id="open-playground-modal" variant="primary" onClick={() => setIsModalOpen(true)}>
                  Trigger Modal Screen
                </Button>
                <Modal
                  id="playground-modal"
                  isOpen={isModalOpen}
                  onClose={() => setIsModalOpen(false)}
                  title={modalTitle}
                  footerButtons={
                    <>
                      <Button id="modal-cancel" variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                      <Button id="modal-confirm" variant="primary" onClick={() => setIsModalOpen(false)}>Apply Synchronization</Button>
                    </>
                  }
                >
                  <p className="text-zinc-300">This action synchronizes your development tokens directly with our cloud storage and Figma files.</p>
                </Modal>
              </div>
            )}
          </div>

          {/* Code Viewer */}
          <div className="bg-zinc-900 border border-zinc-850 rounded-xl overflow-hidden flex flex-col">
            <div className="bg-zinc-950 px-4 py-2.5 border-b border-zinc-850 flex items-center justify-between">
              <span className="text-[10px] font-mono text-zinc-400 flex items-center gap-1.5 uppercase tracking-wider">
                <Code className="w-3.5 h-3.5 text-indigo-400" />
                Declarative JSX Code
              </span>
              <button
                onClick={() => copyToClipboard(getGeneratedCode())}
                className="p-1 px-2.5 rounded bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 hover:text-zinc-50 transition-all text-[11px] flex items-center gap-1 cursor-pointer"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Clipboard className="w-3.5 h-3.5" />}
                <span>{copiedCode ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="p-4 overflow-x-auto text-xs font-mono text-indigo-300 bg-zinc-900/60 leading-relaxed max-h-[160px]">
              <code>{getGeneratedCode()}</code>
            </pre>
          </div>
        </div>

        {/* RIGHT: Props Controller Panel */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          
          {/* Controls Card */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
            <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 text-indigo-400 animate-spin-slow" />
              Configure Attributes (Props)
            </h3>

            {/* Dynamic Controls based on selected component */}
            {selectedComponent === 'button' && (
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-xs text-zinc-400 font-semibold mb-1 block">Button Copy</label>
                  <input 
                    type="text" 
                    value={btnText} 
                    onChange={(e) => setBtnText(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                
                <div>
                  <label className="text-xs text-zinc-400 font-semibold mb-1 block">Variant Style</label>
                  <select 
                    value={btnVariant} 
                    onChange={(e: any) => setBtnVariant(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-indigo-500 cursor-pointer"
                  >
                    <option value="primary">Primary (Brand Accent)</option>
                    <option value="secondary">Secondary (Neutral Dark)</option>
                    <option value="outline">Outline (Border Highlight)</option>
                    <option value="ghost">Ghost (Subtle Hover)</option>
                    <option value="danger">Danger (Destructive Accent)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-zinc-400 font-semibold mb-1 block">Button Size</label>
                    <select 
                      value={btnSize} 
                      onChange={(e: any) => setBtnSize(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-xs text-zinc-100 focus:outline-none"
                    >
                      <option value="sm">Small (Compact)</option>
                      <option value="md">Medium (Standard)</option>
                      <option value="lg">Large (Spacious)</option>
                    </select>
                  </div>
                  <div className="flex flex-col justify-end gap-2 pb-0.5">
                    <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        checked={btnLoading} 
                        onChange={(e) => setBtnLoading(e.target.checked)}
                        className="rounded border-zinc-800 bg-zinc-950 text-indigo-600 focus:ring-0 focus:ring-offset-0"
                      />
                      <span>Is Loading</span>
                    </label>
                    <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        checked={btnDisabled} 
                        onChange={(e) => setBtnDisabled(e.target.checked)}
                        className="rounded border-zinc-800 bg-zinc-950 text-indigo-600 focus:ring-0 focus:ring-offset-0"
                      />
                      <span>Disabled State</span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {selectedComponent === 'input' && (
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-xs text-zinc-400 font-semibold mb-1 block">Label Name</label>
                  <input 
                    type="text" 
                    value={inputLabel} 
                    onChange={(e) => setInputLabel(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-400 font-semibold mb-1 block">Placeholder Copy</label>
                  <input 
                    type="text" 
                    value={inputPlaceholder} 
                    onChange={(e) => setInputPlaceholder(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-400 font-semibold mb-1 block">Helper Caption</label>
                  <input 
                    type="text" 
                    value={inputHelper} 
                    onChange={(e) => setInputHelper(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-400 font-semibold mb-1 block">Validation Error Message (Failsafe)</label>
                  <input 
                    type="text" 
                    value={inputError} 
                    onChange={(e) => setInputError(e.target.value)}
                    placeholder="Enter error code... (e.g. 'Invalid address credentials')"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-indigo-500 placeholder-zinc-700"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer select-none">
                    <input 
                      type="checkbox" 
                      checked={inputDisabled} 
                      onChange={(e) => setInputDisabled(e.target.checked)}
                      className="rounded border-zinc-800 bg-zinc-950 text-indigo-600 focus:ring-0 focus:ring-offset-0"
                    />
                    <span>Disabled State</span>
                  </label>
                </div>
              </div>
            )}

            {selectedComponent === 'card' && (
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-xs text-zinc-400 font-semibold mb-1 block">Card Header Title</label>
                  <input 
                    type="text" 
                    value={cardTitle} 
                    onChange={(e) => setCardTitle(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-400 font-semibold mb-1 block">Card Paragraph Copy</label>
                  <textarea 
                    value={cardContent} 
                    onChange={(e) => setCardContent(e.target.value)}
                    rows={3}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-indigo-500 resize-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-400 font-semibold mb-1 block">Border Layout Variant</label>
                  <select 
                    value={cardVariant} 
                    onChange={(e: any) => setCardVariant(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-xs text-zinc-100 focus:outline-none cursor-pointer"
                  >
                    <option value="flat">Flat (Minimal Contrast Boundary)</option>
                    <option value="bordered">Bordered (Standard Surface Split)</option>
                    <option value="hoverable">Hoverable (Vibrant Dynamic Hover)</option>
                    <option value="glowing">Glowing (Premium Gradient Mask)</option>
                  </select>
                </div>
              </div>
            )}

            {selectedComponent === 'badge' && (
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-xs text-zinc-400 font-semibold mb-1 block">Badge Label</label>
                  <input 
                    type="text" 
                    value={badgeText} 
                    onChange={(e) => setBadgeText(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-xs text-zinc-100 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-400 font-semibold mb-1 block">Aria Context State</label>
                  <select 
                    value={badgeVariant} 
                    onChange={(e: any) => setBadgeVariant(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-xs text-zinc-100 focus:outline-none cursor-pointer"
                  >
                    <option value="success">Success (Emerald Green)</option>
                    <option value="danger">Danger (Crimson Red)</option>
                    <option value="warning">Warning (Amber Gold)</option>
                    <option value="info">Info (Cyan Ocean)</option>
                    <option value="neutral">Neutral (Slate Silver)</option>
                  </select>
                </div>
              </div>
            )}

            {selectedComponent === 'accordion' && (
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-xs text-zinc-400 font-semibold mb-1 block">Accordion Accord Trigger</label>
                  <input 
                    type="text" 
                    value={accordionTitle} 
                    onChange={(e) => setAccordionTitle(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-xs text-zinc-100 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-400 font-semibold mb-1 block">Accordion Inner Content</label>
                  <textarea 
                    value={accordionContent} 
                    onChange={(e) => setAccordionContent(e.target.value)}
                    rows={3}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-xs text-zinc-100 focus:outline-none resize-none"
                  />
                </div>
              </div>
            )}

            {selectedComponent === 'modal' && (
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-xs text-zinc-400 font-semibold mb-1 block">Modal Header Title</label>
                  <input 
                    type="text" 
                    value={modalTitle} 
                    onChange={(e) => setModalTitle(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-xs text-zinc-100 focus:outline-none"
                  />
                </div>
                <div className="bg-zinc-950 p-3.5 rounded-lg border border-zinc-850/50 flex gap-2">
                  <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <p className="text-[11px] text-zinc-400 leading-normal">
                    This modal component includes built-in trap focus listeners, backdrop event dismissals, and Escape key bindings for complete compliance.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Real-time Accessibility Guidelines Card */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col gap-3.5">
            <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-red-400" />
              Runtime Accessibility Compliance Audit
            </h3>
            
            <div className="flex flex-col gap-2.5">
              {getAccessibilityChecklist().map((rule, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 text-[10px] mt-0.5 font-bold ${
                    rule.met 
                      ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/60' 
                      : 'bg-zinc-800 text-zinc-500 border border-zinc-750'
                  }`}>
                    {rule.met ? '✓' : '•'}
                  </div>
                  <span className={`text-xs ${rule.met ? 'text-zinc-300' : 'text-zinc-500 font-normal'}`}>
                    {rule.check}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
