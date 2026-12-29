"use client";

import { useEffect, useRef } from "react";

export function HeroAnimation() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let destroy: (() => void) | undefined;

    // lottie-web touches `document` on import, so it can only load in the browser.
    import("lottie-web").then(({ default: lottie }) => {
      if (cancelled || !container.current) return;
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const animation = lottie.loadAnimation({
        container: container.current,
        path: "/lottie/coding.json",
        renderer: "svg",
        loop: !reduced,
        autoplay: !reduced,
      });
      if (reduced) {
        animation.addEventListener("DOMLoaded", () =>
          animation.goToAndStop(animation.totalFrames / 2, true),
        );
      }
      destroy = () => animation.destroy();
    });

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, []);

  return (
    <div
      ref={container}
      aria-hidden="true"
      className="mx-auto aspect-square w-full max-w-[520px]"
    />
  );
}
