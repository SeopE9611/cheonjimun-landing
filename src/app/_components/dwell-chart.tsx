"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

type ParagraphTime = { paragraph: string; seconds: number };

export function DwellChart({ times }: { times: readonly ParagraphTime[] }) {
  const longest = times.reduce((first, next) => next.seconds > first.seconds ? next : first);
  const [selected, setSelected] = useState(longest.paragraph);
  const active = times.find(({ paragraph }) => paragraph === selected) ?? longest;
  const difference = longest.seconds - active.seconds;

  return (
    <figure className="dwell-chart" data-reveal="chart">
      <figcaption className="text-lg font-extrabold">문단별 시선 체류 시간</figcaption>
      <p className="mt-1 text-xs font-semibold text-muted">설명용 예시 · 가상 데이터</p>
      <ul className="mt-4 grid gap-2">
        {times.map(({ paragraph, seconds }, index) => (
          <li key={paragraph}>
            <button type="button" className="dwell-row" aria-pressed={paragraph === selected} onClick={() => setSelected(paragraph)}>
              <span>{paragraph}</span>
              <span aria-hidden="true" className="dwell-track">
                <span className="dwell-bar" style={{ "--bar-width": `${seconds / longest.seconds * 100}%`, "--bar-delay": `${index * 110}ms` } as CSSProperties} />
              </span>
              <strong className="tabular-nums">{seconds}초</strong>
              <span aria-hidden="true" className="dwell-check">{paragraph === selected ? "✓" : ""}</span>
            </button>
          </li>
        ))}
      </ul>
      <p aria-live="polite" aria-atomic="true" className="dwell-summary">
        <strong>{active.paragraph} · {active.seconds}초</strong>
        <span>{difference === 0 ? "세 문단 중 상대적으로 시선이 오래 머문 곳이에요." : `가장 오래 머문 문단보다 시선 체류 시간이 ${difference}초 짧아요.`}</span>
      </p>
    </figure>
  );
}
