import type { Metadata } from 'next';
import { getProjects } from '@/lib/data';
import { siteConfig } from '@/data/site';
import { ProjectCard } from '@/components/project-card';

export const metadata: Metadata = {
  title: siteConfig.pages.projects.title,
  description: siteConfig.pages.projects.description,
};

export default function ProjectsPage() {
  const projects = getProjects();
  const productionProjects = projects.filter((p) => p.status === 'Production');
  const upcomingProjects = projects.filter((p) => p.status !== 'Production');

  return (
    <div>
      <header className="border-b border-prism-border">
        <div className="border-b border-prism-border">
          <div className="prism-rose-slanted inline-flex items-center gap-3 px-4 py-3 pr-12 sm:px-8 sm:pr-16 lg:px-12">
            <span className="font-mono text-xs uppercase tracking-[0.1em]">
              {siteConfig.pages.projects.eyebrow}
            </span>
          </div>
        </div>
        <div className="space-y-3 p-6 sm:px-10 sm:py-10 lg:px-12">
          <h1 className="text-3xl font-semibold tracking-[-0.035em] text-positive-bold sm:text-5xl">
            {siteConfig.pages.projects.heading}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-positive-muted">
            {siteConfig.pages.projects.description}
          </p>
        </div>
      </header>

      <div className="prism-striped-spacer border-b border-prism-border" aria-hidden="true" />

      {productionProjects.length > 0 && (
        <section aria-label="Enterprise production case studies" className="border-b border-prism-border">
          <ul role="list" className="divide-y divide-prism-border">
            {productionProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} wide />
            ))}
          </ul>
        </section>
      )}

      {upcomingProjects.length > 0 && (
        <>
          <div className="prism-striped-spacer border-b border-prism-border" aria-hidden="true" />
          <section aria-label="In-progress and concept projects">
            <div className="border-b border-prism-border px-6 py-4 sm:px-10 lg:px-12">
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-positive-muted">
                In Progress &amp; Upcoming Concepts
              </p>
            </div>
            <ul
              role="list"
              className="grid md:grid-cols-2 [&>li]:border-b [&>li]:border-prism-border md:[&>li:nth-child(odd)]:border-r md:[&>li:nth-last-child(-n+2)]:border-b-0 [&>li:last-child]:border-b-0"
            >
              {upcomingProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}
