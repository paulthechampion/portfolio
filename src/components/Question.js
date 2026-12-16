import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiCheckCircle, FiSend } from "react-icons/fi";
import atom from "../images/blueloadinggif.gif";

const FORM_URL = "https://formspree.io/f/xqkggvpd";

const ABOUT_YOU = [
  { name: "Name", label: "Your name", placeholder: "Jane Doe", required: true },
  { name: "Contact Info", label: "Email, phone number, or both", placeholder: "jane@company.com, (647) 555-0123", required: true }
];

const ABOUT_PROJECT = [
  { name: "Project Name", label: "Name of your business or project", placeholder: "Project name", required: true },
  { name: "Project services and products", label: "What services or products do you offer?", placeholder: "Services and products", required: true },
  { name: "company value propositions", label: "What makes your company stand out in the market?", placeholder: "Your value proposition" },
  { name: "Do you want e-commerce?", label: "Should your website sell online (e-commerce)?", options: ["Yes, I want e-commerce", "No e-commerce needed"] },
  { name: "Company colors", label: "What are your brand colours?", placeholder: "e.g. Navy and gold" },
  { name: "Base shapes for company", label: "Any shapes or visual style that represent your brand?", placeholder: "e.g. Rounded, geometric, minimal" },
  { name: "Current website link", label: "Is this a redesign? If so, share your current website.", placeholder: "https://" },
  { name: "Do you have a domain?", label: "Have you already bought a domain name and hosting?", options: ["Yes, I have a domain", "No, not yet"] },
  { name: "Do you have a Logo?", label: "Do you have a logo or specific images for the project?", options: ["Yes, I have a logo", "No, I need one"] },
  { name: "Example website benchmark link", label: "Share any websites you like as examples.", placeholder: "Links to sites you admire" },
  { name: "Base tabs (topics or subjects)", label: "What main pages or sections should the homepage have?", placeholder: "e.g. Home, Services, About, Contact" },
  { name: "Project Budget and Time", label: "What's your budget and preferred timeline?", placeholder: "e.g. $3,000, launch in 6 weeks", required: true },
  { name: "Specific requirements and features", label: "Anything else? Specific features, functions, ideas.", placeholder: "Tell me everything you imagine", textarea: true }
];

function Question({ q, n }) {
  return (
    <div className="q-item">
      <p className="q-label">
        <span className="q-num">{String(n).padStart(2, "0")}</span>
        {q.label} {q.required && <span className="q-req">*</span>}
      </p>
      {q.options ? (
        <div className="q-options">
          {q.options.map((o) => (
            <label key={o} className="q-option">
              <input type="radio" name={q.name} value={o} />
              <span>{o}</span>
            </label>
          ))}
        </div>
      ) : q.textarea ? (
        <textarea name={q.name} rows={4} placeholder={q.placeholder} required={q.required} />
      ) : (
        <input type="text" name={q.name} placeholder={q.placeholder} required={q.required} />
      )}
    </div>
  );
}

export default function Questionnaire() {
  const [status, setStatus] = useState("idle");
  const formRef = useRef(null);

  useEffect(() => {
    const prev = document.title;
    document.title = "PaulTheChampion | Project Questionnaire";
    return () => (document.title = prev);
  }, []);

  async function submit(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(FORM_URL, { method: "POST", body: new FormData(e.target), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      e.target.reset();
      setStatus("sent");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="q-page">
      <div className="q-wrap">
        <Link to="/" className="text-link q-back"><FiArrowLeft /> Back to portfolio</Link>

        <header className="q-header">
          <img src={atom} alt="" className="q-atom" />
          <p className="eyebrow">Start a project</p>
          <h1>Quick project questionnaire</h1>
          <p>Answer a few questions so I can understand your vision and get started as soon as possible. It takes about five minutes.</p>
        </header>

        {status === "sent" ? (
          <div className="card form-success q-success">
            <FiCheckCircle />
            <h3>Thank you!</h3>
            <p>I've received your answers and will contact you within 24 hours.</p>
            <Link to="/" className="btn btn-ghost">Back to portfolio</Link>
          </div>
        ) : (
          <form ref={formRef} className="q-form" onSubmit={submit}>
            <fieldset className="card q-section">
              <legend>About you</legend>
              {ABOUT_YOU.map((q, i) => <Question key={q.name} q={q} n={i + 1} />)}
            </fieldset>
            <fieldset className="card q-section">
              <legend>About your project</legend>
              {ABOUT_PROJECT.map((q, i) => <Question key={q.name} q={q} n={i + 1} />)}
            </fieldset>

            {status === "error" && <p className="form-error">Something went wrong sending your answers. Please try again.</p>}

            <div className="q-actions">
              <button type="button" className="btn btn-ghost" onClick={() => formRef.current?.reset()}>Reset form</button>
              <button className="btn btn-primary" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : <>Submit answers <FiSend /></>}
              </button>
            </div>
          </form>
        )}

        <p className="q-foot">Built to help clients bring their dream websites and web applications to life.</p>
      </div>
    </div>
  );
}
