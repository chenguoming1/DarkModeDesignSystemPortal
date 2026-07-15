import React, { useState, useEffect } from 'react';
import { X, ChevronDown } from 'lucide-react';

// BADGE COMPONENT
export interface BadgeProps {
  id: string;
  variant?: 'success' | 'danger' | 'warning' | 'info' | 'neutral';
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ id, variant = 'neutral', children }) => {
  const styles = {
    success: 'bg-emerald-950/40 text-emerald-300 border-emerald-800/60',
    danger: 'bg-red-950/40 text-red-300 border-red-800/60',
    warning: 'bg-amber-950/40 text-amber-300 border-amber-800/60',
    info: 'bg-cyan-950/40 text-cyan-300 border-cyan-800/60',
    neutral: 'bg-zinc-800/60 text-zinc-300 border-zinc-700/60',
  };

  return (
    <span
      id={id}
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-medium border ${styles[variant]}`}
    >
      {children}
    </span>
  );
};

// ACCORDION COMPONENT
export interface AccordionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({ id, title, children, defaultExpanded = false }) => {
  const [isOpen, setIsOpen] = useState(defaultExpanded);

  return (
    <div id={id} className="border border-zinc-800 rounded-lg overflow-hidden bg-zinc-900/40">
      <button
        id={`${id}-trigger`}
        type="button"
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 text-sm font-semibold text-zinc-200 hover:text-zinc-50 hover:bg-zinc-800/40 transition-all focus:outline-none focus:bg-zinc-800/60 cursor-pointer"
      >
        <span>{title}</span>
        <ChevronDown 
          className={`w-4 h-4 text-zinc-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
          aria-hidden="true"
        />
      </button>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-trigger`}
        hidden={!isOpen}
        className={`transition-all duration-300 ${isOpen ? 'max-h-[1000px] border-t border-zinc-800 p-4 bg-zinc-950/20' : 'max-h-0 overflow-hidden'}`}
      >
        <div className="text-sm text-zinc-300 leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
};

// ACCESSIBLE TAB COMPONENT
export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface TabsProps {
  id: string;
  items: TabItem[];
  defaultTabId?: string;
  onTabChange?: (tabId: string) => void;
}

export const Tabs: React.FC<TabsProps> = ({ id, items, defaultTabId, onTabChange }) => {
  const [activeTabId, setActiveTabId] = useState(defaultTabId || items[0]?.id);

  const handleTabClick = (tabId: string) => {
    setActiveTabId(tabId);
    if (onTabChange) onTabChange(tabId);
  };

  return (
    <div id={id} className="w-full flex flex-col gap-4">
      <div 
        className="flex border-b border-zinc-800 bg-zinc-950/20 p-1 rounded-lg self-start gap-1"
        role="tablist"
        aria-label="Tabs navigation"
      >
        {items.map((item) => {
          const isActive = activeTabId === item.id;
          return (
            <button
              key={item.id}
              id={`${id}-tab-${item.id}`}
              role="tab"
              aria-selected={isActive}
              aria-controls={`${id}-panel-${item.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => handleTabClick(item.id)}
              className={`
                px-4 py-1.5 rounded-md text-xs font-semibold tracking-wide uppercase transition-all duration-200 cursor-pointer
                ${isActive 
                  ? 'bg-zinc-800 text-zinc-50 border border-zinc-700/50 shadow-md shadow-zinc-950/50' 
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50 border border-transparent'
                }
              `}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="w-full transition-opacity duration-300 animate-fade-in">
        {items.map((item) => {
          const isActive = activeTabId === item.id;
          return (
            <div
              key={item.id}
              id={`${id}-panel-${item.id}`}
              role="tabpanel"
              aria-labelledby={`${id}-tab-${item.id}`}
              hidden={!isActive}
              className="outline-none"
            >
              {isActive && item.content}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ACCESSIBLE MODAL COMPONENT
export interface ModalProps {
  id: string;
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footerButtons?: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  id,
  isOpen,
  onClose,
  title,
  children,
  footerButtons,
}) => {
  // Listen for Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id={id}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${id}-title`}
    >
      <div 
        className="fixed inset-0" 
        onClick={onClose} 
        aria-hidden="true" 
      />
      
      <div className="relative w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl flex flex-col overflow-hidden max-h-[90vh] z-10 transform scale-100 transition-transform duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-zinc-800 bg-zinc-950/10">
          <h2 
            id={`${id}-title`} 
            className="text-base font-semibold text-zinc-50"
          >
            {title}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto text-sm text-zinc-300 leading-relaxed">
          {children}
        </div>

        {/* Footer */}
        {footerButtons && (
          <div className="flex items-center justify-end gap-3 p-4 border-t border-zinc-800 bg-zinc-950/20">
            {footerButtons}
          </div>
        )}
      </div>
    </div>
  );
};
