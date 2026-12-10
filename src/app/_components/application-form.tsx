"use client";

import type { FormEvent } from "react";
import { useRef, useState, useSyncExternalStore } from "react";

const subscribeToHydration = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ApplicationForm() {
  const isHydrated = useSyncExternalStore(subscribeToHydration, getClientSnapshot, getServerSnapshot);
  const submissionInFlight = useRef(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submissionInFlight.current) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      nickname: formData.get("nickname"),
      email: formData.get("email"),
      channel: formData.get("channel"),
      postUrl: formData.get("postUrl"),
      confirmed: formData.get("confirmed") === "on",
    };

    submissionInFlight.current = true;
    setIsSubmitting(true);
    setMessage("");
    setIsSuccess(false);

    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result: unknown = await response.json().catch(() => null);

      if (
        !result || typeof result !== "object" ||
        !("success" in result) || typeof result.success !== "boolean" ||
        !("message" in result) || typeof result.message !== "string" || !result.message.trim()
      ) {
        setMessage("서버 응답을 확인할 수 없습니다. 다시 시도해 주세요.");
        return;
      }

      if (!response.ok || !result.success) {
        setMessage(result.success ? "신청 처리에 실패했습니다." : result.message);
        return;
      }

      setIsSuccess(true);
      setMessage("데모 신청이 정상적으로 처리되었습니다.");
      form.reset();
    } catch {
      setMessage("요청에 실패했습니다. 다시 시도해 주세요.");
    } finally {
      submissionInFlight.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <section id="application" aria-labelledby="application-title" className="border-t border-primary/15 bg-secondary">
      <div className="site-width section-space grid items-start gap-7 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
        <div>
          <h2 id="application-title" className="section-title">
            이벤트 신청
          </h2>

          <p className="mt-4 max-w-sm leading-7 text-muted">SNS 인증 게시물의 공유 링크를 입력해 주세요.</p>

          <p id="application-status" className="mt-4 max-w-sm rounded-xl bg-white px-4 py-3 text-sm leading-6">
            채용 과제용 데모입니다. 입력값은 서버에서 검증되며 영구 저장되지 않습니다. 실제 개인정보 대신 테스트 정보를
            입력해 주세요.
          </p>
        </div>

        <noscript>
          <p className="text-sm text-muted">이벤트 신청을 하려면 JavaScript를 켜 주세요.</p>
        </noscript>

        <form
          action="/api/applications"
          method="post"
          onSubmit={handleSubmit}
          className="min-w-0"
          aria-describedby="application-status"
        >
          <fieldset
            disabled={!isHydrated || isSubmitting}
            className="min-w-0 rounded-2xl border border-primary/20 bg-white p-4 sm:p-6"
          >
            <legend className="sr-only">이벤트 신청 정보</legend>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="field-label" htmlFor="nickname">
                  닉네임 (필수)
                </label>
                <input
                  className="field-control"
                  id="nickname"
                  name="nickname"
                  type="text"
                  autoComplete="off"
                  minLength={2}
                  maxLength={30}
                  required
                />
              </div>

              <div>
                <label className="field-label" htmlFor="email">
                  이메일 (필수)
                </label>
                <input
                  className="field-control"
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="off"
                  maxLength={254}
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="field-label" htmlFor="channel">
                  SNS 채널 (필수)
                </label>
                <select className="field-control" id="channel" name="channel" defaultValue="" required>
                  <option value="" disabled>
                    채널을 선택해 주세요
                  </option>
                  <option value="instagram">인스타그램</option>
                  <option value="facebook">페이스북</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="field-label" htmlFor="post-url">
                  SNS 인증 게시물 URL (필수)
                </label>
                <p id="post-url-help" className="mb-2 text-sm leading-6 text-muted">
                  프로필 주소 대신 인증 게시물의 공유 링크를 입력해 주세요.
                </p>
                <input
                  className="field-control"
                  id="post-url"
                  name="postUrl"
                  type="url"
                  aria-describedby="post-url-help"
                  autoComplete="off"
                  maxLength={2048}
                  required
                />
              </div>
            </div>

            <label htmlFor="demo-confirmation" className="mt-5 flex items-start gap-3 text-sm leading-6">
              <input
                className="mt-1 size-5 shrink-0 accent-primary"
                id="demo-confirmation"
                name="confirmed"
                type="checkbox"
                required
              />
              <span>가상 이벤트이며 입력값이 서버에서 검증되고 영구 저장되지 않는다는 점을 확인했습니다.</span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="button button-primary mt-5 w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "신청 처리 중..." : "신청하기"}
            </button>

            <p role="status" className={`mt-3 text-sm leading-6 ${isSuccess ? "text-green-700" : "text-red-700"}`}>
              {message}
            </p>
          </fieldset>
        </form>
      </div>
    </section>
  );
}
