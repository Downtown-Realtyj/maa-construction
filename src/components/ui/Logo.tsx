import Image from 'next/image';
import Link from 'next/link';

export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const text = tone === 'dark' ? 'text-evergreen' : 'text-ivory'
  return (
    <Link
      href="/"
      aria-label="Maa Construction — home"
      className={`flex shrink-0 items-center gap-2.5 ${text}`}
    >
        <Image
          src="/logo.png"
          alt="maa construction logo"
          width={809}
          height={894}
          draggable={false}
          className={`h-12 w-12 shrink-0 object-contain ${tone === 'dark' ? 'mix-blend-multiply' : ''}`}
        />
        <span className="flex flex-col items-start leading-none">
          <span className="font-display text-[17px] font-bold tracking-tight">Maa Construction</span>
          <span className={`mt-1 text-[10px] font-medium uppercase tracking-[0.18em] ${tone === 'dark' ? 'text-muted' : 'text-stone/70'}`}>
            Est. 2006
          </span>
        </span>
    </Link>
  );
};