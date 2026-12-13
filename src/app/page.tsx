import fallback from "@/config/projects-fallback.json";
import { unstable_cache } from "next/cache";
import { listPortfolioReadyProjects } from "@/api/github";
import { fetchPlaylistVideos } from "@/api/youtube";
import { IntroSection } from "@/sections/intro";
import { MusicSection } from "@/sections/music";
import { ProjectsSection } from "@/sections/projects";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Naseer's Portfolio",
  description: 'Hey there I am Naseer! My portfolio houses some of my favorite projects! Enjoy!',
  icons: {
    icon: [
      {
        url: '/favicon.ico',
        sizes: 'any',
        type: 'image/png',
      },
      {
        url: '/favicon-16x16.png',
        sizes: '16x16',
        type: 'image/png',
      },
      {
        url: '/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
    ],
  },
  keywords: [
    'Naseer',
    'Naseer Ahmed Khan',
    'Portfolio',
    'Projects',
    'Youtube',
    'Github',
    'Software Engineer',
    'Developer',
    'Full Stack Developer',
    'Frontend Developer',
    'Backend Developer',
    'Software Developer',
    'Software Engineer'
  ],
}

export const revalidate = 3600;
const getProjects = unstable_cache(listPortfolioReadyProjects, ["portfolio-projects-raw"], { revalidate: 3600 });

export default async function Home() {
  const [projects, videos] = await Promise.all([
    getProjects().catch((error) => {
      console.warn("Using saved GitHub projects", error.message);
      return fallback;
    }),
    fetchPlaylistVideos(),
  ]);

  return (
    <>
      <IntroSection />
      <ProjectsSection projects={projects} />
      <MusicSection videos={videos} />
    </>
  );
}
