import { certifications } from "../data/portfolio";
export function Certifications() {
  return (
    <section className="section certifications-section" id="certifications">
      <div className="section-heading">
        <p className="eyebrow">CONTINUOUS LEARNING</p>
        <h2>
          Certifications & <span>Achievements.</span>
        </h2>
      </div>

      <div className="cert-grid">
        {certifications.map((cert, index) => (
          <div className="cert-card" key={cert.title}>
            <span className="cert-icon">✦</span>
            <span className="cert-index">0{index + 1}</span>
            <h3>{cert.title}</h3>
            <h4>{cert.provider}</h4>
            <p>{cert.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
