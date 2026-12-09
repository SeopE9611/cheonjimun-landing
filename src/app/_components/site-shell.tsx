export const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=camp.visual.cheonjimun&gl=kr";

export function Header() {
  return (
    <header id="top" className="border-b border-primary/15 bg-white">
      <a className="skip-link" href="#main">본문 바로가기</a>
      <div className="site-width grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-3 md:grid-cols-[1fr_auto_1fr] md:py-4">
        <a href="#top" className="justify-self-start text-xl font-extrabold tracking-tight">천지문</a>
        <nav aria-label="주 메뉴" className="col-span-2 row-start-2 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-muted md:col-span-1 md:row-start-1 md:gap-x-8">
          <a className="nav-link" href="#intro">서비스 소개</a>
          <a className="nav-link" href="#features">학습 방식</a>
          <a className="nav-link" href="#event">이벤트</a>
        </nav>
        <a className="button button-primary col-start-2 row-start-1 justify-self-end px-4 text-sm md:col-start-3" href={GOOGLE_PLAY_URL}>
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
