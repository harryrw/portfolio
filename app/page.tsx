import Link from 'next/link';
import { ArrowRight, Disc3, Layers } from 'lucide-react';
import { getFeaturedProjects, getMediaEntries } from '@/lib/data';
import { siteConfig } from '@/data/site';
import { ProjectCard } from '@/components/project-card';
import { MediaCard } from '@/components/media-card';
import { DynamicAvatar } from '@/components/dynamic-avatar';

export default function HomePage() {
  const projects = getFeaturedProjects();
  const productionProjects = projects.filter((p) => p.status === 'Production');
  const upcomingProjects = projects.filter((p) => p.status !== 'Production');
  const allMedia = getMediaEntries();

  const latestWatch = allMedia.find((m) => m.category === 'watching');
  const latestPlay = allMedia.find((m) => m.category === 'playing');
  const latestRead = allMedia.find((m) => m.category === 'reading');
  const latestListen = allMedia.find((m) => m.category === 'listening');

  const fourConsumptions = [latestWatch, latestPlay, latestRead, latestListen].filter(
    (e): e is NonNullable<typeof e> => Boolean(e)
  );

  const heroStats = [
    { icon: Layers, value: `${projects.length} Featured`, label: 'Productions' },
    { icon: Disc3, value: `${allMedia.length} Logged`, label: 'Consumptions' },
  ];

  return (
    <div>
      {/* PrismML Signature Rose Eyebrow Strip */}
      <div className="border-b border-prism-border">
        <div className="prism-rose-slanted inline-flex max-w-full flex-wrap items-center gap-2.5 px-4 py-3.5 pr-10 sm:gap-3 sm:px-8 sm:pr-16 lg:px-12">
          <span className="rounded-full bg-positive px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-negative">
            Index
          </span>
          <span className="font-mono text-xs tracking-tight sm:text-sm">
            {siteConfig.hero.eyebrow}
          </span>
        </div>
      </div>

      {/* PrismML 2-Column Architectural Hero Grid */}
      <section className="animate-fade-up grid border-b border-prism-border lg:grid-cols-12">
        <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
          <div className="border-b border-prism-border p-6 sm:p-10 lg:px-12 lg:py-16">
            <h1 className="text-[clamp(1.85rem,1.25rem+2.8vw,3.5rem)] font-semibold leading-[1.03] tracking-[-0.045em] text-positive-bold">
              {siteConfig.hero.heading}
            </h1>
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link href={siteConfig.hero.primaryCta.href} className="prism-btn">
                <span>{siteConfig.hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href={siteConfig.hero.secondaryCta.href} className="prism-btn-outline">
                <span>{siteConfig.hero.secondaryCta.label}</span>
              </Link>
            </div>
          </div>

          <div className="grid divide-y divide-prism-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {heroStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="flex items-center gap-3 px-6 py-5 sm:px-7">
                  <span className="prism-bevel-sm inline-flex h-9 w-8 shrink-0 items-center justify-center bg-negative-muted text-prism-rose-ink">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="font-mono text-xs leading-tight">
                    <p className="font-medium text-positive-bold">{stat.value}</p>
                    <p className="mt-0.5 text-positive-muted">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-5 border-t border-prism-border bg-negative-subtle/40 p-8 sm:p-12 lg:col-span-5 lg:border-t-0 lg:border-l">
          <DynamicAvatar />
          <p className="text-center font-mono text-xs text-positive-muted">
            Click portrait to cycle solar landscape
          </p>
        </div>
      </section>

      <div className="prism-striped-spacer border-b border-prism-border" aria-hidden="true" />

      {/* Featured Productions Section */}
      <section className="animate-fade-up delay-150 border-b border-prism-border">
        <div className="flex flex-col justify-between gap-3 border-b border-prism-border p-6 sm:flex-row sm:items-end sm:px-10 sm:py-8 lg:px-12">
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-positive-bold sm:text-3xl">
              {siteConfig.sections.projectsHeading}
            </h2>
            <p className="font-timeless-serif mt-1 text-base italic text-positive-muted">
              {siteConfig.sections.projectsSubheading}
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-[13px] text-prism-link transition-opacity hover:underline"
          >
            <span>{siteConfig.sections.viewAllProjectsLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {productionProjects.length > 0 && (
          <ul role="list" className="divide-y divide-prism-border border-b border-prism-border">
            {productionProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} wide />
            ))}
          </ul>
        )}

        {upcomingProjects.length > 0 && (
          <ul role="list" className="grid divide-y divide-prism-border md:grid-cols-2 md:divide-x md:divide-y-0">
            {upcomingProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </ul>
        )}
      </section>

      <div className="prism-striped-spacer border-b border-prism-border" aria-hidden="true" />

      {/* Recent Consumptions 2x2 Architectural Grid */}
      <section className="animate-fade-up delay-225">
        <div className="flex flex-col justify-between gap-3 border-b border-prism-border p-6 sm:flex-row sm:items-end sm:px-10 sm:py-8 lg:px-12">
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-positive-bold sm:text-3xl">
              {siteConfig.sections.logsHeading}
            </h2>
            <p className="font-timeless-serif mt-1 text-base italic text-positive-muted">
              {siteConfig.sections.logsSubheading}
            </p>
          </div>
          <Link
            href="/logs"
            className="inline-flex items-center gap-1.5 font-mono text-[13px] text-prism-link transition-opacity hover:underline"
          >
            <span>{siteConfig.sections.viewAllLogsLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <ul
          role="list"
          className="grid sm:grid-cols-2 [&>li]:border-b [&>li]:border-prism-border sm:[&>li:nth-child(odd)]:border-r sm:[&>li:nth-last-child(-n+2)]:border-b-0 [&>li:last-child]:border-b-0"
        >
          {fourConsumptions.map((entry) => (
            <MediaCard key={entry.id} entry={entry} />
          ))}
        </ul>
      </section>
    </div>
  );
}
