import { NextResponse } from "next/server";

/** Proxy GitHub public repos — keeps tokens server-side if ever added. */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const username = (searchParams.get("username") ?? "").trim();
  if (!username || !/^[a-zA-Z0-9-]{1,39}$/.test(username)) {
    return NextResponse.json({ error: "Invalid username." }, { status: 400 });
  }
  try {
    const r = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=12&sort=updated`,
      { headers: { Accept: "application/vnd.github+json" }, next: { revalidate: 3600 } }
    );
    if (!r.ok) {
      return NextResponse.json({ error: "GitHub API unavailable." }, { status: 502 });
    }
    const data = await r.json();
    const repos = Array.isArray(data)
      ? data.map((x: Record<string, unknown>) => ({
          id: x.id,
          name: x.name,
          description: x.description,
          language: x.language,
          stargazers_count: x.stargazers_count,
          forks_count: x.forks_count,
          html_url: x.html_url,
          updated_at: x.updated_at,
        }))
      : [];
    return NextResponse.json({ repos });
  } catch {
    return NextResponse.json({ error: "GitHub fetch failed." }, { status: 502 });
  }
}
