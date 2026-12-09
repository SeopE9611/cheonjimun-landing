const participationSteps = [
  "천지문 앱을 설치하고 비문학 지문을 학습해요.",
  "학습 결과 화면을 캡처해요.",
  "인스타그램 또는 페이스북에 해시태그와 함께 올려요.",
  "아래 신청 영역에서 인증 게시물 URL을 제출해요.",
];

export function Event() {
  return (
    <section id="event" aria-labelledby="event-title" className="site-width section-space">
      <div className="rounded-3xl bg-accent p-5 sm:p-9 lg:p-12">
        <p className="mb-3 text-sm font-bold">채용 과제용 가상 이벤트</p>
        <h2 id="event-title" className="section-title">나의 독해 습관<br className="sm:hidden" /> SNS 인증 이벤트</h2>
        <p className="mt-3 leading-7">천지문으로 발견한 나의 독해 습관을 공유해 보세요.</p>
        <div className="mt-7 grid items-start gap-7 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          <div>
            <h3 className="mb-2 text-lg font-extrabold">참여 방법</h3>
            <ol className="list-decimal space-y-2 pl-5 leading-7 marker:font-bold">
              {participationSteps.map((step) => <li key={step} className="pl-1">{step}</li>)}
            </ol>
            <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-extrabold">
              <span>#천지문</span><span>#나의독해습관</span>
            </p>
            <p className="mt-4 rounded-xl bg-white/65 p-3 text-sm leading-6">
              SNS에 올리기 전에 이름, 성적, 계정 정보가 보이는 부분을 가려 주세요.
            </p>
            <a className="button button-primary mt-5" href="#application">이벤트 참여 <span aria-hidden="true">↓</span></a>
          </div>
          <figure className="grid gap-3 rounded-2xl border border-foreground/10 bg-white/85 p-4 sm:p-5">
            <svg aria-hidden="true" className="mx-auto h-auto w-full max-w-60" viewBox="0 0 250 148" fill="none">
              <ellipse cx="128" cy="131" rx="90" ry="9" fill="#e8efd9" />
              <path d="M73 127h103v7H73z" fill="var(--foreground)" />
              <path d="M116 125h20l5-43-15-4z" fill="#b7a3d5" stroke="var(--foreground)" strokeWidth="4" strokeLinejoin="round" />
              <circle cx="134" cy="84" r="12" fill="var(--accent)" stroke="var(--foreground)" strokeWidth="4" />
              <g transform="rotate(-12 124 52)">
                <rect x="65" y="17" width="123" height="66" rx="11" fill="var(--foreground)" />
                <rect x="71" y="23" width="111" height="54" rx="6" fill="var(--secondary)" />
                <path d="M91 39h49m-49 11h70m-70 11h38" stroke="#7956be" strokeWidth="4" strokeLinecap="round" />
              </g>
              <path d="M85 84v12h94V83" stroke="var(--foreground)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <figcaption>
              <p className="text-sm text-muted">참여자 중 추첨 증정</p>
              <p className="mt-1 font-extrabold">각도 조절형 스마트폰·태블릿 고정 거치대</p>
              <p className="mt-1 text-sm leading-6 text-muted">기기를 고정해 안정적인 학습 환경을 만드는 데 도움이 되는 경품이에요.</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
