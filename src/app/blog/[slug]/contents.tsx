"use client";

import { useEffect, useState } from "react";

export function Contents() {
  const [headings, setHeadings] = useState<HTMLElement[]>([]);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>(".post-body h2[id]"));
    setHeadings(sections);
    function update() {
      let current = "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top > 100) break;
        current = section.id;
      }
      setActive(current);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <aside>
      {headings.length > 0 && (
        <nav aria-label="On this page">
          <p className="role">On this page</p>
          {headings.map(({ id, textContent }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>{textContent}</a>
          ))}
        </nav>
      )}
    </aside>
  );
}
