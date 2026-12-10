const readingQuestions = [
  "지문의 어느 부분에서 막혔을까?",
  "정답과 오답만으로 내 습관을 알 수 있을까?",
  "꾸준히 연습하려면 무엇부터 살펴볼까?",
];

export function ServiceIntro() {
  return (
    <section id="intro" aria-labelledby="intro-title" className="site-width section-space grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
      <div className="intro-answer">
        <h2 id="intro-title" className="section-title">어디서 막혔는지,<br />읽는 과정에서 찾아요.</h2>
        <p className="mt-3 max-w-lg leading-7 text-muted">
          정답과 오답을 확인한 뒤 시선이 머문 부분을 함께 살펴보세요.
          어떤 대목에서 읽는 흐름이 멈췄는지 돌아보고 다음 학습에서 다시 읽어볼 부분을 찾을 수 있어요.
        </p>
      </div>
      <ul className="intro-questions" data-reveal="intro">
        {readingQuestions.map((question) => (
          <li key={question} className="flex items-baseline gap-3 py-3 font-semibold">
            <span aria-hidden="true" className="text-primary">?</span>
            {question}
          </li>
        ))}
      </ul>
    </section>
  );
}
