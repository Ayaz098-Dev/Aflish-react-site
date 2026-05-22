import { BadgeCheck, Mail, MapPin, Phone } from "lucide-react";
import { brand, socials } from "../data/constants";

const columns = [
  {
    title: "About",
    links: ["Home", "About Us", "Mission & Vision", "Our Management Body", "Our Team"],
  },
  {
    title: "Quick Links",
    links: ["Achievements", "Certifications", "Yojnaye", "Press Release", "Our Gallery"],
  },
  {
    title: "Policies",
    links: ["Terms & Conditions", "Refund & Return Policy", "Privacy Policy"],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      {/* Social Band */}
      <div className="social-band">
        <div className="container">
          <h3>Follow Us On Social Media</h3>
          <div className="social-icons">
            {socials.map(({ label, icon: Icon, href }) => (
              <a href={href} aria-label={label} key={label}>
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Grid */}
      <div className="container footer-grid">
        <div className="footer-logo">
          <img src={brand.logo} alt={`${brand.name} Logo`} />
        </div>

        {columns.map(({ title, links }) => (
          <div className="footer-column" key={title}>
            <h4>{title}</h4>
            {links.map((link) => (
              <a
                href={`#${link.toLowerCase().replaceAll(" ", "-").replaceAll("&", "and")}`}
                key={link}
              >
                {link}
              </a>
            ))}
          </div>
        ))}

        <div className="footer-column footer-contact">
          <h4>Contact Details</h4>
          {[
            [brand.phone, Phone],
            [brand.phone, BadgeCheck],
            [brand.email, Mail],
            [brand.address, MapPin],
          ].map(([label, Icon], index) => (
            <p key={`${label}-${index}`}>
              <Icon size={17} />
              {label}
            </p>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>
          Copyrights © 2026, Rights Reserved by&nbsp;{brand.name}.&nbsp;||
          Designed And Developed By{" "}
          <a href="http://www.winggosoft.com">Winggo Soft +91 9140 724426</a>
        </p>
      </div>
    </footer>
  );
}
