'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

function calculateEarthSunDistanceKm(timeMs: number): number {
  const jd = timeMs / 86400000 + 2440587.5;
  const d = jd - 2451545.0;
  const g = (357.529 + 0.98560028 * d) % 360;
  const gRad = (g * Math.PI) / 180;
  const rAU = 1.00014 - 0.01671 * Math.cos(gRad) - 0.00014 * Math.cos(2 * gRad);
  return rAU * 149597870.7;
}

function calculateEarthMoonDistanceKm(timeMs: number): number {
  const jd = timeMs / 86400000 + 2440587.5;
  const t = (jd - 2451545.0) / 36525;
  const toRad = Math.PI / 180;
  const d = ((297.8501921 + 445267.1114034 * t) % 360) * toRad;
  const m = ((357.5291092 + 35999.0502909 * t) % 360) * toRad;
  const mp = ((134.9633964 + 477198.8675055 * t) % 360) * toRad;

  let dist = 385000.56;
  dist -= 20905.355 * Math.cos(mp);
  dist -= 3699.111 * Math.cos(2 * d - mp);
  dist -= 2955.968 * Math.cos(2 * d);
  dist -= 569.925 * Math.cos(2 * mp);
  dist += 246.158 * Math.cos(2 * d - 2 * mp);
  dist -= 204.586 * Math.cos(2 * d - m - mp);
  dist -= 170.733 * Math.cos(2 * d + mp);
  dist -= 152.138 * Math.cos(2 * d - m);
  dist += 129.62 * Math.cos(mp - m);
  dist += 108.743 * Math.cos(2 * d - m + mp);
  return dist;
}

interface CelestialSnapshot {
  sunKm: number;
  moonKm: number;
}

const SSR_SNAPSHOT: CelestialSnapshot = {
  sunKm: 149597870.7,
  moonKm: 384400,
};

let currentSnapshot: CelestialSnapshot = SSR_SNAPSHOT;
const subscribers = new Set<() => void>();
let orbitalTimer: ReturnType<typeof setInterval> | null = null;

function subscribe(callback: () => void) {
  subscribers.add(callback);
  if (subscribers.size === 1) {
    const update = () => {
      const now = Date.now();
      currentSnapshot = {
        sunKm: calculateEarthSunDistanceKm(now),
        moonKm: calculateEarthMoonDistanceKm(now),
      };
      subscribers.forEach((cb) => cb());
    };
    update();
    orbitalTimer = setInterval(update, 1000);
  }
  return () => {
    subscribers.delete(callback);
    if (subscribers.size === 0 && orbitalTimer) {
      clearInterval(orbitalTimer);
      orbitalTimer = null;
    }
  };
}

export function SolarDistance({
  className,
  isMobile,
}: {
  className?: string;
  isMobile?: boolean;
}) {
  const { sunKm, moonKm } = useSyncExternalStore(
    subscribe,
    () => currentSnapshot,
    () => SSR_SNAPSHOT
  );

  const formattedSunKm = Math.round(sunKm).toLocaleString();
  const currentAU = (sunKm / 149597870.7).toFixed(4);
  const formattedMoonKm = Math.round(moonKm).toLocaleString();

  const mobile = isMobile ?? Boolean(className);
  const sunDisplayClass = mobile
    ? 'inline-flex dark:hidden'
    : 'hidden sm:inline-flex dark:hidden';
  const moonDisplayClass = mobile
    ? 'hidden dark:inline-flex'
    : 'hidden dark:sm:inline-flex';

  return (
    <>
      <div
        aria-label={`Live distance from Earth to the Sun: ${formattedSunKm} km (${currentAU} AU)`}
        title={`Live Earth-Sun Distance: ${formattedSunKm} km (${currentAU} AU)`}
        className={`prism-bevel-sm items-center gap-1.5 border border-prism-border bg-negative-subtle/60 px-2.5 py-1.5 font-mono text-xs transition-colors ${sunDisplayClass}`}
      >
        <Sun className="h-3.5 w-3.5 shrink-0 text-positive" aria-hidden="true" />
        <span className="font-medium text-positive-bold">{formattedSunKm} km</span>
        <span className="text-[10px] uppercase tracking-wider text-positive-muted">
          from Sun
        </span>
      </div>

      <div
        aria-label={`Live distance from Earth to the Moon: ${formattedMoonKm} km`}
        title={`Live Earth-Moon Distance: ${formattedMoonKm} km`}
        className={`prism-bevel-sm items-center gap-1.5 border border-prism-border bg-negative-subtle/80 px-2.5 py-1.5 font-mono text-xs transition-colors ${moonDisplayClass}`}
      >
        <Moon className="h-3.5 w-3.5 shrink-0 text-positive" aria-hidden="true" />
        <span className="font-medium text-positive-bold">{formattedMoonKm} km</span>
        <span className="text-[10px] uppercase tracking-wider text-positive-muted">
          from Moon
        </span>
      </div>
    </>
  );
}
