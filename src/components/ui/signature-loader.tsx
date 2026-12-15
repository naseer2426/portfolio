"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import signature from "../../../public/signature.png";

export function SignatureLoader() {
  const pathname = usePathname();
  return <ImageProgress key={pathname} />;
}

function ImageProgress() {
  const [progress, setProgress] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;

    const controller = new AbortController();
    const { signal } = controller;
    const dismiss = () => setDismissed(true);
    const timeout = window.setTimeout(dismiss, 8000);
    const images = Array.from(document.querySelectorAll<HTMLImageElement>(".portfolio img:not([data-skip-loader])"));
    let loaded = 0;

    function settled() {
      loaded++;
      setProgress(loaded / images.length);
    }

    for (const image of images) {
      // Images included in loading progress must load even while offscreen.
      image.loading = "eager";
      if (image.complete) {
        settled();
      } else {
        image.addEventListener("load", settled, { once: true, signal });
        image.addEventListener("error", settled, { once: true, signal });
      }
    }
    if (!images.length) dismiss();

    window.addEventListener("keydown", event => {
      if (event.key === "Escape" || event.key === "Tab") dismiss();
    }, { signal });

    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [dismissed]);

  useEffect(() => {
    if (progress < 1) return;
    const timer = window.setTimeout(() => setDismissed(true), 750);
    return () => window.clearTimeout(timer);
  }, [progress]);

  if (dismissed) return null;
  return (
    <button type="button" className="signature-loader" aria-label="Loading images. Skip animation"
      data-ready={progress >= 1} onClick={() => setDismissed(true)}>
      <span className="signature-mask" style={{ maskImage: `url("${signature.src}")` }}>
        <span style={{ transform: `scaleX(${progress})` }} />
      </span>
    </button>
  );
}
