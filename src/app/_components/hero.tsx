import { GOOGLE_PLAY_URL } from "./site-shell";

export function Hero() {
  return (
    <section className="bg-secondary" aria-labelledby="hero-title">
      <div className="site-width grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1fr] lg:gap-14 lg:py-24">
        <div>
          <p className="mb-4 w-fit rounded-full bg-accent px-3 py-1.5 text-sm font-bold">시선추적 기반 국어 비문학 학습</p>
          <h1 id="hero-title" className="text-[clamp(2.05rem,5.6vw,4.5rem)] leading-[1.13] font-extrabold tracking-[-0.075em]">
            정답을 넘어,<br />
            <span className="text-primary">읽는 과정까지.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            지문을 읽을 때 내 시선은 어디에 머무를까요?<br className="hidden sm:block" />
            천지문으로 비문학을 학습하고 나만의 독해 습관을 살펴보세요.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="button button-primary" href={GOOGLE_PLAY_URL}>앱 다운로드 <span aria-hidden="true">↗</span></a>
            <a className="button button-secondary" href="#event">이벤트 안내 <span aria-hidden="true">↓</span></a>
          </div>
        </div>

        <figure className="min-w-0 rounded-3xl border border-primary/20 bg-background p-4 sm:p-6">
          <figcaption className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <span className="text-lg font-extrabold tracking-tight">시선이 머문 자리</span>
            <span className="text-xs font-semibold text-muted">설명용 예시 · 가상 데이터</span>
          </figcaption>
          <svg aria-hidden="true" className="mt-4 block w-full" viewBox="0 0 480 265" fill="none">
            <rect width="480" height="265" rx="20" fill="#f0eaf9" />
            <rect x="25" y="22" width="430" height="221" rx="15" fill="white" />
            <rect x="54" y="109" width="370" height="62" rx="10" fill="var(--accent)" />
            <path d="M68 56h240M68 74h322M68 92h179M68 131h322M68 149h270M68 197h305M68 215h162" stroke="#bcb2cd" strokeWidth="5" strokeLinecap="round" />
            <path d="M95 60 196 80 112 130 252 141 367 147 164 204" stroke="var(--primary)" strokeWidth="3" strokeDasharray="6 7" strokeLinecap="round" />
            <circle cx="252" cy="141" r="29" fill="var(--primary)" fillOpacity=".15" />
            <circle cx="252" cy="141" r="21" fill="var(--primary)" fillOpacity=".18" />
            <g fill="var(--primary)" stroke="white" strokeWidth="2.5">
              <circle cx="95" cy="60" r="6" />
              <circle cx="196" cy="80" r="8" />
              <circle cx="112" cy="130" r="7" />
              <circle cx="252" cy="141" r="12" />
              <circle cx="367" cy="147" r="8" />
              <circle cx="164" cy="204" r="7" />
            </g>
          </svg>
          <p className="mt-4 text-sm leading-6 text-muted">점선은 시선의 이동을, 큰 원은 상대적으로 오래 머문 지점을 나타냅니다.</p>
        </figure>
      </div>
    </section>
  );
}
