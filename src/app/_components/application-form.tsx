export function ApplicationForm() {
  return (
    <section id="application" aria-labelledby="application-title" className="border-t border-primary/15 bg-secondary">
      <div className="site-width section-space grid items-start gap-7 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
        <div>
          <h2 id="application-title" className="section-title">이벤트 신청</h2>
          <p className="mt-4 max-w-sm leading-7 text-muted">
            인증 게시물 URL은 지정한 해시태그와 학습 인증 내용을 확인하는 데 사용됩니다.
          </p>
          <p id="application-status" className="mt-4 max-w-sm rounded-xl bg-white px-4 py-3 text-sm leading-6">
            채용 과제용 데모 화면입니다. 현재 신청 버튼은 비활성 상태이며 입력 내용은 전송·저장되지 않습니다.
          </p>
        </div>

        {/* 제출 기능이 연결되기 전까지 입력 요소를 form 없이 표시합니다. */}
        <fieldset aria-describedby="application-status" className="min-w-0 rounded-2xl border border-primary/20 bg-white p-4 sm:p-6">
          <legend className="sr-only">이벤트 신청 정보</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="field-label" htmlFor="nickname">닉네임</label>
              <input className="field-control" id="nickname" type="text" autoComplete="off" />
            </div>
            <div>
              <label className="field-label" htmlFor="email">이메일</label>
              <input className="field-control" id="email" type="email" autoComplete="off" />
            </div>
            <div className="sm:col-span-2">
              <label className="field-label" htmlFor="channel">SNS 채널</label>
              <select className="field-control" id="channel" defaultValue="">
                <option value="" disabled>채널을 선택해 주세요</option>
                <option value="instagram">인스타그램</option>
                <option value="facebook">페이스북</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="field-label" htmlFor="post-url">SNS 인증 게시물 URL</label>
              <p id="post-url-help" className="mb-2 text-sm leading-6 text-muted">프로필 주소 대신 인증 게시물의 공유 링크를 입력해 주세요.</p>
              <input className="field-control" id="post-url" type="url" aria-describedby="post-url-help" autoComplete="off" />
            </div>
          </div>
          <label htmlFor="demo-confirmation" className="mt-5 flex items-start gap-3 text-sm leading-6">
            <input className="mt-1 size-5 shrink-0 accent-primary" id="demo-confirmation" type="checkbox" />
            <span>이벤트 참여 안내와 데모에서 입력 내용이 전송·저장되지 않는다는 점을 확인했습니다.</span>
          </label>
          <button type="button" disabled aria-describedby="application-status" className="button mt-5 w-full cursor-not-allowed bg-secondary font-bold text-muted">
            신청하기
          </button>
        </fieldset>
      </div>
    </section>
  );
}
