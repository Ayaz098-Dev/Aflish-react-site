import { BadgeCheck, FileBadge } from "lucide-react";
import { certifications } from "../data/constants";

export default function Certifications() {
  return (
    <section className="certifications-section" id="certifications">
      <div className="container">
        <h2 className="section-title">
          Our <span>Certifications</span>
        </h2>

        <div className="cert-grid">
          {certifications.map(({ title, issuer, year, number, image }) => (
            <article className="cert-card" key={number}>
              {/* Certificate preview image or icon placeholder */}
              <div className="cert-preview">
                {image ? (
                  <img src={image} alt={title} />
                ) : (
                  <FileBadge size={64} strokeWidth={1.2} />
                )}
              </div>

              <div className="cert-info">
                <BadgeCheck size={18} className="cert-check" />
                <h3>{title}</h3>
                <p className="cert-issuer">{issuer}</p>
                <div className="cert-meta">
                  <span>Year: {year}</span>
                  <span>{number}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="cert-note">
          All certificates are verified and registered with the respective
          Government and regulatory authorities of India.
        </p>
      </div>
    </section>
  );
}
