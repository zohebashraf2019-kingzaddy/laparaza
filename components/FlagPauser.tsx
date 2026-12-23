"use client";
import { useEffect, useRef } from "react";

/** Stops the flags swaying while they are off screen. */
export function FlagPauser({ children, className }: { children: React.ReactNode; className: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    const io = new IntersectionObserver(([e]) => { el.toggleAttribute("data-paused", !e.isIntersecting); });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={box} aria-hidden="true" className={className}>{children}</div>;
}
