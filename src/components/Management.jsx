import PersonCard from "./PersonCard";
import { management } from "../data/constants";

export default function Management() {
  return (
    <section className="management-section" id="our-management-body">
      <div className="container">
        <h2 className="section-title">
          Our Management <span>Body</span>
        </h2>

        <div className="management-grid">
          {management.map((person, index) => (
            <PersonCard
              key={`${person.name}-${index}`}
              name={person.name}
              role={person.role}
              image={person.image}
            />
          ))}
        </div>

        <a className="outline-button" href="#our-management-body">
          See Full Management Body
        </a>
      </div>
    </section>
  );
}
