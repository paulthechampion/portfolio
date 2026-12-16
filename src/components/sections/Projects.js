import React, { useState } from "react";
import { FiArrowUpRight, FiGithub, FiChevronDown } from "react-icons/fi";
import SectionTitle from "./SectionTitle";
import { projects } from "../../data/content";

const TYPE = { website: "Website", webapp: "Web app", mobile: "Mobile app" };
const STATUS = { building: "In development", soon: "Launching soon" };
const INITIAL = 6;

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const list = showAll ? projects : projects.slice(0, INITIAL);

  return (
    <section id="projects" className="section">
      <SectionTitle number={4}>Projects</SectionTitle>
      <ol className="card-list">
        {list.map((p) => {
          const primary = p.link || p.github;
          return (
            <li key={p.name} className="card project-card reveal">
              <div className={`project-media${p.logo ? " project-media--logo" : ""}`}>
                <img src={p.img} alt={`${p.name} preview`} loading="lazy" />
              </div>
              <div className="project-body">
                <div className="project-meta">
                  <span className="meta-type">{TYPE[p.type]}</span>
                  {STATUS[p.status] && <span className={`badge badge-${p.status}`}>{STATUS[p.status]}</span>}
                </div>
                <h3 className="card-title">
                  {primary ? (
                    <a href={primary} target="_blank" rel="noreferrer" className="card-link">
                      {p.name} <FiArrowUpRight className="card-arrow" />
                    </a>
                  ) : (
                    p.name
                  )}
                </h3>
                <p className="project-words">{p.words}</p>
                <ul className="tags">
                  {p.skills.map((s) => (
                    <li key={s} className="tag">{s}</li>
                  ))}
                </ul>
                {(p.link || p.github) && (
                  <div className="project-links">
                    {p.link && (
                      <a href={p.link} target="_blank" rel="noreferrer">
                        {p.type === "website" ? "Visit website" : p.type === "mobile" ? "Visit site" : "Open app"} <FiArrowUpRight />
                      </a>
                    )}
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer">
                        <FiGithub /> Source code
                      </a>
                    )}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      {projects.length > INITIAL && (
        <button className="btn btn-ghost show-more" onClick={() => setShowAll((v) => !v)}>
          {showAll ? "Show fewer projects" : `Show all ${projects.length} projects`}
          <FiChevronDown style={{ transform: showAll ? "rotate(180deg)" : "none" }} />
        </button>
      )}
    </section>
  );
}
