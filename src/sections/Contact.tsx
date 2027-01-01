import { useState } from "react";
import { links } from "../data/portfolio";
export function Contact() {
  const [message, setMessage] = useState("");
  const address = links.email.slice("mailto:".length);
  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setMessage("Email copied.");
    } catch {
      setMessage("Select the email address above to copy it.");
    }
  }
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-box">
        <p className="eyebrow">GET IN TOUCH</p>
        <h2>
          What are you <span>working on?</span>
        </h2>
        <p>
          I’m open to internships and collaborations in AI and software
          development. Tell me about the problem you’re trying to solve.
        </p>
        <a className="address" href={links.email}>
          {address}
        </a>
        <div className="contact-actions">
          <a className="btn btn-primary" href={links.email}>
            Email me ↗
          </a>
          <button onClick={copy} type="button" className="btn btn-outline">
            Copy email
          </button>
        </div>
        <div role="status">{message}</div>
        <div className="contact-links">
          {Object.entries({
            GitHub: links.github,
            LinkedIn: links.linkedin,
            LeetCode: links.leetcode,
          }).map(([name, url]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer">
              {name} ↗
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
