import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '카드뉴스 자동 생성기',
  description: 'AI가 논문/텍스트를 인스타그램 카드뉴스로 자동 변환합니다',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="bg-gray-950 min-h-screen text-white">{children}</body>
    </html>
  );
}
