export default function Home() {
  return (
    <main>
      <section className="bg-secondary px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-semibold text-primary">시선추적 기반 비문학 학습</p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">
            정답을 넘어,
            <br />
            읽는 과정까지.
          </h1>

          <p className="mt-6 text-lg text-muted">
            시선추적 기술로 발견하는 나만의 독해 습관.
            <br />
            천지문과 함께 새로운 비문학 학습을 시작하세요.
          </p>

          <a
            href="https://play.google.com/store/apps/details?id=camp.visual.cheonjimun&gl=kr"
            className="mt-8 inline-flex rounded-xl bg-primary px-6 py-4 font-semibold text-white transition-colors hover:bg-primary/90"
          >
            앱 다운로드
          </a>
        </div>
      </section>
    </main>
  );
}
