import { goalCards, goalDetails } from "../data/constants";

export default function Goals() {
  return (
    <section className="goals-section" id="mission-and-vision">
      <div className="container">
        <h2 className="section-title">
          Goals Of <span>AFLISH Group of Companies</span>
        </h2>

        {/* Icon Grid */}
        <div className="goal-grid">
          {goalCards.map(({ title, icon: Icon }) => (
            <article className="goal-card" key={title}>
              <Icon size={52} strokeWidth={1.6} />
              <h3>{title}</h3>
            </article>
          ))}
        </div>

        {/* Detail Panel */}
        <div className="goal-detail-panel">
          <h3>Goals of AFLISH Group of Companies</h3>
          <div className="goal-details">
            {goalDetails.map(({ title, points }) => (
              <article key={title}>
                <h4>{title}</h4>
                <ul>
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
