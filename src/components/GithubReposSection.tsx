import {
  AlertCircle,
  Code2,
  ExternalLink,
  FolderGit2,
  Loader2,
  Star,
} from "lucide-react";
import type { GithubRepo } from "@/types/portfolio";

const GITHUB_USERNAME = "NguyenTrungKien-Kos";
const GITHUB_REPOS_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`;
const SKELETON_ITEMS = [1, 2, 3, 4, 5, 6];

interface FetchReposResult {
  repos: GithubRepo[];
  errorMessage: string | null;
}

async function fetchGithubRepos(): Promise<FetchReposResult> {
  try {
    const response = await fetch(GITHUB_REPOS_URL, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "web-ca-nhan-nextjs",
      },
    });

    if (!response.ok) {
      if (response.status === 403 || response.status === 429) {
        return {
          repos: [],
          errorMessage: `GitHub API rate limit exceeded (HTTP ${response.status}). Please try again later.`,
        };
      }
      if (response.status === 404) {
        return {
          repos: [],
          errorMessage: `GitHub account "${GITHUB_USERNAME}" was not found (HTTP 404).`,
        };
      }
      return {
        repos: [],
        errorMessage: `Unable to load GitHub repositories (HTTP ${response.status}).`,
      };
    }

    const data: unknown = await response.json();
    if (!Array.isArray(data)) {
      return {
        repos: [],
        errorMessage: "Unexpected response format received from GitHub API.",
      };
    }

    return {
      repos: data as GithubRepo[],
      errorMessage: null,
    };
  } catch (error) {
    return {
      repos: [],
      errorMessage:
        error instanceof Error
          ? error.message
          : "Network error while fetching GitHub repositories.",
    };
  }
}

function RepoCard({ repo }: { repo: GithubRepo }) {
  const starCount = repo.stargazers_count ?? 0;

  return (
    <li className="flex flex-col rounded-2xl border border-slate-300/25 bg-[#1b073d]/75 p-6 shadow-lg backdrop-blur-[2px] transition-colors hover:border-[#cb41c6]">
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="break-words text-lg font-bold text-[#f9f9f9]">
          {repo.name}
        </h3>

        <span
          aria-label={`${starCount} stars`}
          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#cb41c6]/60 bg-[#270d54]/85 px-2.5 py-0.5 text-xs font-semibold text-[#f9f9f9]"
        >
          <Star className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
          <span>{starCount}</span>
        </span>
      </div>

      <p className="mb-5 flex-1 text-sm leading-relaxed text-[#f9f9f9]/90">
        {repo.description || "No description provided."}
      </p>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-300/15 pt-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200">
          <Code2 className="h-4 w-4 text-[#f0abfc]" aria-hidden="true" />
          <span>{repo.language || "Unknown"}</span>
        </span>

        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${repo.name} repository on GitHub in a new tab`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300/30 bg-[#270d54]/90 px-3 py-1.5 text-xs font-semibold text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:bg-[#a21caf] hover:text-white"
        >
          <span>GitHub</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </li>
  );
}

export function GithubReposSkeleton() {
  return (
    <section
      aria-labelledby="github-repos-loading-heading"
      aria-busy="true"
      aria-live="polite"
      className="mt-14"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-pixel mb-2 text-[10px] tracking-wider text-[#f0abfc]">
            OPEN SOURCE // GITHUB API
          </p>
          <h2
            id="github-repos-loading-heading"
            className="text-2xl font-bold tracking-tight text-[#f9f9f9] sm:text-3xl"
          >
            GitHub Repositories
          </h2>
        </div>

        <div className="inline-flex items-center gap-2 text-sm font-medium text-[#f0abfc]">
          <Loader2
            className="h-4 w-4 animate-spin motion-reduce:animate-none"
            aria-hidden="true"
          />
          <span>Fetching latest repositories...</span>
        </div>
      </div>

      <ul
        aria-hidden="true"
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {SKELETON_ITEMS.map((item) => (
          <li
            key={item}
            className="flex h-44 flex-col justify-between rounded-2xl border border-slate-300/20 bg-[#1b073d]/65 p-6 shadow-lg"
          >
            <div className="space-y-3">
              <div className="h-5 w-2/3 animate-pulse rounded bg-slate-300/20 motion-reduce:animate-none" />
              <div className="h-4 w-full animate-pulse rounded bg-slate-300/15 motion-reduce:animate-none" />
              <div className="h-4 w-4/5 animate-pulse rounded bg-slate-300/15 motion-reduce:animate-none" />
            </div>
            <div className="flex items-center justify-between pt-4">
              <div className="h-4 w-20 animate-pulse rounded bg-slate-300/20 motion-reduce:animate-none" />
              <div className="h-7 w-20 animate-pulse rounded-lg bg-slate-300/20 motion-reduce:animate-none" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function GithubReposSection() {
  const { repos, errorMessage } = await fetchGithubRepos();

  return (
    <section
      id="github-repos"
      aria-labelledby="github-repos-heading"
      className="mt-14"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-pixel mb-2 text-[10px] tracking-wider text-[#f0abfc]">
            OPEN SOURCE // GITHUB API
          </p>
          <h2
            id="github-repos-heading"
            className="text-2xl font-bold tracking-tight text-[#f9f9f9] sm:text-3xl"
          >
            GitHub Repositories
          </h2>
        </div>

        <a
          href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300/35 bg-[#270d54]/80 px-4 py-2 text-sm font-semibold text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
        >
          <Code2 className="h-4 w-4" aria-hidden="true" />
          <span>View GitHub Profile</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {errorMessage ? (
        <div
          role="alert"
          className="flex flex-col items-center gap-3 rounded-2xl border border-rose-400/50 bg-[#1b073d]/85 p-6 text-center shadow-lg backdrop-blur-[2px]"
        >
          <AlertCircle className="h-8 w-8 text-rose-300" aria-hidden="true" />
          <p className="text-sm font-medium text-rose-200 sm:text-base">
            {errorMessage}
          </p>
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#a21caf] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#86198f]"
          >
            <span>Open GitHub directly</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      ) : repos.length === 0 ? (
        <div
          role="status"
          className="flex flex-col items-center gap-3 rounded-2xl border border-slate-300/25 bg-[#1b073d]/75 p-6 text-center shadow-lg backdrop-blur-[2px]"
        >
          <FolderGit2 className="h-8 w-8 text-[#f0abfc]" aria-hidden="true" />
          <p className="text-sm font-medium text-[#f9f9f9]/90 sm:text-base">
            No public repositories found on this GitHub account yet.
          </p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => (
            <RepoCard key={repo.id} repo={repo} />
          ))}
        </ul>
      )}
    </section>
  );
}