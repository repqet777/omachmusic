import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Omach 欧玛奇 | 音乐文化厂牌',
  description: 'Friction + Collision = New Art · 摩擦＋碰撞＝新的艺术',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-omach-black text-omach-accent font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
