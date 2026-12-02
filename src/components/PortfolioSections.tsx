"use client";

import { motion, useReducedMotion } from "framer-motion";

const SKILL_GROUPS = [
  {
    category: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "Python"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Redux", "React Hooks", "Tailwind CSS", "Next.js"],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST API Design",
      "JWT Authentication",
    ],
  },
  {
    category: "Databases",
    items: ["MongoDB", "Mongoose", "PostgreSQL", "Prisma ORM", "Redis"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Postman", "VS Code", "Antigravity", "GitLab"],
  },
  {
    category: "AI-Assisted Development",
    items: [
      "Claude Code",
      "Gemini",
      "Cursor",
      "Google Stitch",
      "GitHub Copilot",
      "Codex",
      "Lovable",
      "Google AI Studio",
    ],
  },
  {
    category: "Integrations",
    items: [
      "Razorpay Payment Gateway",
      "BNB Wallet (Crypto Deposits)",
      "Apache Kafka (Event Integration)",
      "Video Conferencing APIs",
      "Socket.io (Real-Time Features)",
      "Push Notifications",
    ],
  },
];

const EXPERIENCE = [
  {
    role: "MERN Stack Developer",
    company: "WeAlwin Technologies, Madurai",
    period: "05/2025 – 11/2026",
    projects: [
      {
        name: "Pagar – Cryptocurrency Exchange Platform",
        bullets: [
          "Built RESTful APIs (Node.js, Express.js) for wallet management, USDT ↔ PAGAR token conversion, and transaction history, backed by MongoDB.",
          "Used Redis to cache frequently accessed data, reducing database load and improving API response times.",
          "Developed crypto deposit functionality supporting external BNB wallet addresses, and withdrawal workflows to registered platform users and external wallets.",
          "Implemented backend validations for wallet addresses, balances, and transaction consistency to support secure financial operations.",
        ],
      },
      {
        name: "Vaffix – Virtual Conferencing Platform",
        bullets: [
          "Integrated video conferencing functionality into a virtual meeting/webinar platform, enabling live video sessions for hosts and attendees.",
          "Built recurring meeting scheduling functionality, allowing hosts to configure and manage repeat sessions.",
        ],
      },
      {
        name: "Dopamine – Spot & Perpetual Crypto Trading Platform",
        bullets: [
          "Contributed to both frontend and backend development for a spot and perpetual futures cryptocurrency trading platform.",
          "Integrated Apache Kafka-backed trade event data between backend services and the client-facing trading interface for real-time updates.",
        ],
      },
      {
        name: "Pride Jewellery – E-Commerce Platform",
        bullets: [
          "Contributed to a 3-tier e-commerce platform (customer storefront, REST API, admin dashboard) built with Node.js, Express.js, PostgreSQL, and Prisma ORM.",
          "Integrated Razorpay payment gateway with webhook handling for order status updates and inventory synchronization.",
          "Implemented JWT-based authentication with refresh token handling to secure API endpoints.",
          "Built an admin barcode module for inventory lookup and stock updates.",
        ],
      },
    ],
  },
  {
    role: "Process Associate",
    company: "Maticz Technology, Madurai",
    period: "07/2024 – 02/2025",
    bullets: [
      "Worked with XML, HTML, and CSS for structured content.",
      "Gained hands-on experience in workflow optimization and team collaboration.",
    ],
  },
  {
    role: "Intern - Angular Developer",
    company: "Trioangle Minds Technologies, Madurai",
    period: "02/2024 – 03/2024",
    bullets: [
      "Received hands-on training in Angular.js development.",
      "Built small-scale applications and understood component-based architecture.",
    ],
  },
];

const PROJECTS = [
  {
    tag: "Personal Project",
    title: "Multi-Tenant Project Management Tool",
    summary:
      "Designed and built a multi-tenant SaaS-style project management application (Jira/Trello-style), implementing tenant data isolation, role-based permissions, and REST APIs using PostgreSQL, Prisma ORM, NestJS, and React.js.",
    stack: ["NestJS ", "PostgreSQL ", "Prisma ", "React"],
  },
  {
    tag: "WeAlwin Technologies",
    title: "Pagar – Crypto Exchange Platform",
    summary:
      "Wallet management, USDT ↔ PAGAR token conversion, Redis caching, BNB wallet deposits, and internal/external withdrawal workflows with strict balance and address validations.",
    stack: ["Node.js ", "Express.js ", "MongoDB ", "Redis ", "BNB Wallet"],
  },
  {
    tag: "WeAlwin Technologies",
    title: "Dopamine – Crypto Trading Platform",
    summary:
      "Spot and perpetual futures trading platform with Apache Kafka-backed trade event integration between backend services and the client-facing trading UI.",
    stack: ["React.js ", "Node.js ", "Apache Kafka ", "Real-Time "],
  },
  {
    tag: "WeAlwin Technologies",
    title: "Pride Jewellery – 3-Tier E-Commerce",
    summary:
      "Customer storefront, REST API, and admin dashboard with Razorpay webhooks, JWT refresh-token auth, and an admin barcode inventory module.",
    stack: ["Node.js ", "PostgreSQL ", "Prisma ORM ", "Razorpay ", "JWT"],
  },
  {
    tag: "WeAlwin Technologies",
    title: "Vaffix – Virtual Conferencing",
    summary:
      "Virtual meeting and webinar platform featuring live host/attendee video sessions and recurring meeting scheduling.",
    stack: ["Video Conferencing APIs ", "Node.js ", "React.js "],
  },
];

const EDUCATION = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "The American College, Madurai",
    score: "73%",
    period: "2020 – 2023",
  },
  {
    degree: "Higher Secondary (HSC)",
    school: "PKN Higher Secondary School, Madurai",
    score: "67%",
    period: "2019 – 2020",
  },
  {
    degree: "Secondary School (SSLC)",
    school: "Pasumalai Higher Secondary School, Madurai",
    score: "70%",
    period: "2017 – 2018",
  },
];

export default function PortfolioSections() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="portfolio-sections">
      {/* ABOUT */}
      <motion.section
        id="about"
        className="section-shell"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="section-eyebrow">01 // About</p>
        <h2 className="section-heading max-w-[820px]">
          Dhanish Marudhu M — Full Stack Developer
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-[24px]">
          <div className="glass-card md:col-span-7 flex flex-col justify-between gap-[20px]">
            <p className="text-[19px] leading-[1.75] text-white/85">
              Full Stack Developer with{" "}
              <strong className="font-normal text-white">
                1 year 6 months of experience
              </strong>{" "}
              building and maintaining full-stack web applications at a blockchain
              technology company.
            </p>
            <p className="text-[18px] leading-[1.75] text-white/70">
              Skilled in developing scalable RESTful APIs, responsive front-end
              interfaces, and database-driven backend systems using JavaScript,
              TypeScript, Python, Node.js, Express.js, FastAPI, React.js, Next.js,
              MongoDB, Mongoose, PostgreSQL, and Prisma. Strong understanding of
              software development lifecycle, version control, and Agile
              collaboration.
            </p>
          </div>

          <div className="md:col-span-5 grid grid-cols-1 gap-[16px]">
            <div className="glass-card flex items-center justify-between gap-[16px]">
              <div>
                <p className="text-[14px] uppercase tracking-[0.16em] text-white/50 mb-[4px]">
                  Experience
                </p>
                <p className="text-[20px] text-white">1 Year 6 Months</p>
              </div>
              <span className="section-pill">Full Stack</span>
            </div>

            <div className="glass-card flex items-center justify-between gap-[16px]">
              <div>
                <p className="text-[14px] uppercase tracking-[0.16em] text-white/50 mb-[4px]">
                  Location
                </p>
                <p className="text-[20px] text-white">Madurai, India</p>
              </div>
              <span className="section-pill">BCA</span>
            </div>

            <div className="glass-card flex items-center justify-between gap-[16px]">
              <div>
                <p className="text-[14px] uppercase tracking-[0.16em] text-white/50 mb-[4px]">
                  GitHub
                </p>
                <a
                  href="https://github.com/Dhanish18"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[20px] text-white hover:underline underline-offset-4"
                >
                  Dhanish18
                </a>
              </div>
              <span className="section-pill">Open Source</span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* TECHNICAL SKILLS */}
      <motion.section
        id="skills"
        className="section-shell"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="section-eyebrow">02 // Technical Skills</p>
        <h2 className="section-heading">Technologies, Tools &amp; Integrations</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px]">
          {SKILL_GROUPS.map((group) => (
            <article key={group.category} className="glass-card flex flex-col gap-[16px]">
              <h3 className="text-[20px] text-white">{group.category}</h3>
              <div className="flex flex-wrap gap-[8px]">
                {group.items.map((item) => (
                  <span key={item} className="section-pill">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </motion.section>

      {/* EXPERIENCE */}
      <motion.section
        id="experience"
        className="section-shell"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="section-eyebrow">03 // Experience</p>
        <h2 className="section-heading">Work History</h2>

        <div className="flex flex-col gap-[24px]">
          {EXPERIENCE.map((exp) => (
            <article key={`${exp.role}-${exp.company}`} className="glass-card flex flex-col gap-[20px]">
              <div className="flex flex-wrap items-center justify-between gap-[12px]">
                <div>
                  <h3 className="text-[22px] text-white">{exp.role}</h3>
                  <p className="text-[19px] text-white/65">{exp.company}</p>
                </div>
                <span className="section-pill">{exp.period}</span>
              </div>

              {exp.projects ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                  {exp.projects.map((proj) => (
                    <div
                      key={proj.name}
                      className="rounded-[14px] border border-white/15 bg-white/[0.03] p-[18px] flex flex-col gap-[10px]"
                    >
                      <h4 className="text-[19px] text-white">{proj.name}</h4>
                      <ul className="list-disc pl-[18px] flex flex-col gap-[6px] text-[18px] leading-[1.6] text-white/70">
                        {proj.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="list-disc pl-[18px] flex flex-col gap-[6px] text-[19px] leading-[1.65] text-white/75">
                  {exp.bullets?.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </motion.section>

      {/* PROJECTS */}
      <motion.section
        id="projects"
        className="section-shell"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="section-eyebrow">04 // Projects</p>
        <h2 className="section-heading">Personal &amp; Production Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px]">
          {PROJECTS.map((project) => (
            <article
              key={project.title}
              className="glass-card flex flex-col justify-between gap-[20px]"
            >
              <div>
                <div className="mb-[14px]">
                  <span className="section-pill">{project.tag}</span>
                </div>
                <h3 className="text-[21px] text-white mb-[10px]">
                  {project.title}
                </h3>
                <p className="text-[19px] leading-[1.65] text-white/70">
                  {project.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-[8px]">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[14px] px-[10px] py-[5px] rounded-full border border-white/20 text-white/75"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </motion.section>

      {/* EDUCATION */}
      <motion.section
        id="education"
        className="section-shell"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="section-eyebrow">05 // Education</p>
        <h2 className="section-heading">Academic Background</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
          {EDUCATION.map((edu) => (
            <article key={edu.degree} className="glass-card flex flex-col justify-between gap-[16px]">
              <div>
                <p className="text-[14px] uppercase tracking-[0.14em] text-white/50 mb-[8px]">
                  {edu.period}
                </p>
                <h3 className="text-[19px] text-white mb-[6px]">{edu.degree}</h3>
                <p className="text-[18px] text-white/65">{edu.school}</p>
              </div>
              <div>
                <span className="section-pill">{edu.score}</span>
              </div>
            </article>
          ))}
        </div>
      </motion.section>

      {/* CONTACT US */}
      <motion.section
        id="contact"
        className="section-shell"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="section-eyebrow">06 // Contact Us</p>
        <h2 className="section-heading">Get In Touch</h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-[24px]">
          <div className="glass-card md:col-span-5 flex flex-col justify-between gap-[24px]">
            <div className="contact-intro">
              <h3 className="text-[22px] text-white mb-[60px]">
                Dhanish Marudhu M
              </h3>
              <p className="text-[19px] leading-[1.7] text-white/70">
                Full Stack Developer open to full-stack engineering roles,
                blockchain/web3 platforms, and scalable SaaS builds.
              </p>
            </div>

            <div className="contact-details">
              <div className="contact-detail">
                <span className="contact-label">
                  Email
                </span>
                <a
                  href="mailto:dhanishmarudhu@gmail.com"
                  className="hover:underline underline-offset-4"
                >
                  dhanishmarudhu@gmail.com
                </a>
              </div>
              <div className="contact-detail">
                <span className="contact-label">
                  Phone
                </span>
                <a
                  href="tel:+919894018799"
                  className="hover:underline underline-offset-4"
                >
                  +91 9894018799
                </a>
              </div>
              <div className="contact-detail">
                <span className="contact-label">
                  GitHub &amp; Profile
                </span>
                <div className="contact-links">
                  <a
                    href="https://github.com/Dhanish18"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline underline-offset-4"
                  >
                    github.com/Dhanish18
                  </a>
                  <span className="text-white/35">&middot;</span>
                  <span>Dhanish Marudhu</span>
                </div>
              </div>
            </div>
          </div>

          <form
            action="https://formsubmit.co/dhanishmarudhu@gmail.com"
            method="POST"
            target="_blank"
            className="glass-card md:col-span-7 flex flex-col gap-[18px]"
          >
            <input
              type="hidden"
              name="_subject"
              value="New portfolio contact message"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
              <label className="flex flex-col gap-[8px]">
                <span className="text-[15px] text-white/70">Name</span>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your name"
                  className="contact-input"
                />
              </label>

              <label className="flex flex-col gap-[8px]">
                <span className="text-[15px] text-white/70">Email</span>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  className="contact-input"
                />
              </label>
            </div>

            <label className="flex flex-col gap-[8px]">
              <span className="text-[15px] text-white/70">Message</span>
              <textarea
                rows={4}
                name="message"
                required
                placeholder="Write your message..."
                className="contact-input resize-y"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-[16px] pt-[4px]">
              <button type="submit" className="contact-btn">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </motion.section>

      <footer className="site-footer">
        <span>&copy; 2026 Dhanish Marudhu M</span>
        <nav className="footer-socials" aria-label="Contact and social profiles">
          <a
            href="https://wa.me/919894018799"
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            title="WhatsApp"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.2 11.8a8.2 8.2 0 0 1-12.1 7.1L3 20l1.2-4.9a8.2 8.2 0 1 1 16-3.3Z" />
              <path d="M8.3 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4 0 .6l-.6.8c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.8-.7c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.3.4.5 0 .3-.2 1.1-.7 1.5-.5.5-1.1.7-1.8.6-1-.1-2.4-.7-3.9-2-1.2-1.1-2.1-2.5-2.4-3.5-.3-1.1.1-2 .7-2.6Z" />
            </svg>
          </a>
          <a
            href="mailto:dhanishmarudhu@gmail.com"
            aria-label="Email Dhanish"
            title="Email"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m4 7 8 6 8-6" />
            </svg>
          </a>
          <a
            href="https://github.com/Dhanish18"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8.5 19.5c-4.1 1.2-4.1-2-5.7-2.4m11.4 4v-3.1a2.7 2.7 0 0 0-.8-2.1c2.7-.3 5.6-1.3 5.6-6A4.7 4.7 0 0 0 17.7 6.7a4.4 4.4 0 0 0-.1-3.3s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6.2 0C5.6 3.1 4.6 3.4 4.6 3.4a4.4 4.4 0 0 0-.1 3.3 4.7 4.7 0 0 0-1.3 3.3c0 4.7 2.9 5.7 5.6 6a2.7 2.7 0 0 0-.8 2.1v3" />
              <path d="M8.5 19.5v-2" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/dhanish-marudhu-314a2127b"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
              <path d="M7 10v7M7 7v.01M11 17v-7m0 3a3 3 0 0 1 6 0v4" />
            </svg>
          </a>
        </nav>
        <a
          href="/api/resume"
          download
          className="site-footer-link"
        >
          Get Resume ↓
        </a>
        <a href="#top" className="site-footer-link">
          Back to top &uarr;
        </a>
      </footer>
    </div>
  );
}
