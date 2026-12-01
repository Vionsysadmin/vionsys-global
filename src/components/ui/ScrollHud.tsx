"use client";

import { useEffect, useState } from "react";

export function ScrollHud({ total = 9 }: { total?: number }) {
  const [activeIndex, setActiveIndex] = useState(1);
  const [nearFooter, setNearFooter] = useState(false);

  useEffect(() => {
    const main = document.getElementById("main-content");
    if (!main) return;

    const sections = Array.from(main.querySelectorAll(":scope > section"));
    if (sections.length === 0) return;

    const handleScroll = () => {
      const viewportMid = window.scrollY + window.innerHeight * 0.45;
      let current = 1;
      sections.forEach((sec, idx) => {
        const el = sec as HTMLElement;
        if (el.offsetTop <= viewportMid) {
          current = idx + 1;
        }
      });
      setActiveIndex(current);

      const distFromBottom =
        document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      setNearFooter(distFromBottom < 260);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (nearFooter) return null;

  const formattedCurrent = String(activeIndex).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  return (
    <div className="hidden sm:flex items-center justify-between fixed bottom-4 inset-x-6 z-30 pointer-events-none select-none text-[10px] font-bold uppercase tracking-[0.22em] text-[#112d38]">
      <span className="bg-white/85 backdrop-blur-sm border border-[#dce2e5] px-3 py-1 chamfer-sm shadow-sm">
        {activeIndex === 1 ? "SCROLL TO DISCOVER" : "VIONSYS DIGITAL"}
      </span>
      <span className="tabular-nums bg-white/85 backdrop-blur-sm border border-[#dce2e5] px-3 py-1 chamfer-sm shadow-sm">
        {formattedCurrent} — {formattedTotal}
      </span>
    </div>
  );
}
