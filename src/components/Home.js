import React, { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Sidebar, { NAV, Socials } from "./Sidebar";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import { profile } from "../data/content";
import logo from "../images/siphle-nobg.png";

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.revealed)");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("revealed");
            observer.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -60px 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  });
}

const IDS = NAV.map((n) => n.id);

export default function Home() {
  const active = useActiveSection(IDS);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useReveal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <div className="page">
      <a href="#about" className="skip-link">Skip to content</a>

      {/* Mobile top bar */}
      <div className={`topbar ${scrolled ? "topbar-solid" : ""}`}>
        <a href="#top" className="topbar-brand" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <img src={logo} alt="" /> {profile.name}
        </a>
        <button className="menu-btn" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <FiMenu />
        </button>
      </div>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <button className="menu-btn menu-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
          <FiX />
        </button>
        <nav>
          {NAV.map((n, i) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setMenuOpen(false)} style={{ transitionDelay: `${menuOpen ? 60 + i * 50 : 0}ms` }}>
              <span className="menu-num">0{i + 1}</span> {n.label}
            </a>
          ))}
        </nav>
        <Socials className="socials-lg" />
      </div>

      <div className="layout" id="top">
        <Sidebar active={active} />
        <main className="content">
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Contact />
          <footer className="footer">
            <p>
              Designed and built by <span className="blue">{profile.name}</span>. Made with React.
            </p>
            <p>© {new Date().getFullYear()} · Toronto, Canada</p>
          </footer>
        </main>
      </div>
    </div>
  );
}
