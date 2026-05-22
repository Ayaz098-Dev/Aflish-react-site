import { gallery } from "../data/constants";

export default function Gallery() {
  return (
    <section className="gallery-section" id="our-gallery">
      <div className="container">
        <h2 className="section-title">
          Our <span>Gallery</span>
        </h2>

        <div className="gallery-grid">
          {gallery.map((image) => (
            <figure className="gallery-item" key={image}>
              <img src={`/images/aflish/${image}`} alt="" loading="lazy" />
            </figure>
          ))}
        </div>

        <a className="outline-button" href="#our-gallery">
          See More Images
        </a>
      </div>
    </section>
  );
}
