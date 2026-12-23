import { Briefcase, Code2, Download, ExternalLink, GraduationCap, Mail, MapPin } from 'lucide-react';
import { resumeData } from '@/data/resume';
import { siteConfig } from '@/data/site';
import { ExperienceCard } from '@/components/experience-card';

export function ResumeView() {
  return (
    <article className="animate-fade-up delay-75">
      <section className="border-b border-prism-border">
        <div className="border-b border-prism-border">
          <div className="prism-rose-slanted inline-flex items-center gap-3 px-4 py-3 pr-12 sm:px-8 sm:pr-16 lg:px-12">
            <span className="font-mono text-xs uppercase tracking-[0.1em]">
              {siteConfig.pages.about.eyebrow}
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-12">
          <div className="min-w-0 space-y-4 p-6 sm:p-10 lg:col-span-8 lg:px-12">
            <h1 className="text-3xl font-semibold tracking-[-0.035em] text-positive-bold sm:text-5xl">
              {resumeData.fullName}
            </h1>
            <p className="flex items-center gap-2 font-mono text-xs text-positive-muted">
              <MapPin className="h-3.5 w-3.5 text-positive" aria-hidden="true" />
              <span>Melbourne, Victoria, Australia</span>
            </p>
            <p className="max-w-2xl text-base leading-relaxed text-positive-muted">
              {resumeData.summary}
            </p>
          </div>

          <div className="flex min-w-0 flex-col justify-center gap-3 border-t border-prism-border bg-negative-subtle/40 p-6 sm:p-10 lg:col-span-4 lg:border-t-0 lg:border-l">
            <a
              href={resumeData.contact.pdfDownloadUrl}
              download="Harry_Rogers_Woollett_Resume.pdf"
              className="prism-btn w-full !py-3 !text-xs"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{siteConfig.pages.about.downloadResumeLabel}</span>
            </a>
            <a
              href={`mailto:${resumeData.contact.email}`}
              className="prism-btn-outline w-full !py-2.5 !text-xs"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="truncate">{resumeData.contact.email}</span>
            </a>
            <div className="grid grid-cols-2 gap-2.5 pt-1 font-mono text-xs">
              <a
                href={resumeData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="prism-bevel-sm inline-flex items-center justify-center gap-1.5 border border-prism-border px-3 py-2 text-positive hover:bg-negative-muted hover:text-prism-rose-ink"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3 opacity-75" aria-hidden="true" />
              </a>
              <a
                href={resumeData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="prism-bevel-sm inline-flex items-center justify-center gap-1.5 border border-prism-border px-3 py-2 text-positive hover:bg-negative-muted hover:text-prism-rose-ink"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 opacity-75" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="prism-striped-spacer border-b border-prism-border" aria-hidden="true" />

      <section className="border-b border-prism-border" aria-label="Work experience">
        <div className="flex items-center gap-3 border-b border-prism-border px-6 py-5 sm:px-10 lg:px-12">
          <span className="prism-bevel-sm inline-flex h-8 w-8 items-center justify-center bg-negative-muted text-prism-rose-ink">
            <Briefcase className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-positive-bold">
            {siteConfig.pages.about.experienceTitle}
          </h2>
        </div>
        <div className="divide-y divide-prism-border">
          {resumeData.experience.map((job) => (
            <ExperienceCard key={`${job.company}-${job.role}`} job={job} />
          ))}
        </div>
      </section>

      <section className="border-b border-prism-border" aria-label="Education background">
        <div className="flex items-center gap-3 border-b border-prism-border px-6 py-5 sm:px-10 lg:px-12">
          <span className="prism-bevel-sm inline-flex h-8 w-8 items-center justify-center bg-negative-muted text-prism-rose-ink">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-positive-bold">
            {siteConfig.pages.about.educationTitle}
          </h2>
        </div>
        <div className="grid divide-y divide-prism-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {resumeData.education.map((edu) => (
            <div key={edu.degree} className="p-6 sm:px-10 sm:py-8 lg:px-12">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold tracking-[-0.015em] text-positive-bold">
                  {edu.degree}
                </h3>
                <span className="shrink-0 font-mono text-xs text-positive-muted">
                  {edu.year}
                </span>
              </div>
              <p className="font-timeless-serif mt-1.5 text-base italic text-positive-muted">
                {edu.institution}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Skills and technologies">
        <div className="flex items-center gap-3 border-b border-prism-border px-6 py-5 sm:px-10 lg:px-12">
          <span className="prism-bevel-sm inline-flex h-8 w-8 items-center justify-center bg-negative-muted text-prism-rose-ink">
            <Code2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-positive-bold">
            {siteConfig.pages.about.skillsTitle}
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 [&>div]:border-b [&>div]:border-prism-border sm:[&>div:nth-child(odd)]:border-r lg:[&>div:not(:last-child)]:border-r lg:[&>div]:border-b-0 sm:[&>div:nth-last-child(-n+2)]:border-b-0 [&>div:last-child]:border-b-0">
          {resumeData.skills.map((category) => (
            <div key={category.title} className="p-6 sm:p-8">
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-positive-bold">
                {category.title}
              </h3>
              <ul role="list" className="mt-4 flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="border border-prism-border-soft bg-negative-subtle/60 px-2.5 py-1 font-mono text-xs text-positive"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
