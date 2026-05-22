import { CheckCircle2 } from "lucide-react";
import { yojnaye } from "../data/constants";

export default function Yojnaye() {
  return (
    <section className="yojnaye-section" id="yojnaye">
      <div className="container">
        <h2 className="section-title">
          हमारी <span>योजनाएँ</span>
        </h2>
        <p className="yojnaye-intro">
          AFLISH Group of Companies अपने सदस्यों और समाज के लिए अनेक
          कल्याणकारी योजनाएँ चलाता है। इन योजनाओं का उद्देश्य समाज के हर
          वर्ग तक सहायता और सुविधाएँ पहुँचाना है।
        </p>

        <div className="yojnaye-grid">
          {yojnaye.map((item, index) => (
            <article className="yojnaye-card" key={item}>
              <div className="yojnaye-number">{String(index + 1).padStart(2, "0")}</div>
              <div className="yojnaye-content">
                <CheckCircle2 size={20} />
                <h3>{item}</h3>
              </div>
            </article>
          ))}
        </div>

        <a className="outline-button" href="#contact-us">
          अधिक जानकारी के लिए सम्पर्क करें
        </a>
      </div>
    </section>
  );
}
