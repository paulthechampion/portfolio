import React from "react";
import { FiShoppingCart, FiLayout, FiCode, FiCpu, FiPenTool, FiSearch, FiGlobe, FiFeather, FiUsers } from "react-icons/fi";
import SectionTitle from "./SectionTitle";
import { services, skillGroups } from "../../data/content";

const ICONS = { ecommerce: FiShoppingCart, landing: FiLayout, custom: FiCode, ai: FiCpu, uiux: FiPenTool, seo: FiSearch, hosting: FiGlobe, logo: FiFeather, social: FiUsers };

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionTitle number={3}>Skills &amp; Services</SectionTitle>
      <p className="lead reveal">Here's how I can help your business:</p>
      <div className="service-grid">
        {services.map((s, i) => {
          const Icon = ICONS[s.key];
          return (
            <div key={s.key} className="service reveal" style={{ transitionDelay: `${(i % 3) * 60}ms` }}>
              <span className="service-icon"><Icon /></span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          );
        })}
      </div>

      <p className="lead reveal">And the tools I use to build it:</p>
      <div className="skill-groups">
        {skillGroups.map((g) => (
          <div key={g.title} className="skill-group reveal">
            <h3>{g.title}</h3>
            <ul className="tags">
              {g.items.map((s) => (
                <li key={s} className="tag tag-outline">{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
