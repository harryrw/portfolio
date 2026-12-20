import Link from 'next/link';
import { Heart } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { resumeData } from '@/data/resume';

export function Footer() {
  return (
    <footer className="border-t border-prism-border bg-negative transition-colors">
      <div className="mx-auto max-w-7xl border-x border-prism-border px-4 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-6">
            <p className="text-xl font-semibold tracking-[-0.025em] text-positive-bold">
              {siteConfig.title}
            </p>
            <p className="max-w-md text-sm leading-relaxed text-positive-muted">
              {siteConfig.description}
            </p>
            <p className="inline-flex items-center gap-1.5 pt-2 font-mono text-xs text-positive-muted">
              <span>Built with</span>
              <Heart
                className="h-3.5 w-3.5 fill-positive text-positive"
                aria-hidden="true"
              />
              <span>love · Set in Timeless Type</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-6 md:justify-items-end">
            <div className="space-y-3">
              <h2 className="text-base font-semibold tracking-[-0.015em] text-positive-bold">
                Navigate
              </h2>
              <ul className="space-y-2 font-mono text-[13px]">
                {siteConfig.navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-positive-muted transition-colors hover:text-prism-link hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-base font-semibold tracking-[-0.015em] text-positive-bold">
                Connect
              </h2>
              <ul className="space-y-2 font-mono text-[13px]">
                <li>
                  <a
                    href={resumeData.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-positive-muted transition-colors hover:text-prism-link hover:underline"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={resumeData.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-positive-muted transition-colors hover:text-prism-link hover:underline"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${resumeData.contact.email}`}
                    className="text-positive-muted transition-colors hover:text-prism-link hover:underline"
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
