export function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-heading">
        <p className="eyebrow">GET TO KNOW ME</p>
        <h2>
          About <span>Me.</span>
        </h2>
      </div>

      <div className="about-grid">
        <div className="about-text">
          <h3>
            Curious mind. <span>Creative builder.</span>
          </h3>
          <p>
            I'm Elankathir K., a second-year B.Tech Artificial Intelligence and
            Data Science student at VSB Engineering College, Karur.
          </p>
          <p>
            I'm passionate about programming, artificial intelligence, machine
            learning and software development. I enjoy learning new technologies
            and building projects that solve real-world problems.
          </p>
          <p>
            My current focus is strengthening my development skills, improving
            problem-solving abilities and gaining practical industry experience.
          </p>
          <a href="#contact" className="text-link">
            Let's connect ↗
          </a>
        </div>

        <div className="about-details">
          <div className="detail-card">
            <span>01 / EDUCATION</span>
            <h3>B.Tech – AI & DS</h3>
            <p>VSB Engineering College, Karur</p>
          </div>
          <div className="detail-card">
            <span>02 / INTEREST</span>
            <h3>AI & Software</h3>
            <p>Intelligent applications and development</p>
          </div>
          <div className="detail-card">
            <span>03 / CURRENT FOCUS</span>
            <h3>Building & Learning</h3>
            <p>Projects, coding and problem solving</p>
          </div>
        </div>
      </div>
    </section>
  );
}
