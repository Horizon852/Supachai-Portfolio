// ข้อมูลทั้งหมดของเว็บอยู่ที่ไฟล์นี้ แก้ที่นี่ที่เดียวได้เลย
export const profile = {
  name: "Supachai Butsua",
  role: "Full Stack Developer",
  email: "supachaibutsua@gmail.com",
  github: "https://github.com/Horizon852",
  linkedin: "https://www.linkedin.com/in/supachai-butsua-816159340/",
  cv: "/Supachai_Butsua_CV.pdf", // ไฟล์อยู่ที่ public/Supachai_Butsua_CV.pdf
  photo: "", // ใส่รูปไว้ที่ public/images/profile.jpg แล้วเปลี่ยนเป็น "/images/profile.jpg"
};

export const nav: [string, string][] = [
  ["About", "#about"], ["Work", "#work"], ["Stack", "#stack"],
  ["Projects", "#projects"], ["Activity", "#activity"], ["Contact", "#contact"],
];

export const about = {
  reveal:
    "Computer Engineering graduate from Srinakharinwirot University. During my internship at depa I built the Check Status feature for ODOS, used by over 7,000 applicants. I enjoy designing and building both the interface and the services behind it.",
  extra: "I use ChatGPT and Claude to debug, understand errors and learn new frameworks faster.",
  stats: [["7,000+", "Applicants on Check Status"], ["5", "Developers in the team"], ["5", "Featured projects"]],
  education: {
    logo: "/images/swu.png",
    school: "Srinakharinwirot University",
    detail: "Faculty of Engineering, Computer Engineering · 2022 – 2026",
    courses: "Relevant courses: Web Technology Laboratory, Database, Data Structures",
  },
};

// ใช้ **คำ** เพื่อไฮไลต์ตัวอักษรสีฟ้า
export const experience = {
  logo: "/images/depa.png",
  org: "depa",
  full: "Digital Economy Promotion Agency",
  period: "Jun 2025 – Oct 2025",
  tags: ["Internship", "Bangkok, Thailand"],
  role: "Web Developer Internship",
  visible: 3, // จำนวนข้อที่โชว์ก่อนกด "show more"
  bullets: [
    "Designed and developed the **Check Status** feature for the ODOS platform (7,000+ applicants, ~880 in the final round), letting applicants track their results in real time.",
    "Built backend logic and REST APIs with **Node.js** / **Express.js** to return application status from **MySQL**.",
    "Developed the responsive front end with **React.js**, JavaScript and **Tailwind CSS**, and designed the UX/UI so applicants get a clear view of their status.",
    "Tested and fixed bugs before release and supported the mentor with deployment.",
    "Worked with a team of 5 developers to deliver on schedule; also maintained WordPress content for the Smart City.",
  ],
  tech: ["React.js", "JavaScript", "Tailwind CSS", "Node.js", "Express.js", "MySQL"],
};

export const stack = [
  { name: "Languages", items: ["HTML", "CSS", "JavaScript", "TypeScript", "SQL", "Python"] },
  { name: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  { name: "Backend", items: ["Node.js", "Express.js"] },
  { name: "Databases", items: ["MySQL"] },
  { name: "Tools & DevOps", items: ["Git", "GitHub", "Postman", "Figma", "Docker", "VS Code"] },
];

export type Project = {
  title: string; subtitle: string; desc: string; color: string; tech: string[];
  year: string | null; image: string | null; live: string | null; source: string | null;
};

// live: ใส่ลิงก์เว็บที่ deploy แล้ว (ถ้าเป็น null จะไม่โชว์ปุ่ม Live)
export const projects: Project[] = [
  { title: "ODOS Summer Camp", subtitle: "Application status tracking", color: "#ffe600", year: "2025", image: "/images/odos.jpg",
    desc: "Check Status feature for the ODOS platform, where applicants follow their results (passed / not passed) in real time. Used by 7,000+ applicants, ~880 in the final round.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express.js", "MySQL"], live: "https://odos.thaigov.go.th/", source: "https://github.com/ODOS-DEPA" },
  { title: "Asset Management", subtitle: "Asset tracking for organizations", color: "#4a90ff", year: "2026", image: "/images/asset.jpg",
    desc: "Web app for managing assets: asset list, borrow / return, search & filter and reports.",
    tech: ["Next.js", "TypeScript", ".NET", "PostgreSQL", "RabbitMQ", "Docker"], live: null, source: "https://github.com/Sinyonar0623/Asset-Management-System" },
  { title: "SafePassage", subtitle: "QR-based visitor entry", color: "#43b36a", year: "2023", image: "/images/safepassage.jpg",
    desc: "Safer entry for gated homes. The homeowner issues a QR code to each visitor, and only visitors with the code can come in.",
    tech: ["React", "Tailwind CSS", "Node.js", "SQL"], live: null, source: "https://github.com/zunzureal/SafePassage" },
  { title: "AI Resume Screening", subtitle: "AI-powered resume screening", color: "#b18cff", year: "2026", image: null,
    desc: "Parses resumes and ranks candidates against job requirements.",
    tech: ["Next.js", "Tailwind CSS", "Python", "Typhoon OCR", "Groq API"], live: null, source: "https://github.com/Sinyonar0623/Agentic-Ai-Assisted-Screening-Resume" },
  { title: "Sweet Sips", subtitle: "Online drink & bakery shop", color: "#ff6f7d", year: "2024", image: "/images/sweetsips.jpg",
    desc: "E-commerce site with product browsing, a shopping cart and order management.",
    tech: ["React", "Tailwind CSS", "Node.js", "MySQL"], live: "https://stellular-clafoutis-f82a0a.netlify.app/", source: null },
];

export const activities = [
  { year: "2024", title: "Git and GitHub Training", desc: "Version control, collaborative coding and project management.", when: "November" },
  { year: "2024", title: "Security Workshop", desc: "Threat identification, secure coding practices and network protection.", when: "October" },
  { year: "2023", title: "Essential SQL for Everyone", desc: "Certificate from borntoDev (Open Access Academy).", when: "10 September" },
  { year: "2023", title: "UX/UI Design Workshop", desc: "User research, wireframing and prototyping with Figma.", when: "May" },
  { year: "—", title: "UX Design for Mobile Applications Development", desc: "Certificate from Mahidol University.", when: "" },
];
