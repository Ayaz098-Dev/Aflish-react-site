import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { slides } from "../data/constants";

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(
      () => setCurrent((i) => (i + 1) % slides.length),
      5200
    );
    return () => window.clearInterval(timer);
  }, []);

  const move = (dir) =>
    setCurrent((i) => (i + dir + slides.length) % slides.length);

  const active = slides[current];

  return (
    <section className="hero-slider" id="home">
      {slides.map((slide, index) => (
        <img
          className={`hero-slide-image ${index === current ? "active" : ""}`}
          src={slide.image}
          alt=""
          key={slide.image}
        />
      ))}
      <div className="hero-overlay" />

      <div className="container hero-content">
        {active.eyebrow && <p>{active.eyebrow}</p>}
        <h1>{active.title}</h1>
        <span>{active.copy}</span>
      </div>

      <button
        className="slider-arrow slider-prev"
        type="button"
        aria-label="Previous slide"
        onClick={() => move(-1)}
      >
        <ChevronLeft size={28} />
      </button>
      <button
        className="slider-arrow slider-next"
        type="button"
        aria-label="Next slide"
        onClick={() => move(1)}
      >
        <ChevronRight size={28} />
      </button>

      <div className="slider-dots">
        {slides.map((slide, index) => (
          <button
            className={index === current ? "active" : ""}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => setCurrent(index)}
            key={slide.title}
          />
        ))}
      </div>
    </section>
  );
}
