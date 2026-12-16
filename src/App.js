import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "./App.css";
import Home from "./components/Home";
import Question from "./components/Question";
import Glow from "./components/Glow";
import atom from "./images/blueloadinggif.gif";

// A short branded intro on the first visit of a session (the original atom
// loader), instead of making every visitor wait six seconds.
function Splash() {
  const [phase, setPhase] = useState(() => (sessionStorage.getItem("pe-seen") ? "done" : "show"));
  useEffect(() => {
    if (phase !== "show") return;
    sessionStorage.setItem("pe-seen", "1");
    const t1 = setTimeout(() => setPhase("hide"), 1100);
    const t2 = setTimeout(() => setPhase("done"), 1700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [phase]);
  if (phase === "done") return null;
  return (
    <div className={`splash ${phase === "hide" ? "splash-hide" : ""}`} aria-hidden="true">
      <img src={atom} alt="" />
    </div>
  );
}

function Shell() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <Splash />
      {pathname !== "/start" && <Glow />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/start" element={<Question />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
