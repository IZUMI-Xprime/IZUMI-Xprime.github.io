/**
 * Client-side GitHub repo fetch.
 *
 * The site is deployed as a static export on GitHub Pages, so there is no
 * server route to proxy through any more: the browser calls the public
 * GitHub API directly (unauthenticated, 60 req/h per IP, CORS-enabled).
 */
export interface GithubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
}

export async function fetchGithubRepos(
  username: string
): Promise<GithubRepo[]> {
  const r = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=12&sort=updated`,
    { headers: { Accept: "application/vnd.github+json" } }
  );
  if (!r.ok) throw new Error("github api failed");
  const data: unknown = await r.json();
  if (!Array.isArray(data)) return [];
  return data.map((x: Record<string, unknown>) => ({
    id: Number(x.id),
    name: String(x.name),
    description: typeof x.description === "string" ? x.description : null,
    language: typeof x.language === "string" ? x.language : null,
    stargazers_count: Number(x.stargazers_count ?? 0),
    forks_count: Number(x.forks_count ?? 0),
    html_url: String(x.html_url),
    updated_at: String(x.updated_at),
  }));
}
