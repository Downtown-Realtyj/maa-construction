import React from 'react';
import { ArrowRight } from 'lucide-react';

type Variant = 'primary' | 'brass' | 'outline' | 'outline-light' | 'link' | 'link-light'

export const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[background-color,color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<Variant, string> = {
  primary: 'h-12 rounded-[6px] bg-evergreen px-6 text-[15px] text-ivory hover:bg-evergreen-soft',
  brass: 'h-12 rounded-md bg-brass px-6 text-[15px] text-evergreen hover:bg-[#c7a96d]',
  outline: 'h-12 rounded-[6px] border border-evergreen/30 px-6 text-[15px] text-evergreen hover:border-evergreen hover:bg-evergreen/5',
  'outline-light': 'h-12 rounded-[6px] border border-ivory/30 px-6 text-[15px] text-ivory hover:border-ivory hover:bg-ivory/5',
  link: 'group text-[14px] text-evergreen underline-offset-4 hover:underline',
  'link-light': 'group text-[14px] text-ivory underline-offset-4 hover:underline',
}

export function Button({
  variant = 'primary',
  arrow,
  className = '',
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; arrow?: boolean }) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" strokeWidth={1.75} />}
    </button>
  )
}

export function Label({ children, tone = 'dark', className = '' }: { children: React.ReactNode; tone?: 'dark' | 'light'; className?: string }) {
  return (
    <p
      className={`flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] ${
        tone === 'dark' ? 'text-brass-ink' : 'text-brass'
      } ${className}`}
    >
      <span className={`h-px w-6 ${tone === 'dark' ? 'bg-brass-ink' : 'bg-brass'}`} />
      {children}
    </p>
  )
};