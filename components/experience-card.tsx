import { Calendar } from 'lucide-react';
import type { WorkExperience } from '@/data/resume';

export function ExperienceCard({ job }: { job: WorkExperience }) {
  return (
    <div className="bg-negative p-6 transition-colors hover:bg-negative-subtle/40 sm:px-10 sm:py-8 lg:px-12">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
        <h3 className="text-xl font-semibold tracking-[-0.02em] text-positive-bold">
          {job.role}
        </h3>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-positive-muted">
          <Calendar className="h-3.5 w-3.5 text-positive" aria-hidden="true" />
          <span>{job.period}</span>
        </span>
      </div>
      <p className="font-timeless-serif mt-1 text-base italic text-positive">
        {job.company}
      </p>
      <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-positive-muted">
        {job.highlights.map((item, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 bg-positive"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
