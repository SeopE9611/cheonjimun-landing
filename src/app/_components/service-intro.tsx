const readingQuestions = [
  "지문의 어느 부분에서 막혔을까?",
  "정답과 오답만으로 내 습관을 알 수 있을까?",
  "꾸준히 연습하려면 무엇부터 살펴볼까?",
];

export function ServiceIntro() {
  return (
    <section id="intro" aria-labelledby="intro-title" className="site-width section-space grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
      <div>
        <h2 id="intro-title" className="section-title">문제를 풀고 나면,<br />읽는 과정이 궁금해져요.</h2>
        <p className="mt-4 max-w-lg leading-7 text-muted">
          천지문은 정오답과 함께 지문을 읽는 과정에도 주목합니다.
          시선이 머문 부분을 돌아보며 내가 어려워한 대목을 짚고 다음 학습에서 살펴볼 지점을 찾아보세요.
        </p>
      </div>
      <ul className="divide-y divide-primary/15 border-y border-primary/15">
        {readingQuestions.map((question) => (
          <li key={question} className="flex items-baseline gap-3 py-4 font-semibold">
            <span aria-hidden="true" className="text-primary">↳</span>
            {question}
          </li>
        ))}
      </ul>
    </section>
  );
}
