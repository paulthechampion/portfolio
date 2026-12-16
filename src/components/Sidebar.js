import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaTwitter, FaLinkedin, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { FiArrowUpRight, FiFileText } from "react-icons/fi";
import { profile } from "../data/content";
import Logo from "./Logo";
import resume from "../images/pauls-resume.pdf";

export const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills & Services" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" }
];

export function Socials({ className = "" }) {
  const items = [
    { href: profile.socials.github, icon: FaGithub, label: "GitHub" },
    { href: profile.socials.linkedin, icon: FaLinkedin, label: "LinkedIn" },
    { href: profile.socials.twitter, icon: FaTwitter, label: "Twitter" },
    { href: `mailto:${profile.email}`, icon: FaEnvelope, label: "Email" }
  ];
  return (
    <ul className={`socials ${className}`}>
      {items.map(({ href, icon: Icon, label }) => (
        <li key={label}>
          <a href={href} target={href.startsWith("mailto") ? undefined : "_blank"} rel="noreferrer" aria-label={label} title={label}>
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Sidebar({ active }) {
  return (
    <header className="sidebar">
      <div className="sidebar-inner">
        <div className="intro reveal">
          <p className="eyebrow intro-eyebrow"><Logo size={30} className="intro-logo" /> Hi, my name is</p>
          <h1 className="name">{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p className="tagline">
            <span className="highlight">{profile.highlight}</span>, {profile.tagline}
          </p>
          <div className="cta-row">
            <Link to="/start" className="btn btn-primary">
              Start a project <FiArrowUpRight />
            </Link>
            <a href={resume} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <FiFileText /> Résumé
            </a>
          </div>
        </div>

        <nav className="side-nav reveal" aria-label="Sections">
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className={active === n.id ? "active" : ""}>
                  <span className="nav-line" />
                  <span className="nav-label">{n.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="side-footer reveal">
          <a href={profile.phoneHref} className="call">
            <span className="call-label">Call me</span>
            <span className="call-number">
              {profile.phone} <FaPhoneAlt />
            </span>
          </a>
          <Socials />
        </div>
      </div>
    </header>
  );
}
