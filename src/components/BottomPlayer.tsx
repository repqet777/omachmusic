'use client';

import { useMemo } from 'react';

type BottomPlayerProps = {
  lang: 'zh' | 'en';
  embedCn?: string;
  embedEn?: string;
  releaseTitle: string;
  artistName: string;
};

export function BottomPlayer({
  lang,
  embedCn,
  embedEn,
  releaseTitle,
  artistName,
}: BottomPlayerProps) {
  const embedSrc = useMemo(() => {
    const src = lang === 'zh' ? embedCn : embedEn;
    if (!src) return null;
    return src.startsWith('//') ? `https:${src}` : src;
  }, [lang, embedCn, embedEn]);

  if (!embedSrc) {
    return (
      <footer
        id="global-player"
        className="fixed bottom-0 left-0 right-0 border-t-2 border-omach-border bg-[#050505] px-4 py-3 font-mono"
      >
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium uppercase tracking-wider text-omach-accent">
              {releaseTitle} · {artistName}
            </p>
            <p className="mt-0.5 text-[10px] uppercase tracking-widest text-omach-muted">
              {lang === 'zh' ? '请在网易云 / QQ 音乐等平台试听' : 'Listen on Spotify, Apple Music, etc.'}
            </p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer
      id="global-player"
      className="fixed bottom-0 left-0 right-0 z-[9999] border-t-2 border-omach-border bg-[#050505] font-mono"
    >
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between gap-2 border-b border-omach-border px-3 py-1.5">
          <span className="truncate text-[10px] font-medium uppercase tracking-widest text-omach-muted">
            {releaseTitle} · {artistName}
          </span>
          <span className="text-[9px] uppercase tracking-[0.2em] text-omach-muted">
            {lang === 'zh' ? '试听' : 'Now playing'}
          </span>
        </div>
        <div className="h-[90px] w-full bg-black">
          <iframe
            title={lang === 'zh' ? '网易云播放器' : 'Spotify player'}
            src={embedSrc}
            className="h-full w-full border-0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>
      </div>
    </footer>
  );
}
