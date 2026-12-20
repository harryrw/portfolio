import { Suspense } from 'react';
import type { Metadata } from 'next';
import { getMediaEntries } from '@/lib/data';
import { siteConfig } from '@/data/site';
import { LogsClient } from '@/components/logs-client';

export const metadata: Metadata = {
  title: siteConfig.pages.logs.title,
  description: siteConfig.pages.logs.description,
};

export default function LogsPage() {
  const entries = getMediaEntries();

  return (
    <div>
      <header className="border-b border-prism-border">
        <div className="border-b border-prism-border">
          <div className="prism-rose-slanted inline-flex items-center gap-3 px-4 py-3 pr-12 sm:px-8 sm:pr-16 lg:px-12">
            <span className="font-mono text-xs uppercase tracking-[0.1em]">
              {siteConfig.pages.logs.eyebrow}
            </span>
          </div>
        </div>
        <div className="space-y-3 p-6 sm:px-10 sm:py-10 lg:px-12">
          <h1 className="text-3xl font-semibold tracking-[-0.035em] text-positive-bold sm:text-5xl">
            {siteConfig.pages.logs.heading}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-positive-muted">
            {siteConfig.pages.logs.description}
          </p>
        </div>
      </header>

      <div className="prism-striped-spacer border-b border-prism-border" aria-hidden="true" />

      <section aria-label="Consumptions archive">
        <Suspense
          fallback={
            <div className="h-64 animate-pulse bg-negative-subtle/60" />
          }
        >
          <LogsClient initialEntries={entries} />
        </Suspense>
      </section>
    </div>
  );
}
