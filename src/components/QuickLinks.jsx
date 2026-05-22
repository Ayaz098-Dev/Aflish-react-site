import { quickLinks } from "../data/constants";

export default function QuickLinks() {
  return (
    <section className="quick-section">
      <div className="container">
        <h2 className="section-title">Quick Links</h2>
        <div className="quick-grid">
          {quickLinks.map(({ title, icon: Icon }) => (
            <a
              className="quick-card"
              href={title === "Donate Us" ? "#donation" : "#"}
              key={title}
            >
              <Icon size={46} strokeWidth={1.7} />
              <h3>{title}</h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
