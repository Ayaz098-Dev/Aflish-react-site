import {
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  FileCheck2,
  FileBadge,
  GraduationCap,
  HandHeart,
  HeartPulse,
  IdCard,
  Landmark,
  Leaf,
  ShieldCheck,
  TreePine,
  Users,
  UsersRound,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";

export const brand = {
  name: "AFLISH Group of Companies",
  logo: "/images/aflish/logo.png",
  email: "aflishgroup@gmail.com",
  phone: "+91 94702 91110",
  address: "Patna Bihar",
};

export const navItems = [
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

export const socials = [
  { label: "Facebook", icon: Facebook, href: "#" },
  { label: "Instagram", icon: Instagram, href: "#" },
  { label: "Youtube", icon: Youtube, href: "#" },
];

export const slides = [
  {
    eyebrow: "Welcome To",
    title: "AFLISH Group of Companies",
    copy: "Welcome to AFLISH Group of Companies - a compassionate community committed to building a better tomorrow. Join us as we work hand in hand to empower youth, uplift women, develop rural areas, protect the environment, and ensure education and healthcare reach every corner.",
    image: "/images/aflish/slide-community.jpg",
  },
  {
    eyebrow: "",
    title: "Shaping Future Leaders.",
    copy: "At AFLISH Group of Companies, we believe young people are the architects of the future. We are dedicated to nurturing their talents, boosting their confidence, and creating platforms where they can grow, lead, and transform society.",
    image: "/images/aflish/slide-youth.jpg",
  },
  {
    eyebrow: "",
    title: "Healthy Communities, Stronger Nations.",
    copy: "When women are empowered, entire communities flourish. We work to create opportunities for women to thrive, become financially independent, and lead change in their families and societies with courage and dignity.",
    image: "/images/aflish/slide-women.jpg",
  },
];

export const quickLinks = [
  { title: "Generate ID Card", icon: IdCard },
  { title: "Appointment Letter", icon: FileCheck2 },
  { title: "Generate Certificate", icon: FileBadge },
  { title: "Donate Us", icon: HandHeart },
];

export const yojnaye = [
  "आवास योजना",
  "कन्यादान योजना",
  "कन्यादान उपहार योजना",
  "टेन्ट एवं डेकोरेशन योजना",
  "राधास्वामी संगठन नचिकेता छात्रवृति योजना",
  'राधास्वामी "अनाज बैंक" योजना',
  "वाहन योजना",
];

export const goalCards = [
  { title: "Youth Empowerment", icon: UsersRound },
  { title: "Women Empowerment", icon: ShieldCheck },
  { title: "Rural Empowerment", icon: Building2 },
  { title: "Environmental Help", icon: TreePine },
  { title: "Education Empowerment", icon: GraduationCap },
  { title: "Health Empowerment", icon: HeartPulse },
];

export const goalDetails = [
  {
    title: "1. Youth Empowerment Goals",
    points: [
      "Create opportunities for young people to build skills, grow in confidence, and become future leaders.",
      "Provide platforms for youth to participate in social, educational, and entrepreneurial initiatives.",
      "Support mentorship programs that guide and inspire young minds towards positive life paths.",
    ],
  },
  {
    title: "2. Women Empowerment Goals",
    points: [
      "Promote self-reliance and financial independence among women through skill-building and enterprise support.",
      "Conduct self-defense, health, and legal awareness sessions to encourage women's safety and empowerment.",
      "Encourage and support women's active participation in leadership roles and community development.",
    ],
  },
  {
    title: "3. Rural Empowerment Goals",
    points: [
      "Foster sustainable livelihood options in rural communities to reduce migration and strengthen village economies.",
      "Improve access to technology, education, and healthcare in rural areas to ensure balanced development.",
      "Empower rural populations to lead local initiatives and become self-sufficient.",
    ],
  },
  {
    title: "4. Environmental Goals",
    points: [
      "Promote tree plantation, green living, and sustainable practices to nurture and protect the environment.",
      "Lead cleanliness drives, waste management awareness, and plastic-free campaigns across communities.",
      "Educate society about climate change and inspire eco-friendly lifestyle choices.",
    ],
  },
  {
    title: "5. Education Empowerment Goals",
    points: [
      "Support children, youth, and adults in gaining access to quality education and continuous learning.",
      "Promote skill-based and digital learning to prepare individuals for the evolving world.",
      "Work towards reducing barriers to education, ensuring that learning is a right, not a privilege.",
    ],
  },
  {
    title: "6. Health Empowerment Goals",
    points: [
      "Facilitate health awareness programs focused on hygiene, nutrition, and preventive care.",
      "Organise community health camps to improve well-being in underserved areas.",
      "Promote mental health awareness and provide access to basic health education and resources.",
    ],
  },
];

// ── Management Body ─────────────────────────────────────────────
// To add a real photo: set image: "/images/aflish/person-name.jpg"
export const management = [
  { name: "Mr. Ishhaque Naqvi (Chairman)", role: "Managing Director", image: null },
  { name: "Mr. Mohd Kaif", role: "Director", image: null },
  { name: "Ms. Nuzhat Naqvi", role: "Director", image: null },
  { name: "Mr. Md Danish", role: "Delhi Incharge", image: null },
  { name: "Mr. Mohd Amir", role: "Media In-Charge", image: null },
  { name: "Ms. Aqsa", role: "Office Assistant", image: null },
  { name: "Mr. Umair Ahmad Shamsi", role: "District Co-Ordinator (Rampur)", image: null },
  { name: "Mr. Mohd Faiz Khan", role: "District Co-Ordinator (Bareilly)", image: null },
  { name: "Ms. Sneha", role: "Office Management Officer", image: null },
  { name: "Mr. Mohd Gulzar", role: "District Co-Ordinator (Moradabad)", image: null },
];

// ── Our Team ─────────────────────────────────────────────────────
// Add/edit members here. image: "/images/aflish/team-member.jpg" or null
export const teamMembers = [
  { name: "Member Name", role: "Volunteer", image: null },
  { name: "Member Name", role: "Volunteer", image: null },
  { name: "Member Name", role: "Volunteer", image: null },
  { name: "Member Name", role: "Volunteer", image: null },
];

// ── Achievements ─────────────────────────────────────────────────
export const achievementStats = [
  { number: "10,000+", label: "Members Enrolled" },
  { number: "500+", label: "Events Organized" },
  { number: "25+", label: "Districts Covered" },
  { number: "50+", label: "Awards Won" },
];

export const achievementCards = [
  {
    year: "2024",
    title: "Best NGO of the Year",
    description: "Recognised by the State Government of Bihar for outstanding contribution to rural development and women empowerment.",
    icon: BriefcaseBusiness,
  },
  {
    year: "2023",
    title: "Youth Empowerment Excellence",
    description: "Awarded for successfully training over 5,000 youth across Bihar in skill development programs.",
    icon: UsersRound,
  },
  {
    year: "2023",
    title: "Green India Initiative Award",
    description: "Honoured for planting over 10,000 trees across rural Bihar as part of environmental awareness campaigns.",
    icon: TreePine,
  },
  {
    year: "2022",
    title: "Education for All Recognition",
    description: "Received national recognition for providing scholarship support to 1,200+ underprivileged students.",
    icon: GraduationCap,
  },
  {
    year: "2022",
    title: "Health Camp Excellence Award",
    description: "Organised 100+ free health camps benefitting over 20,000 people in underserved communities.",
    icon: HeartPulse,
  },
  {
    year: "2021",
    title: "Community Leadership Award",
    description: "Felicitated for pioneering community leadership initiatives across 15 districts of Bihar.",
    icon: ShieldCheck,
  },
];

// ── Certifications ────────────────────────────────────────────────
export const certifications = [
  {
    title: "NGO Registration Certificate",
    issuer: "Government of India",
    year: "2020",
    number: "REG/2020/12345",
    image: null, // "/images/aflish/cert-ngo.jpg"
  },
  {
    title: "FCRA Certification",
    issuer: "Ministry of Home Affairs",
    year: "2021",
    number: "FCRA/2021/56789",
    image: null,
  },
  {
    title: "12A Tax Exemption",
    issuer: "Income Tax Department",
    year: "2021",
    number: "12A/2021/98765",
    image: null,
  },
  {
    title: "80G Certificate",
    issuer: "Income Tax Department",
    year: "2021",
    number: "80G/2021/43210",
    image: null,
  },
  {
    title: "ISO 9001:2015 Certified",
    issuer: "Bureau of Indian Standards",
    year: "2022",
    number: "ISO/2022/11223",
    image: null,
  },
  {
    title: "CSR Registration",
    issuer: "Ministry of Corporate Affairs",
    year: "2022",
    number: "CSR/2022/33445",
    image: null,
  },
];

// ── Press Release ─────────────────────────────────────────────────
export const pressReleases = [
  {
    date: "March 15, 2026",
    title: "AFLISH Group Launches Mega Health Camp in Patna",
    description: "AFLISH Group of Companies organised a free mega health camp in Patna, providing medical services to over 2,000 underprivileged citizens from across Bihar.",
    image: "/images/aflish/press-1.jpg",
    tag: "Health",
  },
  {
    date: "February 10, 2026",
    title: "Youth Skill Development Programme Inaugurated",
    description: "A new skill development programme was launched for 500 youth in Muzaffarpur, covering digital literacy, entrepreneurship, and vocational training.",
    image: "/images/aflish/press-2.jpg",
    tag: "Education",
  },
  {
    date: "January 26, 2026",
    title: "Tree Plantation Drive on Republic Day",
    description: "AFLISH volunteers planted 1,000 saplings across 10 districts of Bihar on Republic Day as part of the Green Bihar initiative.",
    image: "/images/aflish/press-3.jpg",
    tag: "Environment",
  },
  {
    date: "December 5, 2025",
    title: "Women Empowerment Workshop Held in Darbhanga",
    description: "A two-day women empowerment workshop was held in Darbhanga, focusing on self-reliance, legal rights, and financial independence for 300+ women.",
    image: "/images/aflish/press-4.jpg",
    tag: "Women",
  },
  {
    date: "November 20, 2025",
    title: "Annual Scholarship Distribution Ceremony",
    description: "Scholarships were distributed to 400 meritorious students from low-income families at the annual function held at the AFLISH headquarters in Patna.",
    image: "/images/aflish/press-5.jpg",
    tag: "Education",
  },
  {
    date: "October 2, 2025",
    title: "Swachh Bharat Campaign Across 10 Districts",
    description: "On Gandhi Jayanti, AFLISH volunteers conducted cleanliness drives across 10 Bihar districts, covering over 200 villages in a single day.",
    image: "/images/aflish/press-6.jpg",
    tag: "Environment",
  },
];

// ── Gallery ───────────────────────────────────────────────────────
export const gallery = [
  "gallery-1.jpg",
  "gallery-2.jpg",
  "gallery-3.jpg",
  "gallery-4.jpg",
  "gallery-5.jpg",
  "gallery-6.jpg",
];

// ── Donation ──────────────────────────────────────────────────────
export const donationCauses = [
  { title: "Help For Education", icon: BookOpen },
  { title: "Help For Medical Emergency", icon: HeartPulse },
  { title: "Help For Environment Help", icon: Leaf },
  { title: "Help For Legal Help", icon: Landmark },
  { title: "Help For Social Reforms", icon: Users },
];
