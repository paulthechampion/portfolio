import React from "react";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import SectionTitle from "./SectionTitle";
import { experience } from "../../data/content";
import resume from "../../images/pauls-resume.pdf";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionTitle number={2}>Experience</SectionTitle>
      <ol className="card-list">
        {experience.map((job) => (
          <li key={job.company} className="card exp-card reveal">
            <p className="exp-period">{job.period}</p>
            <div>
              <h3 className="card-title">
                <a href={job.link} target="_blank" rel="noreferrer" className="card-link">
                  {job.title} <span className="dot">·</span> {job.company}
                  <FiArrowUpRight className="card-arrow" />
                </a>
              </h3>
              <ul className="exp-points">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <ul className="tags">
                {job.tags.map((t) => (
                  <li key={t} className="tag">{t}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <a href={resume} target="_blank" rel="noreferrer" className="text-link reveal">
        View full résumé <FiArrowRight />
      </a>
    </section>
  );
}
