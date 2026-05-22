import { ArrowRight, Calendar, Tag } from "lucide-react";
import { pressReleases } from "../data/constants";

export default function PressRelease() {
  return (
    <section className="press-section" id="press-release">
      <div className="container">
        <h2 className="section-title">
          Press <span>Release</span>
        </h2>

        <div className="press-grid">
          {pressReleases.map(({ date, title, description, image, tag }) => (
            <article className="press-card" key={title}>
              {/* Image or placeholder */}
              <div className="press-image">
                {image ? (
                  <img src={image} alt={title} />
                ) : (
                  <div className="press-image-placeholder" />
                )}
                <span className="press-tag">
                  <Tag size={12} />
                  {tag}
                </span>
              </div>

              <div className="press-body">
                <p className="press-date">
                  <Calendar size={14} />
                  {date}
                </p>
                <h3>{title}</h3>
                <p>{description}</p>
                <a className="press-read-more" href="#press-release">
                  Read More <ArrowRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <a className="outline-button" href="#press-release">
          View All Press Releases
        </a>
      </div>
    </section>
  );
}
