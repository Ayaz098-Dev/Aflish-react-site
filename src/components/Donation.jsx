import { ArrowRight } from "lucide-react";
import { donationCauses } from "../data/constants";

export default function Donation() {
  return (
    <section className="donation-section" id="donation">
      <div className="container">
        <h2 className="section-title">Donate For Smile</h2>

        <div className="donation-grid">
          {donationCauses.map(({ title, icon: Icon }) => (
            <article className="donation-card" key={title}>
              <Icon size={42} strokeWidth={1.6} />
              <h3>{title}</h3>
              <a className="small-red-button" href="#donation">
                Donate Now <ArrowRight size={14} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
