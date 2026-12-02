'use client';
import { useState, useMemo } from 'react';
import Image from 'next/image';
import {
  PLAYSTORE_APPS,
  PLAYSTORE_DEV_URL,
  type PlayStoreCategory,
} from '@/data';

const CATEGORIES: PlayStoreCategory[] = [
  'All',
  'Enterprise',
  'Utility & Education',
  'Games',
];

const MobileApps = () => {
  const [selectedCategory, setSelectedCategory] = useState<PlayStoreCategory>('All');

  const filteredApps = useMemo(() => {
    if (selectedCategory === 'All') return PLAYSTORE_APPS;
    return PLAYSTORE_APPS.filter((app) => app.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="px-6 md:px-14 py-24 md:py-32">
      <div className="max-w-5xl mx-auto">
        <header
          className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6"
          data-aos="fade-up"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-50">
              Published Mobile Apps
            </h2>
            <p className="mt-2 text-sm text-zinc-400 max-w-[56ch]">
              Enterprise production apps handled in my company alongside 10 personal Android
              applications published on the Google Play Store.
            </p>
          </div>

          <a
            href={PLAYSTORE_DEV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-200 transition-all duration-200 hover:border-white/25 hover:bg-white/[0.07] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 self-start md:self-auto shrink-0"
          >
            <span>Google Play Developer Profile</span>
            <span aria-hidden="true">↗</span>
          </a>
        </header>

        {/* Interactive Category Tabs */}
        <div
          className="mb-8 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter Google Play apps by category"
          data-aos="fade-up"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            const count =
              category === 'All'
                ? PLAYSTORE_APPS.length
                : PLAYSTORE_APPS.filter((app) => app.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  isActive
                    ? 'bg-zinc-100 text-zinc-950 hover:bg-sky-400'
                    : 'border border-white/10 bg-white/[0.02] text-zinc-400 hover:text-white hover:bg-white/10 hover:border-white/25'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? 'text-zinc-600' : 'text-zinc-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Apps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredApps.map((app, index) => {
            const isEnterprise = app.category === 'Enterprise';
            return (
              <a
                key={app.packageId}
                href={app.playUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-aos="fade-up"
                data-aos-delay={index * 40}
                className={`group flex items-start gap-4 rounded-2xl border p-4 transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  isEnterprise
                    ? 'border-sky-400/25 bg-white/[0.035] hover:border-sky-400/50 hover:bg-white/[0.06]'
                    : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.045]'
                }`}
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-sm">
                  <Image
                    src={app.iconUrl}
                    alt={`${app.name} app icon`}
                    fill
                    sizes="56px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-semibold text-zinc-100 group-hover:text-white transition-colors truncate">
                      {app.name}
                    </h3>
                    <span
                      className="text-xs text-zinc-500 group-hover:text-sky-400 transition-colors shrink-0"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </div>

                  <div className="mt-0.5 flex flex-wrap items-center gap-2">
                    <p className="font-mono text-[11px] text-sky-400">{app.genre}</p>
                    {app.badge && (
                      <span className="rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                        {app.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-2">
                    {app.description}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MobileApps;
