const learningSteps = [
  { title: "비문학 지문 학습", description: "국어 비문학 지문을 읽고 문항을 풀어요." },
  { title: "읽는 동안 시선추적", description: "스마트폰 전면 카메라로 지문을 읽는 동안의 시선을 추적해요." },
  { title: "독해 습관 확인", description: "학습 결과를 살펴보고 시선이 오래 머문 부분을 돌아봐요." },
];

const exampleTimes = [
  { paragraph: "1문단", seconds: 12 },
  { paragraph: "2문단", seconds: 24 },
  { paragraph: "3문단", seconds: 16 },
];

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="border-y border-primary/15 bg-white">
      <div className="site-width section-space">
        <h2 id="features-title" className="section-title">한 지문을 읽는 세 단계</h2>
        <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <ol className="space-y-5">
            {learningSteps.map(({ title, description }, index) => (
              <li key={title} className="grid grid-cols-[auto_1fr] gap-4">
                <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-secondary font-bold">{index + 1}</span>
                <div>
                  <h3 className="text-lg font-extrabold">{title}</h3>
                  <p className="mt-1 leading-6 text-muted">{description}</p>
                </div>
              </li>
            ))}
          </ol>
          <figure className="min-w-0 rounded-2xl bg-secondary p-5 sm:p-7">
            <figcaption className="font-extrabold">문단별 시선 체류 시간</figcaption>
            <p className="mt-1 text-xs font-semibold text-muted">설명용 예시 · 가상 데이터</p>
            <ul className="mt-5 grid gap-3">
              {exampleTimes.map(({ paragraph, seconds }) => (
                <li key={paragraph} className="grid grid-cols-[auto_minmax(0,1fr)_3rem] items-center gap-3 text-sm">
                  <span>{paragraph}</span>
                  <span aria-hidden="true" className="h-3 rounded-full bg-white">
                    <span className="block h-full rounded-full bg-primary" style={{ width: `${seconds / 24 * 100}%` }} />
                  </span>
                  <span className="text-right tabular-nums">{seconds}초</span>
                </li>
              ))}
            </ul>
          </figure>
        </div>
      </div>
    </section>
  );
}
