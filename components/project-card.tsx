import Image from 'next/image';
import { ChevronDown, ExternalLink, FolderGit2, Layers } from 'lucide-react';
import type { Project, ProjectStatus } from '@/types/portfolio';

function getStatusBadgeClass(status: ProjectStatus): string {
  if (status === 'Production') return 'border-prism-border bg-positive text-negative';
  if (status === 'In Progress') return 'border-prism-border bg-negative-muted text-prism-rose-ink';
  return 'border-prism-border-soft bg-negative-subtle/70 text-positive-muted';
}

export function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  const hasDrawer = Boolean(project.architectureOverview || project.takeaways.length > 0);
  const stackLabel = project.status === 'Production' ? 'Production Stack' : 'Planned Stack';
  const hasLinks = Boolean(project.links.github || project.links.liveDemo);

  return (
    <li
      className={`group flex flex-col bg-negative transition-colors hover:bg-negative-subtle/50 ${
        wide ? '' : 'md:row-span-3 md:grid md:grid-rows-subgrid'
      }`}
    >
      <div className={wide ? 'grid items-center lg:grid-cols-12' : ''}>
        {project.previewImage && (
          <div className={wide ? 'p-6 pb-0 sm:p-8 sm:pb-0 lg:col-span-6 lg:py-8 lg:pr-0' : 'p-6 pb-0 sm:p-8 sm:pb-0'}>
            <div className="relative aspect-[5/2] w-full overflow-hidden border border-prism-border bg-positive">
              <Image
                src={project.previewImage}
                alt={`${project.title} overview diagram`}
                width={800}
                height={320}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>
        )}

        <div className={wide ? 'p-6 pt-5 sm:p-8 lg:col-span-6' : 'p-6 pt-5 sm:p-8 sm:pt-6'}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="prism-bevel-sm inline-flex h-6 w-6 items-center justify-center bg-negative-muted text-prism-rose-ink">
                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <time dateTime={project.publishedAt} className="font-mono text-xs text-positive-muted">
                {project.publishedAt}
              </time>
            </div>
            <span className={`prism-bevel-sm border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] ${getStatusBadgeClass(project.status)}`}>
              {project.status}
            </span>
          </div>
          <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-positive-bold">
            {project.title}
          </h3>
          <p className="font-timeless-serif mt-1.5 text-base text-positive">{project.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-positive-muted">{project.overview}</p>
        </div>
      </div>

      <div className="space-y-4 px-6 pb-6 sm:px-8 sm:pb-8">
        {hasLinks ? (
          <div className="flex flex-wrap items-center gap-4 font-mono text-[13px]">
            {project.links.github && (
              <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-prism-link hover:underline">
                <span>Source Code</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
            {project.links.liveDemo && (
              <a href={project.links.liveDemo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-positive-muted hover:text-positive-bold hover:underline">
                <span>Live Demo</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
          </div>
        ) : project.statusNote ? (
          <p className="font-mono text-xs text-positive-muted">{project.statusNote}</p>
        ) : null}

        <div className="space-y-2 border-t border-prism-border-soft pt-4">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-positive-muted">
            {stackLabel}
          </p>
          <ul role="list" className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <li key={`${project.slug}-${tech.name}`} className="border border-prism-border-soft bg-negative-subtle/60 px-2 py-0.5 font-mono text-[11px] text-positive">
                {tech.name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {hasDrawer ? (
        <details className="group/details self-start border-t border-prism-border">
          <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-3.5 font-mono text-xs text-positive transition-colors hover:bg-negative-muted/60 hover:text-prism-rose-ink sm:px-8 [&::-webkit-details-marker]:hidden">
            <span className="inline-flex items-center gap-2">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Architecture &amp; Key Takeaways</span>
            </span>
            <ChevronDown className="h-4 w-4 transition-transform duration-300 group-open/details:rotate-180" aria-hidden="true" />
          </summary>
          <div className="space-y-4 border-t border-prism-border bg-negative-subtle/70 px-6 py-5 text-xs sm:px-8">
            {project.architectureOverview && (
              <div className="space-y-1.5">
                <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-positive-muted">
                  System Architecture
                </span>
                <p className="leading-relaxed text-positive">{project.architectureOverview}</p>
              </div>
            )}
            {project.takeaways.length > 0 && (
              <div className="space-y-2.5">
                <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-positive-muted">
                  Engineering Challenges &amp; Solutions
                </span>
                <div className={wide ? 'grid gap-3 md:grid-cols-3' : 'space-y-2.5'}>
                  {project.takeaways.map((takeaway, idx) => (
                    <div key={idx} className="border border-prism-border-soft bg-negative p-3.5">
                      <p className="leading-relaxed text-positive">
                        <strong className="font-mono text-[11px] uppercase tracking-wider text-positive-bold">Challenge: </strong>
                        {takeaway.challenge}
                      </p>
                      <p className="mt-2 leading-relaxed text-positive-muted">
                        <strong className="font-mono text-[11px] uppercase tracking-wider text-prism-link">Solution: </strong>
                        {takeaway.solution}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </details>
      ) : (
        <div aria-hidden="true" />
      )}
    </li>
  );
}
