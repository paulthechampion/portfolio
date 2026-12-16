import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiSend, FiMail, FiPhone, FiClipboard, FiCheckCircle } from "react-icons/fi";
import SectionTitle from "./SectionTitle";
import { profile } from "../../data/content";
import astroMan from "../../images/astroMan.png";

const FORM_URL = "https://formspree.io/f/xqkggvpd";

export default function Contact() {
  const [status, setStatus] = useState("idle");

  async function submit(e) {
    e.preventDefault();
    const form = e.target;
    setStatus("sending");
    try {
      const res = await fetch(FORM_URL, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section">
      <SectionTitle number={5}>Contact</SectionTitle>
      <div className="contact-grid">
        <div className="contact-intro reveal">
          <h3 className="contact-heading">
            Let's build something <span className="gold">wonderful</span> together.
          </h3>
          <p>Have a project in mind, or want to talk about a role? Send a message and I'll get back to you within 24 hours.</p>
          <ul className="contact-list">
            <li><a href={`mailto:${profile.email}`}><FiMail /> {profile.email}</a></li>
            <li><a href={profile.phoneHref}><FiPhone /> {profile.phone}</a></li>
            <li><Link to="/start"><FiClipboard /> Fill in the project questionnaire</Link></li>
          </ul>
          <img src={astroMan} alt="" className="astro" />
        </div>

        <form className="contact-form card reveal" onSubmit={submit}>
          {status === "sent" ? (
            <div className="form-success">
              <FiCheckCircle />
              <h3>Thank you!</h3>
              <p>Your message is on its way. I'll reply within 24 hours.</p>
              <button type="button" className="btn btn-ghost" onClick={() => setStatus("idle")}>Send another</button>
            </div>
          ) : (
            <>
              <label className="field">
                <span>Name</span>
                <input name="name" required autoComplete="name" placeholder="Your name" />
              </label>
              <label className="field">
                <span>Email</span>
                <input type="email" name="email" required autoComplete="email" placeholder="you@company.com" />
              </label>
              <label className="field">
                <span>Message</span>
                <textarea name="message" required rows={5} placeholder="Tell me about your project or idea" />
              </label>
              {status === "error" && <p className="form-error">Something went wrong. Please try again or email me directly.</p>}
              <button className="btn btn-primary btn-block" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : <>Send message <FiSend /></>}
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
