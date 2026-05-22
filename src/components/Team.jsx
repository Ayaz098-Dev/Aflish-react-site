import PersonCard from "./PersonCard";
import { teamMembers } from "../data/constants";

export default function Team() {
  return (
    <section className="team-section" id="our-team">
      <div className="container">
        <h2 className="section-title">
          Our Team <span>Member</span>
        </h2>

        <div className="team-grid">
          {teamMembers.map((person, index) => (
            <PersonCard
              key={`${person.name}-${index}`}
              name={person.name}
              role={person.role}
              image={person.image}
            />
          ))}
        </div>

        <a className="outline-button" href="#our-team">
          See Full Member List
        </a>
      </div>
    </section>
  );
}
