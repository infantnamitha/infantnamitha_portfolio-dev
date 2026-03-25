import { NextRequest, NextResponse } from "next/server";

const PORTFOLIO = {
  name: "Infant Namitha A",
  location: "Chennai, India",
  email: "infantnamitha368@gmail.com",
  github: "https://github.com/infantnamitha",
  linkedin: "https://linkedin.com/in/infant-namitha-a-1117493a7",
  roles: ["Software Trainer", "Full Stack Python Developer"],
  summary:
    "Software Trainer and Full Stack Python Developer with expertise in Python, Django, Flask, and modern web technologies. Experienced in designing training curricula, mentoring students through real-time projects, and building scalable web applications.",
  skills: {
    Frontend: ["HTML5", "CSS3", "JavaScript"],
    Backend: ["Python", "Django", "Flask", "REST APIs"],
    Database: ["MySQL", "MongoDB"],
    Tools: ["Git", "GitHub", "Microsoft Azure", "VS Code"],
  },
  experience: [
    "Software Trainer at Fit Academy (Chennai) — Present: Designing curriculum, mentoring students, delivering Python & Django training.",
    "Full Stack Python Certification at Elysium Academy (Aug–Dec 2025): Intensive training in Django, Flask, REST APIs, and deployment.",
    "Process Engineer at Hiya Tech Solution Pvt. Ltd. (Jun 2024–Jul 2025): Data analysis, production monitoring, cross-functional collaboration.",
  ],
  projects: [
    "Sales CRM System — Django, Python, MySQL: Full CRM with lead management, role-based access, and dashboard analytics.",
    "Grievance Portal — Flask, Python, MySQL: Complaint management with admin dashboards, status workflows, and auth.",
    "VendorHub Marketplace — Django, Python, MySQL: Multi-vendor e-commerce with product listings and order management.",
    "AI Resume Analyzer — Python, Flask, NLP: ATS compatibility checker with keyword extraction and skill gap analysis.",
    "DevConnect Hub — Django, WebSockets, React, PostgreSQL: Real-time developer collaboration platform.",
  ],
  education: "B.Sc. Information Technology, Fatima College, Kamarajar University (2021–2024) — 75%",
  certifications: [
    "AI Primer — Infosys Springboard",
    "App Development — Tech-Funda",
    "Python for Beginners — SkillUp",
    "Full Stack Python Development — Elysium Academy",
  ],
};

function matchIntent(msg: string): string {
  const lower = msg.toLowerCase();

  if (lower.match(/\b(hi|hello|hey|greet|howdy|sup)\b/)) {
    return `Hello! 👋 I'm Namitha's portfolio assistant. I can tell you about her skills, projects, experience, or how to get in touch. What would you like to know?`;
  }

  if (lower.match(/\b(who|about|introduce|yourself|namitha|tell me)\b/)) {
    return `${PORTFOLIO.name} is a ${PORTFOLIO.roles.join(" & ")} based in ${PORTFOLIO.location}.\n\n${PORTFOLIO.summary}\n\nShe's open to new opportunities — feel free to reach out at ${PORTFOLIO.email}!`;
  }

  if (lower.match(/\b(skill|tech|stack|know|expertise|proficient|language|framework|tool)\b/)) {
    const lines = Object.entries(PORTFOLIO.skills)
      .map(([cat, items]) => `• ${cat}: ${items.join(", ")}`)
      .join("\n");
    return `Here are Namitha's technical skills:\n\n${lines}\n\nShe's especially strong in Python backend development with Django and Flask! 🐍`;
  }

  if (lower.match(/\b(project|build|built|made|work|portfolio|app|crm|grievance|vendor|resume|devconnect)\b/)) {
    const list = PORTFOLIO.projects.map((p) => `• ${p}`).join("\n\n");
    return `Namitha has built 5 notable projects:\n\n${list}\n\nCheck them out on her GitHub: ${PORTFOLIO.github}`;
  }

  if (lower.match(/\b(experience|job|work|company|trainer|fit academy|elysium|hiya|career|role)\b/)) {
    const list = PORTFOLIO.experience.map((e) => `• ${e}`).join("\n\n");
    return `Namitha's professional journey:\n\n${list}`;
  }

  if (lower.match(/\b(education|degree|college|university|study|academic|bsc|b\.sc)\b/)) {
    return `📚 Education:\n${PORTFOLIO.education}\n\nCertifications:\n${PORTFOLIO.certifications.map((c) => `• ${c}`).join("\n")}`;
  }

  if (lower.match(/\b(contact|email|reach|hire|connect|linkedin|github|social)\b/)) {
    return `You can reach Namitha at:\n\n📧 Email: ${PORTFOLIO.email}\n💼 LinkedIn: ${PORTFOLIO.linkedin}\n🐙 GitHub: ${PORTFOLIO.github}\n📍 Location: ${PORTFOLIO.location}\n\nShe's open to full-stack developer roles, training partnerships, and freelance projects!`;
  }

  if (lower.match(/\b(certif|certified|course|badge)\b/)) {
    return `Namitha holds these certifications:\n${PORTFOLIO.certifications.map((c) => `• ${c}`).join("\n")}`;
  }

  if (lower.match(/\b(python|django|flask|mysql|mongodb|azure|git|javascript)\b/)) {
    return `Yes! Namitha is proficient in that technology. Her core stack is Python (Django + Flask) for backend, MySQL/MongoDB for databases, and HTML/CSS/JavaScript for frontend. She also has Microsoft Azure experience for deployment.`;
  }

  if (lower.match(/\b(available|hire|open|opportunit|freelance|job|position|role)\b/)) {
    return `Namitha is currently open to opportunities! 🎯\n\nBest ways to reach her:\n📧 ${PORTFOLIO.email}\n💼 ${PORTFOLIO.linkedin}\n\nShe's interested in full-stack developer roles, training collaborations, and freelance web projects.`;
  }

  return `That's a great question! I can tell you about Namitha's:\n\n• **Skills** — Python, Django, Flask, MySQL, and more\n• **Projects** — CRM, Grievance Portal, AI Resume Analyzer, etc.\n• **Experience** — Trainer & developer roles\n• **Contact** — How to get in touch\n\nWhat would you like to know?`;
}

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();
    if (!message || typeof message !== "string") {
      return NextResponse.json({ reply: "Please send a valid message." }, { status: 400 });
    }
    const reply = matchIntent(message);
    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ reply: "Something went wrong. Please try again." }, { status: 500 });
  }
}
