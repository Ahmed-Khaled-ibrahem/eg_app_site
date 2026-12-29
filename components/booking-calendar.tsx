"use client";

import Cal from "@calcom/embed-react";
import { useEffect, useRef, useState } from "react";

/** Cal.com calendar. Loads only when the visitor scrolls near it. */
export function BookingCalendar({ link, loading }: { link: string; loading: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setNear(true);
      },
      { rootMargin: "600px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} dir="ltr" className="min-h-[560px]">
      {near ? (
        <Cal calLink={link} config={{ layout: "month_view", theme: "light" }} className="w-full" />
      ) : (
        <p dir="auto" className="py-24 text-center">
          {loading}
        </p>
      )}
    </div>
  );
}
