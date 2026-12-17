"use client";

import { useEffect, useState } from "react";

/**
 * Returns the id of the section currently in the reading zone of the viewport.
 * Uses a scroll listener with rAF throttling, which stays accurate for very tall and very short sections.
 */
export function useActiveSection(ids: readonly string[], offset = 120) {
  const [active, setActive] = useState<string>(ids[0] ?? "");

  useEffect(() => {
    let frame = 0;

    const compute = () => {
      frame = 0;
      const scrollBottom = window.innerHeight + window.scrollY;
      // At the very bottom, highlight the last section.
      if (scrollBottom >= document.documentElement.scrollHeight - 4) {
        setActive(ids[ids.length - 1]);
        return;
      }
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top - offset <= 0) current = id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [ids, offset]);

  return active;
}
