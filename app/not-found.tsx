import Link from 'next/link';
import { Compass, Home } from 'lucide-react';
import { siteConfig } from '@/data/site';

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center px-6 py-16 text-center">
      <div className="max-w-lg space-y-6 border border-prism-border bg-negative-subtle/40 p-8 sm:p-12">
        <div className="prism-bevel-sm inline-flex items-center gap-2 border border-prism-border bg-negative-muted px-3 py-1 font-mono text-xs text-prism-rose-ink">
          <Compass
            className="h-3.5 w-3.5 motion-safe:animate-spin"
            aria-hidden="true"
            style={{ animationDuration: '6s' }}
          />
          <span>Error 404 · Coordinate Lost</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-4xl font-semibold tracking-[-0.04em] text-positive-bold sm:text-5xl">
            Lost in the Orbit
          </h1>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-positive-muted">
            The page you are looking for has either drifted out of communication range or
            never existed in this solar system.
          </p>
        </div>

        <div className="pt-2">
          <Link href="/" className="prism-btn">
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Return to {siteConfig.title}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
