import { links } from "../data/portfolio";
export function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-content">
        <div className="availability">
          <span className="status-dot"></span>
          OPEN TO LEARNING & OPPORTUNITIES
        </div>

        <p className="eyebrow">HELLO, WORLD! I'M</p>

        <h1>
          Elankathir
          <br />
          <span>K.</span>
        </h1>

        <h2>
          AI & Data Science <span>Developer</span>
        </h2>

        <p className="hero-description">
          I build intelligent solutions, explore emerging technologies and turn
          ideas into practical digital experiences.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">
            Explore My Work ↗
          </a>
          <a href="#contact" className="btn btn-outline">
            Contact Me
          </a>
        </div>

        <div className="social-links">
          <a href={links.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a href={links.leetcode} target="_blank" rel="noreferrer">
            LeetCode ↗
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>
        <div className="profile-card">
          <div className="profile-icon">
            EK<span>.</span>
          </div>
          <p className="profile-label">DEVELOPER PROFILE</p>
          <h3>Think. Build. Innovate.</h3>
          <p className="profile-subtitle">Turning curiosity into technology.</p>
          <div className="profile-tags">
            <span>AI</span>
            <span>JAVA</span>
            <span>PYTHON</span>
          </div>
          <div className="card-bottom">
            <span>BASED IN INDIA</span>
            <span>● AVAILABLE</span>
          </div>
        </div>
        <div className="floating-chip chip-one">{"{ }"} Code</div>
        <div className="floating-chip chip-two">✦ Innovation</div>
      </div>
    </section>
  );
}
