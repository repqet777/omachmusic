import Link from 'next/link';
import { RELEASES } from '@/data/releases';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-omach-black text-omach-accent">
      <header className="border-b border-omach-border bg-omach-panel/80">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <span className="font-semibold tracking-wide">Omach 欧玛奇</span>
          <nav className="flex gap-4 text-sm text-omach-muted">
            <Link href="/" className="hover:text-omach-accent">首页</Link>
            <Link href="#music" className="hover:text-omach-accent">最新发行</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12">
        <section className="mb-12 text-center">
          <p className="text-omach-muted">Friction + Collision = New Art</p>
          <p className="mt-1 text-lg">摩擦＋碰撞＝新的艺术</p>
        </section>

        <section id="music" className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">最新发行</h2>
          <p className="text-sm text-omach-muted">点击作品进入试听页 · 每首歌提供全平台链接与底部播放器</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {RELEASES.map((r) => (
              <Link
                key={r.id}
                href={`/release/${r.id}`}
                className="group flex gap-4 rounded-lg border border-omach-border bg-omach-panel p-4 transition hover:border-omach-muted"
              >
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded border border-omach-border bg-black">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.cover} alt="" className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-omach-accent group-hover:underline">
                    {r.titleZh || r.title}
                  </p>
                  <p className="text-sm text-omach-muted">{r.artist} · {r.meta}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
