"use client";
import { useEffect } from "react";
import { track, type EventName } from "@/lib/analytics";

/** One delegated listener: any element with data-track="event" data-label="..." is tracked. */
export function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>("[data-track]");
      if (el) track(el.dataset.track as EventName, { label: el.dataset.label ?? "" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
