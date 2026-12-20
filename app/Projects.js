"use client";

import { useState } from "react";

export default function Projects({ projects }) {
  const [open, setOpen] = useState(new Set([0]));
  const allOpen = open.size === projects.length;

  function toggle(i) {
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  }

  return (
    <>
      <div className="toolbar">
        <button
          className="link-btn"
          onClick={() => setOpen(allOpen ? new Set() : new Set(projects.map((_, i) => i)))}
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>

      {projects.map((p, i) => {
        const isOpen = open.has(i);
        return (
          <article className={`proj${isOpen ? " is-open" : ""}`} key={p.title}>
            <h3>
              <button
                className="proj-head"
                id={`ph-${i}`}
                aria-expanded={isOpen}
                aria-controls={`pb-${i}`}
                onClick={() => toggle(i)}
              >
                <span className="proj-text">
                  <span className="proj-title">{p.title}</span>
                  <span className="proj-sub">{p.summary}</span>
                </span>
                <span className="chev" aria-hidden="true" />
              </button>
            </h3>
            <div className="proj-body" id={`pb-${i}`} role="region" aria-labelledby={`ph-${i}`}>
              <div className="proj-inner">
                <p>{p.text}</p>
                <ul>
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <div className="chips">
                  {p.tags.map((t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                {p.link && (
                  <a className="ext" href={p.link.href} target="_blank" rel="noopener noreferrer">
                    {p.link.label} ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </>
  );
}
