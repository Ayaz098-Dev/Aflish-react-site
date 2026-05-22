import { ArrowRight } from "lucide-react";
import { brand } from "../data/constants";

export default function About() {
  return (
    <section className="about-section" id="about-us">
      <div className="container about-layout">
        {/* Logo Box */}
        <div className="about-logo">
          <img src={brand.logo} alt={`${brand.name} Logo`} />
        </div>

        {/* Copy */}
        <div className="about-copy">
          <h2>{brand.name}</h2>
          <p>
            AFLISH Group of Companies is a dynamic, people-centric initiative
            dedicated to building a more empowered, inclusive, and sustainable
            society. Guided by the timeless principles of service, compassion,
            and selfless contribution, we work across diverse sectors to uplift
            the lives of individuals and communities.
          </p>
          <p>
            Our mission is to create real, measurable change by focusing on
            Youth Empowerment, Women Empowerment, Rural Development,
            Environmental Protection, Educational Growth, and Health Advancement.
          </p>
          <p>
            At AFLISH Group of Companies, we don't just talk about
            transformation — we live it. Through our projects, workshops,
            awareness drives, and community programs, we aim to ignite
            leadership, self-reliance, and social responsibility among people.
          </p>
          <a className="red-button" href="#mission-and-vision">
            Know More About Us <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
