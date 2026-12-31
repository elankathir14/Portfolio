import { links } from "../data/portfolio";
export function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-box">
        <p className="eyebrow">HAVE AN IDEA?</p>
        <h2>
          Let's build something <span>great.</span>
        </h2>
        <p>
          Interested in collaboration, projects, internships or just connecting?
          My inbox is open.
        </p>

        <a className="btn btn-primary" href={links.email}>
          Send Me an Email ↗
        </a>

        <div className="contact-links">
          <a href={links.email}>Email</a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={links.leetcode} target="_blank" rel="noreferrer">
            LeetCode
          </a>
        </div>
      </div>
    </section>
  );
}
