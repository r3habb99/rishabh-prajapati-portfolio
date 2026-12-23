import { useEffect, useState } from "react";
import { Github, FileText, Star, GitFork } from "lucide-react";

const GITHUB_USERNAME = "r3habb99";

export default function GitHubActivity() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchGithubRepos() {
      try {
        const response = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`
        );
        const data = await response.json();

        if (!cancelled && Array.isArray(data)) {
          const filteredRepos = data.filter((repo) => !repo.fork).slice(0, 4);
          setRepos(filteredRepos);
        } else if (!cancelled) {
          setError(true);
        }
      } catch (err) {
        console.error("Error fetching GitHub repos:", err);
        if (!cancelled) {
          setError(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchGithubRepos();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="github" className="py-24 px-4 bg-slate-950">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-white mb-12 flex items-center justify-center gap-3">
          <Github className="text-blue-500" /> Open Source Activity
        </h2>
        <div
          id="repo-container"
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {loading ? (
            <>
              <div className="h-48 bg-slate-900 animate-pulse rounded-[2rem]"></div>
              <div className="h-48 bg-slate-900 animate-pulse rounded-[2rem]"></div>
              <div className="h-48 bg-slate-900 animate-pulse rounded-[2rem]"></div>
              <div className="h-48 bg-slate-900 animate-pulse rounded-[2rem]"></div>
            </>
          ) : error ? (
            <p className="text-slate-500 col-span-full">
              Failed to load repositories.
            </p>
          ) : (
            repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="me noopener noreferrer"
                className="p-6 bg-slate-900/50 border border-slate-800 rounded-[2rem] hover:border-blue-500/40 transition-all text-left group"
              >
                <h4 className="text-white font-bold mb-2 group-hover:text-blue-400 transition-colors flex items-center gap-2">
                  <FileText className="w-4 h-4" /> {repo.name}
                </h4>
                <p className="text-xs text-slate-500 mb-4 line-clamp-2 h-8">
                  {repo.description || "System architecture & logic"}
                </p>
                <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400">
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3" /> {repo.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3 h-3" /> {repo.forks_count}
                  </span>
                </div>
              </a>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
