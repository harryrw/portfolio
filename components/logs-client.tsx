'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { BookOpen, Disc3, Film, Gamepad2, Search, SlidersHorizontal, X } from 'lucide-react';
import type { MediaCategory, MediaEntry } from '@/types/portfolio';
import { siteConfig } from '@/data/site';
import { MediaCard } from '@/components/media-card';

type FilterType = 'all' | MediaCategory;
const VALID_FILTERS: readonly MediaCategory[] = ['watching', 'playing', 'reading', 'listening'];

const FILTER_TABS = [
  { id: 'all' as const, label: siteConfig.pages.logs.allTab, icon: SlidersHorizontal },
  { id: 'watching' as const, label: siteConfig.pages.logs.filmsTab, icon: Film },
  { id: 'playing' as const, label: siteConfig.pages.logs.gamesTab, icon: Gamepad2 },
  { id: 'reading' as const, label: siteConfig.pages.logs.booksTab, icon: BookOpen },
  { id: 'listening' as const, label: siteConfig.pages.logs.musicTab, icon: Disc3 },
] as const;

function getCreator(entry: MediaEntry): string {
  if (entry.category === 'watching') return entry.director;
  if (entry.category === 'playing') return entry.developer;
  if (entry.category === 'listening') return entry.artist;
  return entry.author;
}

export function LogsClient({ initialEntries }: { initialEntries: MediaEntry[] }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const paramCat = searchParams.get('category') as MediaCategory;
  const initialCat: FilterType = VALID_FILTERS.includes(paramCat) ? paramCat : 'all';
  const initialQ = searchParams.get('q') ?? searchParams.get('search') ?? '';

  const [searchQuery, setSearchQuery] = useState(initialQ);
  const [activeFilter, setActiveFilter] = useState<FilterType>(initialCat);

  const updateUrl = useCallback((cat: FilterType, q: string) => {
    const params = new URLSearchParams();
    if (cat !== 'all') params.set('category', cat);
    if (q.trim()) params.set('q', q.trim());
    const str = params.toString();
    window.history.replaceState(null, '', str ? `${pathname}?${str}` : pathname);
  }, [pathname]);

  useEffect(() => {
    const cat = searchParams.get('category') as MediaCategory;
    const q = searchParams.get('q') ?? searchParams.get('search') ?? '';
    setActiveFilter(VALID_FILTERS.includes(cat) ? cat : 'all');
    setSearchQuery(q);
  }, [searchParams]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return initialEntries.filter((e) => {
      if (activeFilter !== 'all' && e.category !== activeFilter) return false;
      if (!q) return true;
      const creator = getCreator(e).toLowerCase();
      const standout = e.category === 'listening' && e.standoutTrack?.toLowerCase().includes(q);
      const review = e.reviewTitle?.toLowerCase().includes(q);
      return e.title.toLowerCase().includes(q) || creator.includes(q) || standout || review || e.tags.some((t) => t.toLowerCase().includes(q));
    });
  }, [initialEntries, searchQuery, activeFilter]);

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-prism-border bg-negative-subtle/40 p-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <search className="relative flex-1 lg:max-w-lg">
          <label htmlFor="log-search-input" className="sr-only">{siteConfig.pages.logs.searchPlaceholder}</label>
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-positive-muted">
            <Search className="h-4 w-4" aria-hidden="true" />
          </div>
          <input
            id="log-search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              updateUrl(activeFilter, e.target.value);
            }}
            placeholder={siteConfig.pages.logs.searchPlaceholder}
            className="prism-input w-full py-2.5 pr-11 pl-10 text-xs placeholder:text-positive-muted focus:bg-negative"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => { setSearchQuery(''); updateUrl(activeFilter, ''); }}
              aria-label="Clear search query"
              className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-3 text-positive-muted hover:text-positive-bold"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </search>

        <div role="radiogroup" aria-label="Filter consumptions by media type" className="flex flex-wrap items-center gap-2">
          {FILTER_TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => {
                  setActiveFilter(tab.id);
                  updateUrl(tab.id, searchQuery);
                }}
                className={`prism-bevel-sm inline-flex cursor-pointer items-center gap-1.5 border px-3 py-2 font-mono text-xs transition-colors ${
                  isSelected
                    ? 'border-prism-border bg-positive text-negative'
                    : 'border-prism-border-soft bg-transparent text-positive-muted hover:border-prism-border hover:bg-negative-muted hover:text-prism-rose-ink'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredEntries.length > 0 ? (
        <ul
          role="list"
          className="grid sm:grid-cols-2 [&>li]:border-b [&>li]:border-prism-border sm:[&>li:nth-child(odd)]:border-r [&>li:last-child]:border-b-0"
        >
          {filteredEntries.map((entry) => <MediaCard key={entry.id} entry={entry} />)}
        </ul>
      ) : (
        <div className="p-16 text-center">
          <p className="font-mono text-sm text-positive-muted">{siteConfig.pages.logs.noResultsMessage}</p>
          <button
            type="button"
            onClick={() => { setSearchQuery(''); setActiveFilter('all'); updateUrl('all', ''); }}
            className="prism-btn-outline mt-5 !py-2 !text-xs"
          >
            Reset search and filters
          </button>
        </div>
      )}
    </div>
  );
}
