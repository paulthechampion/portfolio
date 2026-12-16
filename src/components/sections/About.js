import React from "react";
import SectionTitle from "./SectionTitle";
import { stats } from "../../data/content";

export default function About() {
  return (
    <section id="about" className="section">
      <SectionTitle number={1}>About</SectionTitle>
      <div className="prose">
        <p className="reveal">
          In 2018 I began my journey into web development, with a strong focus on{" "}
          <span className="blue">full-stack JavaScript development</span>. In the seven years since, I've built a diverse portfolio of
          projects for clients, specializing in the <span className="blue">MERN stack (MongoDB, Express, React, Node.js)</span> and staying at
          the forefront of web development.
        </p>
        <p className="reveal">
          My foundation comes from studying HTML, CSS, JavaScript and C# at Canadian Business College. I later chose to leave and teach
          myself, and my work now spans <span className="gold">e-commerce websites, investment research tools, chat applications, business
          landing pages, AI products and more</span>, combining technical depth with creative problem-solving.
        </p>
        <p className="reveal">
          Working with cross-functional teams and clients, I <span className="blue">turn ideas into scalable websites and web
          applications</span>, and offer a range of other technology services to help businesses grow.
        </p>
      </div>

      <dl className="stats">
        {stats.map((s, i) => (
          <div key={s.label} className="stat reveal" style={{ transitionDelay: `${i * 70}ms` }}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
