import { GazeDemo } from "./gaze-demo";
import { GOOGLE_PLAY_URL } from "./site-shell";

export function Hero() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="site-width hero-layout">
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
            <a className="button button-secondary" href="#event">이벤트 참여 <span aria-hidden="true">↓</span></a>
          </div>
        </div>

        <GazeDemo />
        <a className="hero-next" href="#intro">
          <span aria-hidden="true">↓</span> 서비스 소개 보기
        </a>
      </div>
    </section>
  );
}
