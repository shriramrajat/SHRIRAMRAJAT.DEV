import React from "react";
import PersonaContent, {
  GitHubProfileData,
  GitHubRepoData,
} from "./PersonaContent";

const GITHUB_USER = "shriramrajat";

async function fetchPublicGitHubData(): Promise<{
  profile: GitHubProfileData | null;
  repos: GitHubRepoData[];
}> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "shriramrajat-portfolio",
  };

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USER}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=6`,
        {
          headers,
          next: { revalidate: 3600 },
        }
      ),
    ]);

    const profile: GitHubProfileData | null = profileRes.ok
      ? await profileRes.json()
      : null;

    const rawRepos: GitHubRepoData[] = reposRes.ok
      ? await reposRes.json()
      : [];

    return {
      profile: profile
        ? {
            public_repos: profile.public_repos,
            followers: profile.followers,
            html_url: profile.html_url,
          }
        : null,
      repos: Array.isArray(rawRepos)
        ? rawRepos.map((r) => ({
            name: r.name,
            description: r.description,
            language: r.language,
            html_url: r.html_url,
          }))
        : [],
    };
  } catch {
    return { profile: null, repos: [] };
  }
}

export default async function PersonaPage() {
  const { profile, repos } = await fetchPublicGitHubData();
  return <PersonaContent profile={profile} repos={repos} />;
}
