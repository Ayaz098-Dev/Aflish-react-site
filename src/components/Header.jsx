import { ChevronDown, Globe2, LogIn, Menu, Phone, UserPlus, X } from "lucide-react";
import { useState } from "react";
import { brand, navItems, socials } from "../data/constants";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      {/* ── Top Strip ── */}
      <div className="top-strip">
        <div className="container top-strip-inner">
          <div className="social-row">
            {socials.map(({ label, icon: Icon, href }) => (
              <a href={href} aria-label={label} key={label}>
                <Icon size={14} />
              </a>
            ))}
          </div>
          <div className="ticker">
            <strong>News & Updates</strong>
            <span>"Stay Connected and Informed: Empowering Lives, Transforming Communities!"</span>
          </div>
          <a className="phone-pill" href={`tel:${brand.phone.replace(/\s/g, "")}`}>
            <Phone size={15} />
            {brand.phone}
          </a>
        </div>
      </div>

      {/* ── Brand Row ── */}
      <div className="container brand-row">
        <a className="brand-mark" href="#home">
          <img src={brand.logo} alt={`${brand.name} Logo`} />
          <span>{brand.name}</span>
        </a>
        <div className="header-tools">
          <a className="header-button" href="#">
            <UserPlus size={16} />
            Apply For Membership
          </a>
          <a className="header-button header-button-dark" href="#">
            <LogIn size={16} />
            Login
          </a>
          <div className="translate-box">
            <Globe2 size={16} />
            <span>Translate</span>
            <select defaultValue="en" aria-label="Translate">
              <option value="en">English</option>
              <option value="hi">Hindi</option>
            </select>
          </div>
        </div>
        <button
          className="mobile-toggle"
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* ── Main Nav ── */}
      <nav className={`main-nav ${open ? "open" : ""}`}>
        <div className="container nav-inner">
          <span className="menu-label">Menu</span>
          <div className="nav-links">
            {navItems.map((item) => (
              <a
                href={`#${item.toLowerCase().replaceAll(" ", "-").replaceAll("&", "and")}`}
                key={item}
                onClick={() => setOpen(false)}
              >
                {item}
              </a>
            ))}
            <span className="audit-link">
              Audit Report <ChevronDown size={14} />
              <span className="audit-menu">
                <a href="#">Annual Audit Report</a>
                <a href="#">Work Audit Report</a>
              </span>
            </span>
          </div>
          <a className="donate-nav" href="#donation">
            Donate Us
          </a>
        </div>
      </nav>
    </header>
  );
}
