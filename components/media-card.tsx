import Image from 'next/image';
import { BookOpen, Disc3, ExternalLink, Film, Gamepad2, Play, Star, StarHalf } from 'lucide-react';
import type { MediaEntry } from '@/types/portfolio';

const CATEGORY_ICONS = {
  watching: Film,
  playing: Gamepad2,
  listening: Disc3,
  reading: BookOpen,
} as const;

function getMediaSubtitle(entry: MediaEntry): string {
  if (entry.category === 'watching') return `${entry.format} · ${entry.director} (${entry.releaseYear})`;
  if (entry.category === 'playing') return `${entry.platform} · ${entry.developer} · ${entry.status}`;
  if (entry.category === 'listening') return `${entry.format} · ${entry.artist} (${entry.releaseYear})`;
  return `${entry.format} · ${entry.author} (${entry.releaseYear})`;
}

function StarRating({ rating }: { rating: MediaEntry['rating'] }) {
  const full = Math.floor(rating);
  const hasHalf = rating % 1 !== 0;
  const empty = 5 - full - (hasHalf ? 1 : 0);

  return (
    <span
      className="inline-flex items-center gap-1.5 border border-prism-border bg-positive px-2 py-0.5 font-mono text-xs text-negative"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: full }).map((_, i) => (
          <Star key={`f-${i}`} className="h-3 w-3 fill-current" />
        ))}
        {hasHalf && (
          <span className="relative inline-block h-3 w-3">
            <Star className="absolute inset-0 h-3 w-3 fill-transparent opacity-40" />
            <StarHalf className="absolute inset-0 h-3 w-3 fill-current" />
          </span>
        )}
        {Array.from({ length: empty }).map((_, i) => (
          <Star key={`e-${i}`} className="h-3 w-3 fill-transparent opacity-40" />
        ))}
      </span>
      <span>{rating}/5</span>
    </span>
  );
}

export function MediaCard({ entry }: { entry: MediaEntry }) {
  const CategoryIcon = CATEGORY_ICONS[entry.category];
  const actionUrl = entry.goodreadsUrl ?? entry.youtubeUrl;
  const actionLabel = entry.goodreadsUrl
    ? (entry.goodreadsLabel ?? 'View on Goodreads')
    : (entry.youtubeLabel ?? 'Watch on YouTube');

  return (
    <li className="group flex flex-col justify-between bg-negative transition-colors hover:bg-negative-subtle/50">
      <div>
        {entry.coverImage && (
          <div className="relative aspect-video w-full overflow-hidden border-b border-prism-border bg-positive">
            <Image
              src={entry.coverImage}
              alt={`${entry.title} iconic frame`}
              width={640}
              height={360}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 border border-prism-border bg-negative px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-positive">
                <CategoryIcon className="h-3 w-3" aria-hidden="true" />
                <span>{entry.category}</span>
              </span>
              <StarRating rating={entry.rating} />
            </div>
          </div>
        )}

        <div className="p-6 sm:p-7">
          <h3 className="text-xl font-semibold tracking-[-0.015em] text-positive-bold">
            {entry.title}
          </h3>
          <p className="mt-1 font-mono text-xs text-positive-muted">
            {getMediaSubtitle(entry)}
          </p>

          {entry.category === 'listening' && entry.standoutTrack && (
            <div className="prism-bevel-sm mt-3.5 inline-flex items-center gap-2 border border-prism-border bg-negative-muted px-3 py-1 font-mono text-xs text-prism-rose-ink">
              <Disc3
                className="h-3.5 w-3.5 motion-safe:animate-spin [animation-duration:3s]"
                aria-hidden="true"
              />
              <span>
                <span className="opacity-75">Standout:</span>{' '}
                <strong className="font-medium">{entry.standoutTrack}</strong>
              </span>
            </div>
          )}

          {entry.reviewTitle && (
            <p className="font-timeless-serif mt-3.5 text-base font-medium text-positive-bold">
              {entry.reviewTitle}
            </p>
          )}
          <p className="mt-1.5 text-sm leading-relaxed text-positive-muted">
            {entry.reviewBody}
          </p>
        </div>
      </div>

      <div className="space-y-4 px-6 pb-6 sm:px-7 sm:pb-7">
        {actionUrl && (
          <a
            href={actionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="prism-btn-outline w-full !py-2.5 !text-xs"
          >
            {entry.goodreadsUrl ? (
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            )}
            <span>{actionLabel}</span>
            <ExternalLink className="h-3 w-3 opacity-75" aria-hidden="true" />
          </a>
        )}

        <ul
          role="list"
          className="flex flex-wrap gap-1.5 border-t border-prism-border-soft pt-3.5"
        >
          {entry.tags.map((tag) => (
            <li
              key={`${entry.id}-${tag}`}
              className="border border-prism-border-soft px-2 py-0.5 font-mono text-[11px] text-positive-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
