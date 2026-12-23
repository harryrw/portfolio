'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { ThemeToggle } from '@/components/theme-toggle';
import { NavToucan } from '@/components/nav-toucan';
import { SolarDistance } from '@/components/solar-distance';

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-prism-border bg-negative/95 backdrop-blur-xs transition-colors">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between border-x border-prism-border px-4 sm:px-8 lg:px-12">
        <NavToucan />

        <nav aria-label={siteConfig.navAriaLabel} className="hidden md:block">
          <ul className="flex items-center gap-6">
            {siteConfig.navItems.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href} className="relative flex flex-col items-center">
                  <Link
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`inline-flex min-h-9 items-center whitespace-nowrap font-mono text-[13px] tracking-tight transition-colors ${
                      isActive
                        ? 'font-medium text-positive-bold'
                        : 'text-positive-muted hover:text-positive-bold'
                    }`}
                  >
                    {item.label}
                  </Link>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="prism-nav-triangle absolute -bottom-1.5"
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <SolarDistance />
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={
              mobileMenuOpen
                ? siteConfig.mobileMenuCloseLabel
                : siteConfig.mobileMenuOpenLabel
            }
            className="prism-bevel-sm inline-flex min-h-9 min-w-9 cursor-pointer items-center justify-center border border-prism-border bg-transparent p-2 text-positive hover:bg-negative-muted hover:text-prism-rose-ink md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label={siteConfig.navAriaLabel}
          className="border-t border-prism-border bg-negative md:hidden"
        >
          <div className="mx-auto max-w-7xl border-x border-prism-border px-4 py-4 sm:px-8">
            <ul className="divide-y divide-prism-border-soft">
              {siteConfig.navItems.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex min-h-11 items-center justify-between py-2 font-mono text-sm transition-colors ${
                        isActive
                          ? 'font-medium text-positive-bold'
                          : 'text-positive-muted hover:text-positive-bold'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 bg-positive"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 flex items-center justify-between border-t border-prism-border pt-4">
              <span className="font-mono text-xs text-positive-muted">
                <span className="dark:hidden">Distance from Sun</span>
                <span className="hidden dark:inline">Distance from Moon</span>
              </span>
              <SolarDistance isMobile />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
