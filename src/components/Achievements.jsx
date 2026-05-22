import { achievementCards, achievementStats } from "../data/constants";

export default function Achievements() {
  return (
    <section className="achievements-section" id="achievements">
      <div className="container">
        <h2 className="section-title">
          Our <span>Achievements</span>
        </h2>

        {/* Stats Counter Row */}
        <div className="stats-row">
          {achievementStats.map(({ number, label }) => (
            <div className="stat-item" key={label}>
              <strong>{number}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        {/* Achievement Cards */}
        <div className="achievement-grid">
          {achievementCards.map(({ year, title, description, icon: Icon }) => (
            <article className="achievement-card" key={title}>
              <div className="achievement-icon">
                <Icon size={36} strokeWidth={1.6} />
              </div>
              <div className="achievement-body">
                <span className="achievement-year">{year}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
