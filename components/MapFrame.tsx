"use client";
import { useEffect, useRef, useState } from "react";
import { business } from "@/data/business";

/** Google Maps is heavy, so it loads only once the visitor pauses here, not while scrolling past. */
export function MapFrame({ title }: { title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearTimeout(timer);
      if (e.isIntersecting) timer = setTimeout(() => { setShow(true); io.disconnect(); }, 450);
    }, { threshold: 0.15 });
    io.observe(box.current!);
    return () => { clearTimeout(timer); io.disconnect(); };
  }, []);
  return (
    <div ref={box} className="relative h-[24rem] bg-walnut lg:h-full lg:min-h-[36rem]">
      <a href={business.links.directions} target="_blank" rel="noopener" className="absolute inset-0 grid place-content-center p-6 text-center text-xl font-bold underline underline-offset-4">{business.street}, {business.city}</a>
      {show && <iframe src={business.links.mapEmbed} title={title} referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0" />}
    </div>
  );
}
