import React from "react";

export default function SectionTitle({ number, children }) {
  return (
    <h2 className="section-title reveal">
      <span className="section-num">0{number}.</span> {children}
      <span className="section-rule" />
    </h2>
  );
}
