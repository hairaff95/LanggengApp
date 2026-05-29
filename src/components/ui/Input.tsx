'use client';
import React, { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftAddon?: React.ReactNode;
  rightAddon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, leftAddon, rightAddon, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label className="text-xs font-medium text-slate-600">
            {label}
            {props.required && <span className="text-red-500 ml-0.5">*</span>}
          </label>
        )}
        <div
          className={cn(
            'flex items-center rounded-lg border bg-white transition-all duration-150',
            'focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500',
            error
              ? 'border-red-400 focus-within:border-red-400 focus-within:ring-red-400'
              : 'border-slate-200'
          )}
        >
          {leftAddon && (
            <span className="flex items-center px-3 text-sm text-slate-500 border-r border-slate-200 py-2">
              {leftAddon}
            </span>
          )}
          <input
            ref={ref}
            {...props}
            className={cn(
              'flex-1 px-3 py-2 text-sm text-slate-800 bg-transparent outline-none placeholder:text-slate-400',
              leftAddon ? 'pl-3' : '',
              rightAddon ? 'pr-3' : '',
              className
            )}
          />
          {rightAddon && (
            <span className="flex items-center px-3 text-sm text-slate-500 border-l border-slate-200 py-2">
              {rightAddon}
            </span>
          )}
        </div>
        {error && <p className="text-xs text-red-500">{error}</p>}
        {hint && !error && <p className="text-xs text-slate-400">{hint}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';

// Textarea
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label className="text-xs font-medium text-slate-600">
            {label}
            {props.required && <span className="text-red-500 ml-0.5">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          {...props}
          className={cn(
            'px-3 py-2 text-sm text-slate-800 bg-white rounded-lg border border-slate-200 outline-none placeholder:text-slate-400',
            'focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all duration-150 resize-none',
            error && 'border-red-400 focus:border-red-400 focus:ring-red-400',
            className
          )}
        />
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
