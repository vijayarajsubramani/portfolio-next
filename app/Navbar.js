"use client";

import { useEffect, useState } from "react";

const links = [
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

export default function Navbar({ name }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function toggleTheme() {
    const r = document.documentElement;
    const cur = r.getAttribute("data-theme");
    const dark =
      cur === "dark" ||
      (!cur && window.matchMedia("(prefers-color-scheme: dark)").matches);
    r.setAttribute("data-theme", dark ? "light" : "dark");
  }

  return (
    <header className="topbar">
      <div className="topbar-in">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          {name}
        </a>
        <nav
          id="menu"
          className={`menu${open ? " open" : ""}`}
          aria-label="Main"
        >
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <button className="theme" onClick={toggleTheme}>
            Theme
          </button>
        </nav>
        <button
          className="burger"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
