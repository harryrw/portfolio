'use client';

import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/data/site';

export function NavToucan() {
  return (
    <Link
      href="/"
      aria-label="Home"
      className="group inline-flex items-center gap-2.5 transition-opacity hover:opacity-90"
    >
      <div className="prism-bevel-sm relative flex h-9 w-9 items-center justify-center overflow-hidden border border-prism-border bg-negative-muted transition-colors group-hover:bg-positive">
        <Image
          src="/images/toucan-clean.png"
          alt="Toucan logo"
          width={34}
          height={34}
          className="relative h-7 w-7 object-contain transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <span className="hidden font-sans text-base font-semibold tracking-[-0.03em] text-positive-bold sm:inline">
        {siteConfig.name}
      </span>
    </Link>
  );
}
