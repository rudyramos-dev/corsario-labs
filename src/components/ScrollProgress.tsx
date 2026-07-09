"use client";

import { useEffect, useState } from "react";

export function ScrollProgress() {
  const [progreso, setProgreso] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const alto = document.documentElement.scrollHeight - window.innerHeight;
      setProgreso(alto > 0 ? (window.scrollY / alto) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[55] h-0.5 origin-left bg-gradient-to-r from-brass via-sonar to-brass-light"
      style={{ transform: `scaleX(${progreso / 100})` }}
    />
  );
}
