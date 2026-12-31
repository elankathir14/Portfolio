import { skills, orderedProjects } from "../data/portfolio";
export function Stats() {
  return (
    <section className="stats">
      <div className="stat">
        <h3>8.33</h3>
        <p>CGPA</p>
      </div>
      <div className="stat">
        <h3>{orderedProjects.length}</h3>
        <p>FEATURED PROJECTS</p>
      </div>
      <div className="stat">
        <h3>{skills.length}</h3>
        <p>TECHNICAL SKILLS</p>
      </div>
      <div className="stat">
        <h3>2029</h3>
        <p>GRADUATION</p>
      </div>
    </section>
  );
}
