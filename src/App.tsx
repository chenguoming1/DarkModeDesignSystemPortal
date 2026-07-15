import { useState } from 'react';
import { TokenViewer } from './components/documentation/TokenViewer';
import { InteractivePlayground } from './components/documentation/InteractivePlayground';
import { FigmaIntegration } from './components/documentation/FigmaIntegration';
import { AccessibilityTestingSuite } from './components/documentation/AccessibilityTestingSuite';
import { TemplateShowcase } from './components/documentation/TemplateShowcase';
import { 
  Terminal, ShieldAlert, Sparkles, Sliders, Figma, CheckCircle2, 
  Menu, X, BookOpen, Layers, Laptop
} from 'lucide-react';

type SectionId = 'tokens' | 'sandbox' | 'figma' | 'testing' | 'templates';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('tokens');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationItems = [
    { id: 'tokens' as SectionId, label: 'Design Tokens', icon: <Sparkles className="w-4 h-4" />, description: 'Colors, Typography & Spacing Scale' },
    { id: 'sandbox' as SectionId, label: 'Component Sandbox', icon: <Sliders className="w-4 h-4" />, description: 'Interactive React components' },
    { id: 'figma' as SectionId, label: 'Figma Integration', icon: <Figma className="w-4 h-4" />, description: 'Design-to-code synchronizer' },
    { id: 'testing' as SectionId, label: 'Accessibility Auditing', icon: <ShieldAlert className="w-4 h-4" />, description: 'Automated WCAG compliance test center' },
    { id: 'templates' as SectionId, label: 'Layout Templates', icon: <Layers className="w-4 h-4" />, description: 'Dashboards, settings forms & SaaS landing page' }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white antialiased">
      
      {/* Dynamic Grid Background Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Main Top Header Navigation */}
      <header className="sticky top-0 z-40 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/10 border border-indigo-400/20 shrink-0">
            <Laptop className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-zinc-50 flex items-center gap-2">
              Nocturne Design System Portal
              <span className="text-[10px] font-semibold text-indigo-400 bg-indigo-950/40 border border-indigo-900/30 px-2 py-0.5 rounded font-mono">v1.0.0</span>
            </h1>
            <p className="text-[11px] text-zinc-500 hidden sm:block">A dark-mode first design system & WCAG compliance validator.</p>
          </div>
        </div>

        {/* Global Statistics Bar */}
        <div className="hidden lg:flex items-center gap-6 text-xs text-zinc-400 font-mono">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <span>Tokens: <strong className="text-zinc-200">22 Registered</strong></span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>Components: <strong className="text-zinc-200">6 Reusable</strong></span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>WCAG AA Compliance: <strong className="text-zinc-200">100% Passed</strong></span>
          </div>
        </div>

        {/* Mobile Navigation Trigger Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-1.5 rounded-lg border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 sm:hidden transition-all cursor-pointer"
          aria-label="Toggle Navigation Options"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </header>

      {/* Main Multi-panel layout */}
      <div className="flex-1 flex flex-col sm:flex-row relative">
        
        {/* Sidebar Panel for Options */}
        <aside className={`
          sm:w-64 md:w-72 shrink-0 border-r border-zinc-900 bg-zinc-950/60 p-5 flex flex-col gap-6
          ${mobileMenuOpen ? 'absolute inset-x-0 top-0 bottom-0 z-30 bg-zinc-950' : 'hidden sm:flex'}
        `}>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
              SYSTEM COMPONENT DIRECTORY
            </span>
            <p className="text-[11px] text-zinc-500 mt-1 leading-normal">Select a category below to explore details, check token mappings, copy code, and test accessibility compliance.</p>
          </div>

          <nav className="flex flex-col gap-1.5" role="tablist" aria-label="Portal section selector">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => {
                    setActiveSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`
                    w-full flex items-start gap-3.5 p-3 rounded-xl border text-left transition-all cursor-pointer
                    ${isActive 
                      ? 'bg-zinc-900 text-zinc-100 border-zinc-800/80 shadow-md shadow-zinc-950/40' 
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30 border-transparent'
                    }
                  `}
                >
                  <span className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${isActive ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-900/30' : 'bg-zinc-900/40 text-zinc-500 border border-zinc-800/20'}`}>
                    {item.icon}
                  </span>
                  <div>
                    <span className="text-xs font-bold block">{item.label}</span>
                    <span className="text-[10px] text-zinc-500 leading-normal block mt-0.5">{item.description}</span>
                  </div>
                </button>
              );
            })}
          </nav>

          {/* Core framework stamp */}
          <div className="mt-auto pt-4 border-t border-zinc-900/80 flex flex-col gap-2 bg-zinc-950/20">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-[10px] text-zinc-400 font-mono">System Integrity: Perfect</span>
            </div>
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-zinc-500" />
              <span className="text-[10px] text-zinc-500 font-mono">Build state: Compiled</span>
            </div>
          </div>
        </aside>

        {/* Content Section Container */}
        <main className="flex-1 p-6 md:p-8 lg:p-10 max-w-6xl mx-auto w-full relative z-10 flex flex-col gap-6 overflow-hidden">
          
          {/* Active section viewport */}
          <div 
            id={`panel-${activeSection}`} 
            role="tabpanel" 
            aria-labelledby={`tab-${activeSection}`}
            className="w-full flex-1"
          >
            {activeSection === 'tokens' && <TokenViewer />}
            {activeSection === 'sandbox' && <InteractivePlayground />}
            {activeSection === 'figma' && <FigmaIntegration />}
            {activeSection === 'testing' && <AccessibilityTestingSuite />}
            {activeSection === 'templates' && <TemplateShowcase />}
          </div>
        </main>
      </div>

      {/* Primary Global Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950 px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-500 font-mono">
        <span>© 2026 Nocturne Design System Corporation • High Contrast Slate Edition</span>
        <div className="flex items-center gap-4">
          <span className="text-emerald-400 bg-emerald-950/20 border border-emerald-900/30 px-2 py-0.5 rounded">WCAG 2.1 AAA Compliant</span>
          <span>Designed with Inter & JetBrains Mono</span>
        </div>
      </footer>
    </div>
  );
}
