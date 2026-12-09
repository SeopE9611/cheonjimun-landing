"use client";

import { useEffect, useRef, useState } from "react";

const gazePoints = [
  { x: 95, y: 69, radius: 6 },
  { x: 218, y: 87, radius: 7 },
  { x: 112, y: 132, radius: 7 },
  { x: 252, y: 145, radius: 12 },
  { x: 367, y: 155, radius: 8 },
  { x: 164, y: 211, radius: 7 },
];

const stageTimes = [0, 380, 760, 1120, 1880, 2320];
const departureTimes = [0, 380, 760, 1590, 1880];

export function GazeDemo() {
  const [playback, setPlayback] = useState(0);
  const graphic = useRef<SVGSVGElement>(null);

  useEffect(() => {
    graphic.current?.classList.add("gaze-playing");
  }, [playback]);

  return (
    <figure className="gaze-panel">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span className="text-lg font-extrabold tracking-tight">시선이 머문 자리</span>
        <span className="text-xs font-semibold text-muted">설명용 예시 · 가상 데이터</span>
      </figcaption>
      <svg key={playback} ref={graphic} aria-hidden="true" className="mt-4 block w-full" viewBox="0 0 480 263" fill="none">
        <rect width="480" height="263" rx="20" fill="var(--secondary)" />
        <rect x="22" y="19" width="436" height="225" rx="15" fill="white" />
        <g fill="var(--muted)" fontSize="12" fontWeight="700">
          <text x="44" y="55">1문단</text>
          <text x="44" y="116">2문단</text>
          <text x="44" y="191">3문단</text>
        </g>
        <rect x="40" y="121" width="400" height="47" rx="10" fill="var(--accent)" />
        <path d="M64 69h250M64 87h320M64 132h322M64 153h274M64 211h305M64 226h162" stroke="#bcb2cd" strokeWidth="4" strokeLinecap="round" />
        <g stroke="var(--primary)" strokeWidth="3" strokeLinecap="round">
          {departureTimes.map((departure, index) => {
            const from = gazePoints[index];
            const to = gazePoints[index + 1];

            return (
              <path key={from.x} className="gaze-path" d={`M${from.x} ${from.y}L${to.x} ${to.y}`} pathLength="1"
                style={{ animationDelay: `${departure}ms`, animationDuration: `${stageTimes[index + 1] - departure}ms` }} />
            );
          })}
        </g>
        <g fill="var(--primary)" stroke="white" strokeWidth="2.5">
          {gazePoints.map(({ x, y, radius }, index) => (
            <g key={x} className="gaze-point" style={{ animationDelay: `${stageTimes[index]}ms` }}>
              {radius === 12 && <circle cx={x} cy={y} r="28" stroke="none" fillOpacity=".2" />}
              <circle cx={x} cy={y} r={radius} />
            </g>
          ))}
        </g>
      </svg>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="max-w-[29ch] text-sm leading-6 text-muted">선은 시선의 이동을, 큰 원은 오래 머문 지점을 나타냅니다.</p>
        <button type="button" className="demo-replay button button-secondary text-sm" onClick={() => setPlayback((current) => current + 1)}>
          <span aria-hidden="true">↻</span> 다시 보기
        </button>
      </div>
    </figure>
  );
}
