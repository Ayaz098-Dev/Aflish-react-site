import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Facebook,
  FileBadge,
  FileCheck2,
  Globe2,
  GraduationCap,
  HandHeart,
  HeartPulse,
  IdCard,
  Instagram,
  Landmark,
  Leaf,
  LogIn,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  TreePine,
  UserPlus,
  UserRound,
  Users,
  UsersRound,
  X,
  Youtube,
} from "lucide-react";
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";



const brand = {
  name: "AFLISH Group of Companies",
  logo: "/images/aflish/logo.png",
  email: "aflishgroup@gmail.com",
  phone: "+91 94702 91110",
  address: "Patna Bihar",
};

const navItems = [
  "Home",
  "About Us",
  "Mission & Vision",
  "Our Management Body",
  "Our Team",
  "Achievements",
  "Certifications",
  "Yojnaye",
  "Press Release",
  "Our Gallery",
  "Contact Us",
];

const socials = [
  { label: "Facebook", icon: Facebook },
  { label: "Instagram", icon: Instagram },
  { label: "Youtube", icon: Youtube },
];

const slides = [
  {
    eyebrow: "Welcome To",
    title: "AFLISH Group of Companies",
    copy:
      `Beginning of a Visionary Journey: The AFLISH Group of Companies was born from a simple but powerful thought: “Every person deserves financial support, equal opportunities, and a better future.” In today’s world, many people struggle to get loans, credit cards, financial approvals, healthcare assistance, business opportunities, and even proper guidance. Thousands of hardworking individuals are rejected by banks due to low income, poor documentation, or lack of financial awareness. AFLISH Group of Companies was created to change this narrative and empower those who have been left behind by traditional systems.`,

    image: "/images/aflish/slide-community.jpg",
  },
  {
    eyebrow: "",
    title: "Vision & Future Goals.",
    copy:
      `To become India’s most trusted company  for social welfare, financial empowerment, and economic development.”
      AFLISH Group of Companies envisions a future where every family has access to financial stability, business opportunities, healthcare support, and educational growth,To uplift society economically, socially, and financially by providing accessible services and opportunities to every individual.”
      
      The company aims to help people in different sectors of life and become a platform where individuals can find support, solutions, and growth opportunities.`,
    image: "/images/aflish/slide-youth.jpg",
  },
  {
    eyebrow: "",
    title: "Services Offered by AFLISH Group of Companies.",
    copy:
      `1. Loan Assistance Services,
       2. Financial Literacy Programs,
       3. E-Commerce Sector,
       4. Property & Real Estate Services,
       5. Franchise Partner Opportunities,
       6. Vehicle Loan Support,
       7. Social Welfare Activities`,  
    image: "/images/aflish/slide-women.jpg",
  },
];

const quickLinks = [
  { title: "Generate ID Card", icon: IdCard },
  { title: "Appointment Letter", icon: FileCheck2 },
  { title: "Generate Certificate", icon: FileBadge },
  { title: "Donate Us", icon: HandHeart },
];

const yojnaye = [
  "आवास योजना",
  "कन्यादान योजना",
  "कन्यादान उपहार योजना",
  "टेन्ट एवं डेकोरेशन योजना",
  "राधास्वामी संगठन नचिकेता छात्रवृति योजना",
  'राधास्वामी "अनाज बैंक" योजना',
  "वाहन योजना",
];

const goalCards = [
  { title: "Youth Empowerment", icon: UsersRound },
  { title: "Women Empowerment", icon: ShieldCheck },
  { title: "Rural Empowerment", icon: Building2 },
  { title: "Environmental Help", icon: TreePine },
  { title: "Education Empowerment", icon: GraduationCap },
  { title: "Health Empowerment", icon: HeartPulse },
];

const goalDetails = [
  ["1. Youth Empowerment Goals", "Create opportunities for young people to build skills, grow in confidence, and become future leaders.", "Provide platforms for youth to participate in social, educational, and entrepreneurial initiatives.", "Support mentorship programs that guide and inspire young minds towards positive life paths."],
  ["2. Women Empowerment Goals", "Promote self-reliance and financial independence among women through skill-building and enterprise support.", "Conduct self-defense, health, and legal awareness sessions to encourage women's safety and empowerment.", "Encourage and support women's active participation in leadership roles and community development."],
  ["3. Rural Empowerment Goals", "Foster sustainable livelihood options in rural communities to reduce migration and strengthen village economies.", "Improve access to technology, education, and healthcare in rural areas to ensure balanced development.", "Empower rural populations to lead local initiatives and become self-sufficient."],

  ["4. Education Empowerment Goals", "Support children, youth, and adults in gaining access to quality education and continuous learning.", "Promote skill-based and digital learning to prepare individuals for the evolving world.", "Work towards reducing barriers to education, ensuring that learning is a right, not a privilege."],
  ["5. Health Empowerment Goals", "Facilitate health awareness programs focused on hygiene, nutrition, and preventive care.", "Organise community health camps to improve well-being in underserved areas.", "Promote mental health awareness and provide access to basic health education and resources."],
];

  const management = [
  {
    name: "Mr. Ishhaque Naqvi (Chairman)",
    role: "Managing Director",
    image: "public\\images\\aflish\\ishhaque-naqvi.jpeg",
  },

  {
   name: "Ms. Nuzhat Naqvi",
    role: "Director",
    image: "public\\images\\aflish\\Nuzhat.jpeg",
  },

  {
    name: "Mr. Mohd Kaif",
    role: "Director",
    image: "public\\images\\aflish\\Kaif.jpeg",
  },

  {
    name: "Mr. Md Danish",
    role: "(Delhi-Incharge)",
    image: "public\\images\\aflish\\Danish.png",
  },

  {
    name: "Mr. Mohd Amir",
    role: "(Media In-Charge)",
    image: "public\\images\\aflish\\Amir.png",
  },

  {
    name: "Ms. Aqsa", 
    role: "(Office Assistant)",
    image: "public\\images\\aflish\\AQSA.png",
  },

  {
    name: "Mr. Umair Ahmad Shamsi",
    role: "District Co-Ordinator (Rampur)",
    image: "public\\images\\aflish\\Umair.png",
  },

  {
    name: "Mr. Mohd Faiz Khan", 
    role: "District Co-Ordinator (Bareilly)",
    image: "public\\images\\aflish\\DSC_0604.JPG.jpeg",
  },

  {
    name: "Ms. Sneha", 
    role: "Office Management Officer",
    image: "public\\images\\aflish\\IMG-20250504-WA0100.jpg.jpeg",
  },

  {
    name: "Mr. Mohd Gulzar", 
    role: "District Co-Ordinator (Moradabad)",
    image: "public\\images\\aflish\\Gulzar.png",
  },
];


const gallery = ["gallery-1.jpg", "gallery-2.jpg", "gallery-3.jpg", "gallery-4.jpg", "gallery-5.jpg", "gallery-6.jpg"];

const donationCauses = [
  { title: "Help For Education", icon: BookOpen },
  { title: "Help For Medical Emergency", icon: HeartPulse },
  { title: "Help For Environment Help", icon: Leaf },
  { title: "Help For Legal Help", icon: Landmark },
  { title: "Help For Social Reforms", icon: Users },
];

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="top-strip">
        <div className="container top-strip-inner">
          <div className="social-row">
            {socials.map(({ label, icon: Icon }) => (
              <a href="#" aria-label={label} key={label}><Icon size={14} /></a>
            ))}
          </div>
          <div className="ticker">
            <strong>News & Updates</strong>
            <span>"Stay Connected and Informed: Empowering Lives, Transforming Communities!"</span>
          </div>
          <a className="phone-pill" href="tel:+919470291110"><Phone size={15} />{brand.phone}</a>
        </div>
      </div>

      <div className="container brand-row">
        <a className="brand-mark" href="#home">
          <img src={brand.logo} alt="Site Logo" />
          <span>{brand.name}</span>
        </a>
        <div className="header-tools">
          <a className="header-button" href="#"><UserPlus size={16} />Apply For Membership</a>
          <a className="header-button header-button-dark" href="#"><LogIn size={16} />Login</a>
          <div className="translate-box"><Globe2 size={16} /><span>Translate This Website</span><select defaultValue="en" aria-label="Translate"><option value="en">English</option><option value="hi">Hindi</option></select></div>
        </div>
        <button className="mobile-toggle" type="button" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>

      <nav className={`main-nav ${open ? "open" : ""}`}>
        <div className="container nav-inner">
          <span className="menu-label">Menu</span>
          <div className="nav-links">
            {navItems.map((item) => (
  <Link
    to={
      item === "Home"
        ? "/"
        : item === "About Us"
        ? "/about"
        : item === "Mission & Vision"
        ? "/goals"
        : item === "Our Management Body"
        ? "/management"
        : item === "Our Team"
        ? "/team"
        : item === "Achievements"
        ? "/achievements"
        : item === "Certifications"
        ? "/certifications"
        : item === "Yojnaye"
        ? "/yojnaye"
        : item === "Press Release"
        ? "/press"
        : item === "Our Gallery"
        ? "/gallery"
        : item === "Contact Us"
        ? "/contact"
        : "/"
    }
    key={item}
    onClick={() => setOpen(false)}
  >
    {item}
  </Link>
))}

 
          </div>
          <a className="donate-nav" href="#donation">Donate Us</a>
        </div>
      </nav>
    </header>
  );
}           


function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setCurrent((index) => (index + 1) % slides.length), 5200);
    return () => window.clearInterval(timer);
  }, []);

  const move = (direction) => setCurrent((index) => (index + direction + slides.length) % slides.length);
  const active = slides[current];

  return (
    <section className="hero-slider" id="home">
      {slides.map((slide, index) => <img className={`hero-slide-image ${index === current ? "active" : ""}`} src={slide.image} alt="" key={slide.image} />)}
      <div className="hero-overlay" />
      <div className="container hero-content">
        <p>{active.eyebrow || `Slide ${current + 1}`}</p>
        <h1>{active.title}</h1>
      <span style={{ whiteSpace: "pre-line" }}>
  {active.copy}
</span>
      </div>
      <button className="slider-arrow slider-prev" type="button" aria-label="Previous slide" onClick={() => move(-1)}><ChevronLeft size={28} /></button>
      <button className="slider-arrow slider-next" type="button" aria-label="Next slide" onClick={() => move(1)}><ChevronRight size={28} /></button>
      <div className="slider-dots">{slides.map((slide, index) => <button className={index === current ? "active" : ""} type="button" aria-label={`Go to slide ${index + 1}`} onClick={() => setCurrent(index)} key={slide.title} />)}</div>
    </section>
  );
}

function SectionTitle({ children }) {
  return <h2 className="section-title">{children}</h2>;
}

function QuickLinks() {
  return (
    <section className="quick-section">
      <div className="container">
        <SectionTitle>Quick Links</SectionTitle>
        <div className="quick-grid">
          {quickLinks.map(({ title, icon: Icon }) => <a className="quick-card" href={title === "Donate Us" ? "#donation" : "#"} key={title}><Icon size={46} strokeWidth={1.7} /><h3>{title}</h3></a>)}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section" id="about-us">
      <div className="container about-layout">
        <div className="about-logo"><img src={brand.logo} alt="Site Logo" /></div>
        <div className="about-copy">
          <h2>AFLISH Group of Companies</h2>
          <p>AFLISH Group of Companies was born from a simple but powerful thought:
“Every person deserves financial support, equal opportunities, and a better future.”
In today’s world, many people struggle to get loans, credit cards, financial approvals, healthcare assistance, business opportunities, and even proper guidance. Thousands of hardworking individuals are rejected by banks due to low income, poor documentation, or lack of financial awareness.
The founders of AFLISH Group of Companies observed these problems closely and decided to create an organization that would bridge the gap between people and opportunities.
Thus, AFLISH Group of Companies was established to become a trusted support system for society.</p>
          <p>AFLISH Group of Companies is not just a company; it is a mission to support people, uplift communities, and create opportunities for every individual who dreams of a better future.
</p>
          <p>AFLISH Group of Companies is a fast-growing private company incorporated on 21st July, 2024 under the Ministry of Corporate Affairs (MCA), Government of India.
The company is registered with the Corporate Identification Number (CIN): U68200DL2024PTC434374 and is registered under RoC-Delhi II as a Non-Government group of Companies.
authorities :
Mr. I.N. Naqvi (Managing Director)
Mr. Mohd Kaif (Director)
Ms. Nuzhat Naqvi (Director)

Their mission is to create opportunities for people who are financially weak, neglected by banking systems, or struggling to achieve their dreams.

Vision Statement
“To become India’s most trusted company  for social welfare, financial empowerment, and economic development.”

Services Offered by AFLISH Group of Companies:

1. Loan Assistance Services
AFLISH Group of Companies helps individuals who face difficulties in obtaining loans from banks or financial institutions.

Services Include:
Personal Loan Assistance
Business Loan Guidance
Vehicle Loan Support
Property Loan Assistance
Financial Consultation
Loan Waiver Support Awareness
The company aims to help people fulfill their dreams of business growth, home ownership, and financial stability.

2. Credit Card Services

AFLISH Group of Companies supports eligible individuals by guiding them regarding:
Credit Card Assistance
Financial Documentation
Banking Awareness
Credit Management Support

3. E-Commerce Sector
The company also works in the field of e-commerce by promoting digital business opportunities and online growth.
Objectives:
Supporting small businesses
Promoting online selling
Encouraging digital entrepreneurship
Helping youth generate income online

4. Property & Real Estate Services


5. Franchise Partner Opportunities


6. Vehicle Loan Support


7. Social Welfare Activities
AFLISH Group of Companies also focuses on:
Education Support
Healthcare Awareness
Economic Development
Employment Opportunities
Financial Awareness Programs
The company believes that social progress is the foundation of a stronger nation</p>
          <a className="red-button" href="#about-us">Know More About Us <ArrowRight size={17} /></a>
        </div>
        <aside className="yojnaye-panel" id="yojnaye">
          <h3>Yojnaye</h3>
          <ul>{yojnaye.map((item) => <li key={item}><CheckCircle2 size={16} /><a href="#yojnaye">{item}</a></li>)}</ul>
        </aside>
      </div>
    </section>
  );
}

function Goals() {
  return (
    <section className="goals-section" id="mission-and-vision">
      <div className="container">
        <SectionTitle>Goals Of <span>AFLISH Group of Companies</span></SectionTitle>
        <div className="goal-grid">{goalCards.map(({ title, icon: Icon }) => <article className="goal-card" key={title}><Icon size={52} strokeWidth={1.6} /><h3>{title}</h3></article>)}</div>
        <div className="goal-detail-panel">
          <h3>
             Transforming Lives Through
          <span> Empowerment & Opportunities</span>
          </h3>
          <div className="goal-details">
            {goalDetails.map(([title, ...points]) => <article key={title}><h4>{title}</h4><ul>{points.map((point) => <li key={point}>{point}</li>)}</ul></article>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function PersonGrid({ id, title, people, button }) {
  return (
    <section className={id === "our-team" ? "team-section" : "management-section"} id={id}>
      <div className="container">
        <SectionTitle>{title}</SectionTitle>
        <div className={id === "our-team" ? "team-grid" : "management-grid"}>
          {people.map((person, index) => (
            <article className="person-card" key={`${person.name}-${index}`}>
              <div className="person-avatar">

           {person.image ? (

          <img
            src={person.image}
            alt={person.name}
          />

            ) : (

              <UserRound size={38} />

             )}
        </div>

              <h3>{person.name}</h3>
              <p>{person.role}</p>
              <span>{brand.name}</span>
            </article>
          ))}
        </div>
        <a className="outline-button" href={`#${id}`}>{button}</a>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="gallery-section" id="our-gallery">
      <div className="container">
        <SectionTitle>Our <span>Gallery</span></SectionTitle>
        <div className="gallery-grid">{gallery.map((image) => <figure className="gallery-item" key={image}><img src={`/images/aflish/${image}`} alt="" /></figure>)}</div>
        <a className="outline-button" href="#our-gallery">See More Images</a>
      </div>
    </section>
  );
}

function Donation() {
  return (
    <section className="donation-section" id="donation">
      <div className="container">
        <SectionTitle>Donate For Smile</SectionTitle>
        <div className="donation-grid">{donationCauses.map(({ title, icon: Icon }) => <article className="donation-card" key={title}><Icon size={42} strokeWidth={1.6} /><h3>{title}</h3><a className="small-red-button" href="#donation">Donate Now <ArrowRight size={14} /></a></article>)}</div>
        <a className="contact-cta" id="contact-us" href="#contact-us">Contact Us Now</a>
      </div>
    </section>
  );
}

function Footer() {
  const columns = [
    ["About", "Home", "About Us", "Mission & Vision", "Our Management Body", "Our Team"],
    ["Quick Links", "Achievements", "Certifications", "Yojnaye", "Press Release", "Our Gallery"],
    ["Policies", "Terms & Conditions", "Refund & Return Policy", "Privacy Policy"],
  ];

  return (
    <footer className="footer">
      <div className="social-band"><div className="container"><h3>Follow Us On Social Media</h3><div className="social-icons">{socials.map(({ label, icon: Icon }) => <a href="#" aria-label={label} key={label}><Icon size={20} /></a>)}</div></div></div>
      <div className="container footer-grid">
        <div className="footer-logo"><img src={brand.logo} alt="Site Logo" /></div>
        {columns.map(([title, ...links]) => <div className="footer-column" key={title}><h4>{title}</h4>{links.map((link) => <a href="#" key={link}>{link}</a>)}</div>)}
        <div className="footer-column footer-contact">
          <h4>Contact Details</h4>
          {[[brand.phone, Phone], [brand.phone, BadgeCheck], [brand.email, Mail], [brand.address, MapPin]].map(([label, Icon], index) => <p key={`${label}-${index}`}><Icon size={17} />{label}</p>)}
        </div>
      </div>
      <div className="footer-bottom"><p>Copyrights © 2026,  Rights Reserved by&nbsp; <b>{brand.name}.||</b> <b>Designed And Developed By Ayaz</b></p></div>
    </footer>
  );
}


function ContactUsPage() {
  return (
    <section className="contact-page-section">
      <div className="container">

        <div className="contact-page-header">
          <h1>
            Contact <span>Us</span>
          </h1>

          <p>
            We'd love to hear from you. Reach out to AFLISH Group
            of Companies for any help or support.
          </p>
        </div>

        <div className="contact-page-layout">

          <div className="contact-page-info">

            <div className="contact-info-card">
              <Phone size={24} />

              <div>
                <h3>Phone Number</h3>

                <a href="tel:+919470291110">
                  +91 94702 91110
                </a>
              </div>
            </div>

            <div className="contact-info-card">
              <Mail size={24} />

              <div>
                <h3>Email Address</h3>

                <a href="mailto:aflishgroup@gmail.com">
                  aflishgroup@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-info-card">
              <MapPin size={24} />

              <div>
                <h3>Office Address</h3>

                <p>Patna Bihar, India</p>
              </div>
            </div>

          </div>

          <form className="contact-page-form">

            <div className="form-grid">

              <div className="form-group">
                <label>Full Name</label>

                <input
                  type="text"
                  placeholder="Enter your name"
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>

                <input
                  type="email"
                  placeholder="Enter your email"
                />
              </div>

            </div>

            <div className="form-group">
              <label>Message</label>

              <textarea
                rows="6"
                placeholder="Write your message"
              />
            </div>

            <button
              type="submit"
              className="contact-submit-btn"
            >
              Send Message
            </button>

          </form>

        </div>
      </div>
    </section>
  );
}


function App() {
  return (
    <BrowserRouter>
      <Header />
     <Routes>

  <Route
  path="/"
  element={
    <main>
      <Hero />
      <QuickLinks />
      <About />
      <Goals />

      <PersonGrid
        id="our-management-body"
        title={<>Our Management <span>Body</span></>}
        people={management}
        button="See Full Management Body"
      />

      <Gallery />

      <PersonGrid
        id="our-team"
        title={<>Our Team <span>Member</span></>}
        people={[
          ["Name", "(Member)"],
          ["Name", "(Member)"],
          ["Name", "(Member)"],
          ["Name", "(Member)"],
        ]}
        button="See Full Member List"
      />

      <Donation />
    </main>
  }
/>

  <Route
    path="/about"
    element={<About />}
  />

  <Route
    path="/goals"
    element={<Goals />}
  />

  <Route
    path="/management"
    element={
      <PersonGrid
        id="our-management-body"
        title={<>Our Management <span>Body</span></>}
        people={management}
        button="See Full Management Body"
      />
    }
  />

  <Route
    path="/gallery"
    element={<Gallery />}
  />

  <Route
    path="/team"
    element={
      <PersonGrid
        id="our-team"
        title={<>Our Team <span>Member</span></>}
        people={[
          ["Name", "(Member)"],
          ["Name", "(Member)"],
          ["Name", "(Member)"],
          ["Name", "(Member)"],
        ]}
        button="See Full Member List"
      />
    }
  />

  <Route
    path="/donation"
    element={<Donation />}
  />

  <Route
    path="/contact"
    element={<ContactUsPage />}
  />

</Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
