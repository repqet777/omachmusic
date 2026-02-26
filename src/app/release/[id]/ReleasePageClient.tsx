'use client';

import { useRouter, usePathname } from 'next/navigation';

type ReleasePageClientProps = {
  lang: 'zh' | 'en';
  children: React.ReactNode;
};

export function ReleasePageClient({ lang, children }: ReleasePageClientProps) {
  const router = useRouter();
  const pathname = usePathname();

  const toggleLang = () => {
    const next = lang === 'zh' ? 'en' : 'zh';
    router.push(`${pathname}?lang=${next}`);
  };

  return (
    <>
      <div className="fixed top-4 right-4 z-[9998]">
        <button
          type="button"
          onClick={toggleLang}
          className="rounded border border-omach-border bg-omach-panel px-2 py-1 text-xs text-omach-muted transition hover:text-omach-accent"
        >
          {lang === 'zh' ? 'EN' : '中文'}
        </button>
      </div>
      {children}
    </>
  );
}
