import { projectCover } from "./project-art";
import type { GithubProject } from "@/api/github";
import { ArrowUpRight, Star } from "lucide-react";
import Image from "next/image";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./carousel";

const inactiveProjects = new Set([
  "Rubiks-Cube-Solver",
  "Hack-Off",
  "3D-Rendering-Tk",
  "Chess-Cypher",
  "Compiler-REST-API",
  "NTUOSS-BackendWorkshop",
]);

export function Project({ title, stars, description, githubLink, projectLink, images = [] }: GithubProject) {
  const cover = projectCover(title);
  return (
    <article>
      {images.length > 0 ? (
        <Carousel aria-label={title} opts={{ loop: true }}>
          <CarouselContent>
            <CarouselItem>{cover}</CarouselItem>
            {images.map((src, i) => (
              <CarouselItem key={i}>
                <Image src={src} alt={`${title} preview ${i + 1}`} width={720} height={450} loading="lazy" data-skip-loader unoptimized />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      ) : cover}
      <a className="stars" href={`${githubLink}/stargazers`}
        aria-label={`${title}, ${stars} GitHub stars`}>
        <Star size={15} fill="currentColor" /> {stars}
      </a>
      <h3><a href={githubLink}>{title.replaceAll("-", " ")} <ArrowUpRight /></a></h3>
      <p>{description?.replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, "")}</p>
      {projectLink && !inactiveProjects.has(title) && (
        <a href={projectLink}>Live project <ArrowUpRight size={16} /></a>
      )}
    </article>
  );
}
