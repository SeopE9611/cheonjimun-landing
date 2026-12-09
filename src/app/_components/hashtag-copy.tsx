"use client";

import { useState } from "react";

const hashtags = "#천지문 #나의독해습관";

export function HashtagCopy() {
  const [status, setStatus] = useState("");

  async function copyHashtags() {
    try {
      await navigator.clipboard.writeText(hashtags);
      setStatus("해시태그 두 개를 복사했어요.");
    } catch {
      setStatus("복사하지 못했어요. 표시된 해시태그를 선택해 직접 복사해 주세요.");
    }
  }

  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-lg bg-white/75 px-3 py-2 text-sm font-extrabold">{hashtags}</span>
        <button type="button" className="button button-secondary text-sm" onClick={copyHashtags}>해시태그 복사</button>
      </div>
      <p role="status" className="mt-1 min-h-6 text-sm leading-6">{status}</p>
    </div>
  );
}
