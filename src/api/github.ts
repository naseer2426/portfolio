import fallback from "@/config/projects-fallback.json";
import { Octokit } from "@octokit/rest";
import * as emoji from 'node-emoji'


const USERNAME = 'naseer2426';
const PORTFOLIO_READY_TOPIC = 'portfolio-ready';
const octokit = new Octokit({
    auth: process.env.GITHUB_TOKEN,
});


export type GithubProject = {
    title: string;
    stars: number;
    description: string | null;
    images?: string[];
    projectLink: string | null;
    githubLink: string;
}

export async function listPortfolioReadyProjects(): Promise<GithubProject[]> {
    const { data } = await octokit.rest.search.repos({
        q: `${PORTFOLIO_READY_TOPIC} in:topics user:${USERNAME}`,
        per_page: 100,
    });

    const projects: GithubProject[] = [];
    let rateLimited = false;
    for (const repo of data.items) {
        const saved = fallback.find(project => project.githubLink === repo.html_url);
        let images = saved?.images ?? [];

        // Search has its own quota. Keep fresh stars even when the other API calls are limited.
        if (!rateLimited) {
            try {
                images = await getRepositoryReadmeImages(USERNAME, repo.name, repo.default_branch);
            } catch (error) {
                const status = error instanceof Error && "status" in error ? error.status : null;
                rateLimited = status === 403 || status === 429;
                console.warn("Using saved project details for", repo.name, status);
            }
        }

        projects.push({
            stars: repo.stargazers_count,
            title: emoji.emojify(repo.name),
            description: emoji.emojify(repo.description ?? ""),
            projectLink: repo.homepage,
            githubLink: repo.html_url,
            images,
        });
    }
    return projects;
}

export async function getRepositoryReadmeImages(owner: string, repo: string, defaultBranch: string):Promise<string[]> {
    const { data } = await octokit.rest.repos.getReadme({
        owner,
        repo,
    });
    const readme = Buffer.from(data.content, 'base64').toString('utf-8');
    const imageUrls = [];
    const imageRegex = /!\[.*?\]\((.*?)\)/g;
    let match;
    while ((match = imageRegex.exec(readme)) !== null) {
        const url = getFullImageUrl(owner, repo, match[1], defaultBranch);
        imageUrls.push(url);
    }
    return imageUrls;
}

function getFullImageUrl(owner: string, repo: string, path: string, defaultBranch: string):string {
    if (path.startsWith("http")) {
        return path;
    }
    return `https://raw.githubusercontent.com/${owner}/${repo}/${defaultBranch}/${path}`;
}
