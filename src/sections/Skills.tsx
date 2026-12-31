import { useState } from "react";
import { skillGroups } from "../data/profile";
import { links } from "../data/portfolio";

export function Skills() {
  const [active, setActive] = useState(skillGroups[0]);
  return (
    <section className="section skills-section" id="skills">
      <div className="section-heading">
        <p className="eyebrow">WHAT I WORK WITH</p>
        <h2>
          Technical <span>skills.</span>
        </h2>
      </div>
      <div className="skill-explorer">
        <div
          role="group"
          aria-label="Skill categories"
          className="skill-options"
        >
          {skillGroups.map((group, i) => (
            <button
              type="button"
              key={group.title}
              aria-pressed={active === group}
              aria-controls="skill-example"
              onClick={() => setActive(group)}
            >
              <span aria-hidden="true">0{i + 1}</span>
              {group.title}
              <span aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
        <div id="skill-example" aria-live="polite" aria-atomic="true">
          <div key={active.title}>
            <ul>
              {active.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
            <p>{active.example}</p>
            {active.project ? (
              <a href={"#" + active.project}>View project ↓</a>
            ) : (
              <a href={links.github}>Explore my GitHub ↗</a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
