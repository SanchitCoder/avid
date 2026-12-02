"use client";
import { useEffect, useRef, useState } from "react";

/** Mounts a third-party iframe only when it is about to scroll into view. */
export function LazyFrame({ src, title, className }: { src: string; title: string; className: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "300px" });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={box} className={className}>
      {near && <iframe src={src} title={title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="payment" className="h-full w-full border-0" />}
    </div>
  );
}
