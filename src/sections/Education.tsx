import { milestones } from "../data/profile";
export function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="section-heading">
        <p className="eyebrow">MY JOURNEY</p>
        <h2>
          Education &amp; <span>experience.</span>
        </h2>
      </div>
      <ol className="journey">
        {milestones.map((item, index) => (
          <li key={item.title}>
            <details open={index === 0}>
              <summary>
                <span className="milestone">{item.label}</span>
                <span>
                  {item.title}
                  <small>{item.place}</small>
                </span>
                <span aria-hidden="true" className="expand">
                  +
                </span>
              </summary>
              <div className="journey-copy">
                <p>{item.detail}</p>
                {item.link && <a href={item.link}>View certifications ↓</a>}
              </div>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
