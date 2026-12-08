"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";

import type { ProjectCategory, ProjectCategoryId } from "@/content/portfolio/types";
import { ProjectCard, type ProjectCardData } from "./project-card";
import styles from "./project-library.module.css";

type Filter = "all" | ProjectCategoryId;

/**
 * Client-side category filter + search over a small, static project list.
 * Search matches title, category, summary and technologies.
 */
export function ProjectLibrary({
  projects,
  categories,
}: {
  projects: ProjectCardData[];
  categories: ProjectCategory[];
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map = new Map<Filter, number>([["all", projects.length]]);
    for (const c of categories)
      map.set(c.id, projects.filter((p) => p.filters.includes(c.id)).length);
    return map;
  }, [projects, categories]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (filter !== "all" && !p.filters.includes(filter)) return false;
      if (!q) return true;
      const haystack = [p.title, p.shortTitle, p.category, p.summary, p.context ?? "", ...p.stack]
        .join(" ")
        .toLowerCase();
      return q.split(/\s+/).every((term) => haystack.includes(term));
    });
  }, [projects, filter, query]);

  const filtering = filter !== "all" || query.trim() !== "";
  const flagship = results.filter((p) => p.flagship);
  const others = results.filter((p) => !p.flagship);

  return (
    <div className={styles.library}>
      <div className={styles.controls}>
        <div className={styles.chips} role="group" aria-label="Filter by category">
          {[{ id: "all" as const, label: "All Projects" }, ...categories].map((c) => (
            <button
              key={c.id}
              type="button"
              className={styles.chip}
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
            >
              {c.label}
              <span className={styles.count}>{counts.get(c.id) ?? 0}</span>
            </button>
          ))}
        </div>
        <div className={styles.search}>
          <Search size={16} className={styles.searchIcon} aria-hidden />
          <label htmlFor="project-search" className={styles.srOnly}>
            Search projects by name or technology
          </label>
          <input
            id="project-search"
            type="search"
            placeholder="Search by name or technology…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={styles.input}
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              className={styles.clear}
              onClick={() => setQuery("")}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <p className={styles.status} role="status" aria-live="polite">
        {results.length === projects.length
          ? `${projects.length} projects`
          : `${results.length} of ${projects.length} projects`}
      </p>

      {results.length === 0 ? (
        <div className={styles.empty}>
          <p>No projects match “{query}”.</p>
          <button
            type="button"
            className="mBtn mBtnSecondary"
            onClick={() => {
              setQuery("");
              setFilter("all");
            }}
          >
            Reset filters
          </button>
        </div>
      ) : filtering ? (
        <div className={styles.grid}>
          {results.map((p) => (
            <ProjectCard key={p.slug} project={p} headingLevel={2} />
          ))}
        </div>
      ) : (
        <>
          <h2 className={styles.groupTitle}>Flagship projects</h2>
          <div className={styles.featured}>
            {flagship.map((p, i) => (
              <div key={p.slug} className={styles.featuredCell} data-lead={i === 0 || undefined}>
                <ProjectCard project={p} variant={i === 0 ? "wide" : "default"} priority={i < 2} />
              </div>
            ))}
          </div>
          {others.length > 0 && (
            <>
              <h2 className={styles.groupTitle}>More systems</h2>
              <div className={styles.grid}>
                {others.map((p) => (
                  <ProjectCard key={p.slug} project={p} />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
