import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'flat' | 'hoverable' | 'glowing' | 'bordered';
  id: string; // Ensure proper identification
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  variant = 'bordered',
  id,
  header,
  footer,
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'bg-zinc-900 rounded-xl transition-all duration-300 overflow-hidden';
  
  const variants = {
    flat: 'border border-zinc-800 bg-zinc-900',
    bordered: 'border border-zinc-800 hover:border-zinc-700',
    hoverable: 'border border-zinc-800 hover:border-indigo-500/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/5',
    glowing: 'border border-zinc-800/80 shadow-md shadow-indigo-500/5 relative before:absolute before:inset-0 before:p-[1px] before:bg-gradient-to-r before:from-indigo-500/20 before:to-cyan-500/20 before:rounded-xl before:-z-10 bg-gradient-to-b bg-zinc-900'
  };

  return (
    <div
      id={id}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {header && (
        <div className="px-5 py-4 border-b border-zinc-800 bg-zinc-900/50 flex items-center justify-between">
          {header}
        </div>
      )}
      
      <div className="p-5 text-sm leading-relaxed text-zinc-300">
        {children}
      </div>

      {footer && (
        <div className="px-5 py-3.5 border-t border-zinc-800 bg-zinc-900/30 flex items-center justify-end text-xs text-zinc-400">
          {footer}
        </div>
      )}
    </div>
  );
};
