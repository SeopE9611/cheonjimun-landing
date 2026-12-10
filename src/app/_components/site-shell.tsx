import { SectionNav } from "./section-nav";

export const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=camp.visual.cheonjimun&gl=kr";

export function Header() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">본문 바로가기</a>
      <div className="site-width header-layout">
        <a href="#top" className="header-brand">천지문</a>
        <SectionNav />
        <a className="button button-primary header-download" href={GOOGLE_PLAY_URL}>
          앱 다운로드
        </a>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-primary/15 bg-white py-9">
      <div className="site-width flex flex-wrap items-start justify-between gap-5">
        <div>
          <a className="text-xl font-extrabold tracking-tight" href="#top">천지문</a>
          <p className="mt-2 text-sm leading-6 text-muted">비주얼캠프의 비문학 학습 서비스</p>
          <p className="text-sm leading-6 text-muted">이 페이지는 채용 과제용 비공식 데모입니다.</p>
        </div>
        <a className="nav-link text-sm font-semibold" href={GOOGLE_PLAY_URL}>Google Play에서 보기 ↗</a>
      </div>
    </footer>
  );
}
