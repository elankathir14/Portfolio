import { skills } from "../data/portfolio";
export function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="section-heading">
        <p className="eyebrow">WHAT I WORK WITH</p>
        <h2>
          Technical <span>Skills.</span>
        </h2>
        <p className="section-description">
          Technologies and tools I'm learning and working with.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={skill.name}>
            <span className="skill-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3>{skill.name}</h3>
              <p>{skill.level}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
