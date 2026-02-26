'use client';

import { useCallback, useEffect, useState } from 'react';
import type { Release, TrackLinks } from '@/data/releases';
import {
  PLATFORM_LABELS,
  CN_PLATFORM_KEYS,
  EN_PLATFORM_KEYS,
  type Track,
} from '@/data/releases';

function getTrackLinksForLang(track: Track, lang: 'zh' | 'en') {
  const keys = lang === 'zh' ? CN_PLATFORM_KEYS : EN_PLATFORM_KEYS;
  return keys
    .map((key) => {
      const url = track.links[key];
      if (!url) return null;
      const label = PLATFORM_LABELS[key][lang];
      return { key, url, label };
    })
    .filter((x): x is { key: keyof TrackLinks; url: string; label: string } => x !== null);
}

export function TrackLinktree({
  track,
  lang,
}: {
  track: Track;
  lang: 'zh' | 'en';
}) {
  const links = getTrackLinksForLang(track, lang);
  const name = lang === 'zh' ? track.name : (track.nameEn || track.name);

  if (links.length === 0) return null;

  return (
    <div className="rounded-lg border border-omach-border bg-omach-panel p-4">
      <div className="mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-medium text-omach-accent">{name}</span>
        {track.duration && (
          <span className="text-xs text-omach-muted tabular-nums">{track.duration}</span>
        )}
        {track.credits && (
          <span className="text-xs text-omach-muted">
            {lang === 'zh' ? track.credits : (track.creditsEn || track.credits)}
          </span>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {links.map(({ url, label }) => (
          <a
            key={url}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded border border-omach-border bg-black/40 px-3 py-1.5 text-sm text-omach-accent transition hover:border-omach-muted hover:bg-omach-border"
          >
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}
