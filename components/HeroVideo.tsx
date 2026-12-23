"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/** Still photo first; the film loads after, unless the visitor prefers less motion or less data. */
export function LoopVideo({ src, mobileSrc, poster, priority, labels, className = "", lazy }: {
  src: string; mobileSrc?: string; poster: string; priority?: boolean; lazy?: boolean;
  labels: { play: string; pause: string }; className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [url, setUrl] = useState<string>();
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || saveData) return;
    const load = () => setUrl(mobileSrc && matchMedia("(max-width: 640px)").matches ? mobileSrc : src);
    if (!lazy) return load();
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { load(); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(box.current!);
    return () => io.disconnect();
  }, [src, mobileSrc, lazy]);

  const toggle = () => { const v = video.current!; if (v.paused) void v.play(); else v.pause(); };

  return (
    <div ref={box} className={`overflow-hidden ${className}`}>
      <Image src={poster} alt="" fill priority={priority} sizes="100vw" className="object-cover" />
      {url && (
        <video ref={video} src={url} autoPlay muted loop playsInline aria-hidden="true" tabIndex={-1}
          onPlaying={() => { setReady(true); setPlaying(true); }} onPause={() => setPlaying(false)}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`} />
      )}
      {ready && (
        <button type="button" onClick={toggle} aria-label={playing ? labels.pause : labels.play}
          className="absolute right-4 bottom-4 z-20 grid size-11 place-items-center rounded-full bg-wall/75 text-cream hover:bg-wall">
          {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
        </button>
      )}
    </div>
  );
}
