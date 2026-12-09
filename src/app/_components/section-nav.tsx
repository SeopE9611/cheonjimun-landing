"use client";

import { useEffect, useRef, useState } from "react";

const sections = [
  { id: "intro", label: "서비스 소개", shortLabel: "소개" },
  { id: "features", label: "학습 방식", shortLabel: "학습 방식" },
  { id: "event", label: "이벤트", shortLabel: "이벤트" },
];

export function SectionNav() {
  const navRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const header = navRef.current?.closest("header");
    if (!header) return;

    const targets = [...sections.map(({ id }) => id), "application"]
      .map((id) => document.getElementById(id));
    const root = document.documentElement;
    let headerHeight = 0;
    let frame = 0;

    function updateSection() {
      frame = 0;
      let active = "";
      for (const target of targets) {
        if (target && target.getBoundingClientRect().top <= headerHeight + 32) {
          active = target.id === "application" ? "event" : target.id;
        }
      }
      setCurrent(active);
    }

    function queueUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateSection);
    }

    function measureHeader() {
      headerHeight = header!.offsetHeight;
      root.style.setProperty("--header-height", `${headerHeight}px`);
      queueUpdate();
    }

    const observer = new ResizeObserver(measureHeader);
    observer.observe(header);
    measureHeader();
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueUpdate);
      window.cancelAnimationFrame(frame);
      root.style.removeProperty("--header-height");
    };
  }, []);

  return (
    <nav ref={navRef} aria-label="주 메뉴" className="header-nav">
      {sections.map(({ id, label, shortLabel }) => (
        <a key={id} href={`#${id}`} aria-current={current === id ? "location" : undefined} className="nav-link">
          <span className="hidden md:inline">{label}</span>
          <span className="md:hidden">{shortLabel}</span>
        </a>
      ))}
    </nav>
  );
}
