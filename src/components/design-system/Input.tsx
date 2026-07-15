import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  icon?: React.ReactNode;
  id: string; // Enforce unique ID for proper accessibility label binding
}

export const Input: React.FC<InputProps> = ({
  label,
  helperText,
  error,
  icon,
  id,
  className = '',
  disabled,
  ...props
}) => {
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label 
          htmlFor={id} 
          className="text-xs font-semibold tracking-wider uppercase text-zinc-300 select-none"
        >
          {label}
        </label>
      )}
      
      <div className="relative flex items-center">
        {icon && (
          <span className="absolute left-3.5 text-zinc-500 pointer-events-none" aria-hidden="true">
            {icon}
          </span>
        )}
        
        <input
          id={id}
          disabled={disabled}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={`${helperText ? helperId : ''} ${error ? errorId : ''}`.trim() || undefined}
          className={`
            w-full bg-zinc-900 border text-zinc-100 text-sm rounded-lg py-2.5 px-3.5
            placeholder-zinc-500 transition-all focus:outline-none focus:ring-2 
            focus:ring-indigo-500 disabled:bg-zinc-950 disabled:text-zinc-600 disabled:border-zinc-800
            ${icon ? 'pl-11' : ''}
            ${error ? 'border-red-500 focus:ring-red-500' : 'border-zinc-700 hover:border-zinc-500 focus:border-indigo-500'}
            ${className}
          `}
          {...props}
        />
      </div>

      {error && (
        <p 
          id={errorId} 
          className="text-xs font-medium text-red-400 mt-0.5 flex items-center gap-1"
          role="alert"
        >
          <span className="inline-block w-1 h-1 rounded-full bg-red-400" />
          {error}
        </p>
      )}

      {!error && helperText && (
        <p 
          id={helperId} 
          className="text-xs text-zinc-500 mt-0.5"
        >
          {helperText}
        </p>
      )}
    </div>
  );
};
