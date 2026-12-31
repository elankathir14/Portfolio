import { useState, type PointerEvent } from "react";
import { links } from "../data/portfolio";
import { Ocean } from "./Ocean";
import "./hero.css";

function move(event: PointerEvent<HTMLElement>) {
  const el = event.currentTarget;
  if (
    event.pointerType !== "mouse" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const bounds = el.getBoundingClientRect();
  el.style.setProperty(
    "--dx",
    String((event.clientX - bounds.left) / bounds.width - 0.5),
  );
  el.style.setProperty(
    "--dy",
    String((event.clientY - bounds.top) / bounds.height - 0.5),
  );
}
function reset(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--dx");
  event.currentTarget.style.removeProperty("--dy");
}
const interaction = {
  onPointerMove: move,
  onPointerLeave: reset,
  onPointerCancel: reset,
};
const topics = [
  "Machine learning",
  "Python",
  "Computer vision",
  "React",
  "Data science",
  "Java",
  "FastAPI",
  "SQL",
];
function Marquee() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="topics">
      <div className="topic-window">
        <div className="topic-track" data-paused={paused}>
          {[0, 1, 2].map((n) => (
            <ul key={n} aria-hidden={n !== 0}>
              {topics.map((label) => (
                <li key={label}>{label}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={
          paused ? "Resume scrolling skills" : "Pause scrolling skills"
        }
      >
        {paused ? "▶" : "Ⅱ"}
      </button>
    </div>
  );
}
export function Hero() {
  return (
    <>
      <section className="hero section" id="home">
        <div className="hero-copy">
          <p className="availability">Open to internships</p>
          <h1>
            Elankathir <span>K.</span>
          </h1>
          <h2>AI &amp; Data Science student</h2>
          <p className="hero-description">
            Can a photo help us track plastic in the ocean? With AquaTrace AI,
            I’m using computer vision to explore that question while studying at
            VSB Engineering College.
          </p>
          <div className="hero-buttons">
            <a {...interaction} className="btn btn-primary" href="#projects">
              Explore my work <span aria-hidden="true">↓</span>
            </a>
            <a {...interaction} className="btn btn-outline" href="#contact">
              Get in touch
            </a>
          </div>
          <div className="social-links">
            {Object.entries({
              GitHub: links.github,
              LinkedIn: links.linkedin,
              LeetCode: links.leetcode,
            }).map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer">
                {label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
        <figure className="hero-visual" {...interaction}>
          <Ocean />
          <figcaption>Fig. 01 &nbsp; / &nbsp; AquaTrace AI</figcaption>
        </figure>
      </section>
      <Marquee />
    </>
  );
}
