import { HashtagCopy } from "./hashtag-copy";

const participationSteps = [
  "천지문 앱을 설치하고 비문학 지문을 학습해요.",
  "학습 결과 화면을 캡처해요.",
  "인스타그램 또는 페이스북에 해시태그와 함께 올려요.",
  "아래 신청 영역에서 인증 게시물 URL을 제출해요.",
];

export function Event() {
  return (
    <section id="event" aria-labelledby="event-title" className="site-width section-space">
      <div className="event-banner">
        <div className="event-promotion">
          <div>
            <p className="mb-3 text-sm font-bold">채용 과제용 가상 이벤트</p>
            <h2 id="event-title" className="section-title">나의 독해 습관<br />SNS 인증 이벤트</h2>
            <p className="mt-3 max-w-[40ch] leading-7">
              천지문 학습 결과를 SNS에 공유해 보세요. 참여자 중 추첨을 통해 독해 학습 환경에 도움이 되는 거치대를 드려요.
            </p>
            <a className="button button-primary mt-5" href="#application">이벤트 참여 <span aria-hidden="true">↓</span></a>
          </div>
          <figure className="event-prize">
            <svg aria-hidden="true" className="mx-auto block w-full max-w-72" viewBox="0 0 310 183" fill="none">
              <ellipse cx="154" cy="156" rx="113" ry="13" fill="#bdcf9e" />
              <path d="m62 150 61-17h67l57 15-57 15H96z" fill="#685c88" />
              <path d="M62 150 96 163h94l57-15v9l-57 16H96l-34-14z" fill="var(--foreground)" />
              <path d="m137 147 9-48 20-6 6 11-12 48z" fill="#9e87c7" stroke="var(--foreground)" strokeWidth="4" strokeLinejoin="round" />
              <path d="m152 143 9-36" stroke="#d8c8ee" strokeWidth="4" strokeLinecap="round" />
              <circle cx="163" cy="102" r="13" fill="var(--accent)" stroke="var(--foreground)" strokeWidth="4" />
              <g transform="rotate(-12 151 58)">
                <rect x="74" y="25" width="161" height="82" rx="14" fill="#645483" />
                <rect x="66" y="16" width="163" height="83" rx="13" fill="var(--foreground)" />
                <rect x="73" y="23" width="149" height="69" rx="8" fill="var(--secondary)" />
                <rect x="86" y="48" width="122" height="18" rx="4" fill="var(--accent)" />
                <path d="M89 39h94m-94 18h106m-106 18h77" stroke="#8c70b8" strokeWidth="4" strokeLinecap="round" />
                <circle cx="161" cy="57" r="10" fill="var(--primary)" fillOpacity=".26" />
                <circle cx="161" cy="57" r="5" fill="var(--primary)" />
                <path d="M88 89v14h117V89" stroke="#685c88" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </svg>
            <figcaption className="mt-2 font-extrabold">각도 조절형 스마트폰·태블릿 고정 거치대</figcaption>
          </figure>
        </div>
        <div className="event-how">
          <h3 className="mb-3 text-lg font-extrabold">참여 방법</h3>
          <ol className="event-steps" data-reveal="steps">
            {participationSteps.map((step, index) => (
              <li key={step}>
                <span aria-hidden="true">{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <HashtagCopy />
          <p className="mt-2 border-t border-foreground/15 pt-3 text-sm leading-6">
            SNS에 올리기 전에 이름, 성적, 계정 정보가 보이는 부분을 가려 주세요.
          </p>
        </div>
      </div>
    </section>
  );
}
