import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "천지문 | 정답을 넘어, 읽는 과정까지",
  description: "시선추적 기술로 나의 독해 습관을 발견하는 비문학 학습 서비스, 천지문.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
