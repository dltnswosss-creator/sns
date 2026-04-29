import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "운동 순생님 | 퍼스널 트레이너 이순재",
  description: "1:1 퍼스널 트레이닝 전문가 이순재. 체험 수업 예약 및 PT 문의.",
  keywords: ["퍼스널 트레이너", "PT", "헬스", "1:1 트레이닝", "이순재", "운동 순생님"],
  openGraph: {
    title: "운동 순생님 | 퍼스널 트레이너 이순재",
    description: "1:1 퍼스널 트레이닝 전문가 이순재. 체험 수업 예약 및 PT 문의.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
