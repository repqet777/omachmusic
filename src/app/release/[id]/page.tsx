import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getReleaseById } from '@/data/releases';
import { TrackLinktree } from '@/components/TrackLinktree';
import { CooperationForm } from '@/components/CooperationForm';
import { BottomPlayer } from '@/components/BottomPlayer';
import { ReleasePageClient } from './ReleasePageClient';

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ lang?: string }> };

export default async function ReleasePage({ params, searchParams }: Props) {
  const { id } = await params;
  const { lang: langParam } = await searchParams;
  const releaseId = parseInt(id, 10);
  if (isNaN(releaseId)) notFound();
  const release = getReleaseById(releaseId);
  if (!release) notFound();

  const lang = langParam === 'en' ? 'en' : 'zh';
  const title = lang === 'zh' ? release.titleZh || release.title : release.title;
  const artist = lang === 'zh' ? release.artist : (release.artistEn || release.artist);
  const meta = lang === 'zh' ? release.meta : (release.metaEn || release.meta);
  const description = lang === 'zh' ? release.description : (release.descriptionEn || release.description);

  return (
    <ReleasePageClient lang={lang}>
      <div className="min-h-screen pb-[140px]">
        <header className="border-b border-omach-border bg-omach-panel/80 backdrop-blur">
          <div className="mx-auto max-w-4xl px-4 py-3">
            <Link
              href={`/?lang=${lang}#music`}
              className="inline-flex items-center gap-1 text-sm text-omach-muted transition hover:text-omach-accent"
            >
              ← {lang === 'zh' ? '返回最新发行' : 'Back to releases'}
            </Link>
          </div>
        </header>

        <main className="mx-auto max-w-4xl px-4 py-8">
          <div className="grid gap-8 md:grid-cols-[280px_1fr]">
            <div className="flex flex-col items-start">
              <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-omach-border bg-omach-panel">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={release.cover}
                  alt={title}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs uppercase tracking-wider text-omach-muted">
                {artist} · {meta}
                {release.year ? ` · ${release.year}` : ''}
              </p>
            </div>

            <div className="space-y-8">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-omach-accent md:text-3xl">
                  {title}
                </h1>
                {description && (
                  <div className="mt-4 text-sm leading-relaxed text-omach-muted">
                    {description}
                  </div>
                )}
              </div>

              <section>
                <h2 className="mb-3 text-sm font-medium uppercase tracking-wider text-omach-muted">
                  {lang === 'zh' ? '曲目试听' : 'Tracks'}
                </h2>
                <p className="mb-4 text-xs text-omach-muted">
                  {lang === 'zh'
                    ? '每首歌曲下方为各平台试听链接，点击跳转。'
                    : 'Each track lists streaming links. Click to open.'}
                </p>
                <ul className="space-y-3">
                  {release.tracks.map((track, i) => (
                    <li key={i}>
                      <TrackLinktree track={track} lang={lang} />
                    </li>
                  ))}
                </ul>
              </section>

              <CooperationForm lang={lang} />
            </div>
          </div>
        </main>

        <BottomPlayer
          lang={lang}
          embedCn={release.embedCn}
          embedEn={release.embedEn}
          releaseTitle={title}
          artistName={artist}
        />
      </div>
    </ReleasePageClient>
  );
}
