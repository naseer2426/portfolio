import type { GithubProject } from "@/api/github";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/components/ui/project";

export function ProjectsSection({ projects }: { projects: GithubProject[] }) {
  return (
    <section id="projects" className="collection">
      <div className="section-heading">
        <h2>Projects<span>.</span></h2>
        <a href="https://github.com/naseer2426?tab=repositories">View all on GitHub <ArrowUpRight size={18} /></a>
      </div>
      <div className="project-grid">
        {[...projects].sort((a, b) => b.stars - a.stars).map(project => <Project key={project.githubLink} {...project} />)}
      </div>
    </section>
  );
}
