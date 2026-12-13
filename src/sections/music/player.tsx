"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, AudioLines, Play } from "lucide-react";

export function Player({ videos }: { videos: { id: string; title: string }[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const current = videos[selected ?? 0];

  return (
    <div className="player">
      <div className="tracks">
        <div className="vinyl" aria-hidden="true" />
        {videos.map(({ id, title }, index) => {
          const active = current.id === id;
          return (
            <button key={id} aria-pressed={active} onClick={() => setSelected(index)}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {title}
              {active ? <AudioLines size={20} /> : <Play size={15} />}
            </button>
          );
        })}
        <a href={`https://www.youtube.com/watch?v=${current.id}`} target="_blank" rel="noreferrer">
          Watch on YouTube <ArrowUpRight size={16} />
        </a>
      </div>
      {selected === null ? (
        <button className="video-cover" onClick={() => setSelected(0)} aria-label={`Play ${current.title}`}>
          <Image src={`https://i.ytimg.com/vi/${current.id}/hqdefault.jpg`} alt="" fill unoptimized />
          <Play fill="currentColor" />
        </button>
      ) : (
      <iframe src={`https://www.youtube-nocookie.com/embed/${current.id}?autoplay=1`}
        title={current.title} loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
      )}
    </div>
  );
}
