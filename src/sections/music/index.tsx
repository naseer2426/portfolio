import { ArrowUpRight } from "lucide-react";
import { YOUTUBE_PLAYLIST_ID, type fetchPlaylistVideos } from "@/api/youtube";
import { Player } from "./player";

export function MusicSection({ videos }: { videos: Awaited<ReturnType<typeof fetchPlaylistVideos>> }) {
  return (
    <section id="music" className="collection">
      <div className="section-heading">
        <h2>Music<span>.</span></h2>
        <a href={`https://www.youtube.com/playlist?list=${YOUTUBE_PLAYLIST_ID}`}>YouTube <ArrowUpRight size={18} /></a>
      </div>
      {videos.length ? <Player videos={videos} /> : (
        <iframe src={`https://www.youtube.com/embed/videoseries?list=${YOUTUBE_PLAYLIST_ID}`}
          title="Music playlist" loading="lazy" allowFullScreen />
      )}
    </section>
  );
}
