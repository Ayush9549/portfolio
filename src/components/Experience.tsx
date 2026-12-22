"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import React from "react";

interface ExperienceItem {
  year: string;
  role: string;
  company: string;
  desc: string;
  points: string[];
  tags: string[];
}

const experiences: ExperienceItem[] = [
  {
    year: "Dec 2025 - Present",
    role: "Full Stack Developer & DevOps",
    company: "We Are Engineer (WAE)",
    desc: "Owning the full delivery cycle of 10+ web and mobile products: coding, testing, deployment, databases and app releases.",
    points: [
      "Built a Supabase to AWS migration kit (74 tables, 76 users, 143 files) and verified every table by row count and content hash.",
      "Set up daily encrypted S3 backups with tested restores, and hardened the EC2 server (SSH key-only, fail2ban, closed DB ports).",
      "Built a GitHub Actions pipeline for Growati: tests, Docker build to ECR, ECS deploy with OIDC and one-click rollback.",
      "Ship 8+ Android and iOS apps with Expo EAS and Capacitor, and automate workflows with n8n."
    ],
    tags: ["AWS", "Docker", "GitHub Actions", "Supabase", "PostgreSQL", "Expo EAS", "n8n"]
  },
  {
    year: "Oct 2024 - Oct 2025",
    role: "WordPress Developer",
    company: "We Are Engineer (WAE)",
    desc: "Built client websites and learned the MERN stack alongside, which led to the full-stack role.",
    points: [
      "Built and deployed WordPress sites with customised themes and plugins.",
      "Moved into MERN development and shipped FestBuzz, ShareItClub and other products."
    ],
    tags: ["WordPress", "PHP", "MongoDB", "Express", "React", "Node.js"]
  },
  {
    year: "Jul 2023 - Nov 2023",
    role: "PHP Developer",
    company: "Doctecq Technologies",
    desc: "Built a dental clinic management system.",
    points: [
      "Appointment booking, patient records and lab orders with role-based access.",
      "Added a ChatGPT feature, a light/dark theme toggle and QR code booking."
    ],
    tags: ["PHP", "MySQL", "JavaScript", "ChatGPT API"]
  },
  {
    year: "Feb 2023 - May 2023",
    role: "Front-End Developer (Internship)",
    company: "Techsolv IT Service",
    desc: "Built responsive pages for a clinic website.",
    points: [
      "Responsive pages with HTML, CSS, Bootstrap and JavaScript.",
      "Helped connect the admin panel to the patient-facing screens."
    ],
    tags: ["HTML", "CSS", "Bootstrap", "JavaScript"]
  }
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative w-full bg-[#050816] py-24 border-b border-line overflow-hidden"
    >
      {/* Background radial accent glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-7xl min-[1900px]:max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col gap-16">
        {/* Title */}
        <div className="flex flex-col items-center text-center gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold">
            My Journey
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white tracking-tight uppercase">
            Experience
          </h2>
          <div className="w-12 h-[2px] bg-accent/80 rounded mt-1" />
        </div>

        {/* Vertical Timeline container */}
        <div className="relative w-full max-w-5xl mx-auto mt-8 flex flex-col gap-12">
          {/* Animated vertical timeline line */}
          <div className="absolute left-[20px] md:left-1/2 top-4 bottom-4 w-[2px] bg-line/60 -translate-x-1/2" />

          {experiences.map((exp, idx) => {
            const isLeft = idx % 2 === 0;

            return (
              <div
                key={exp.role + exp.company}
                className={`group relative w-full flex flex-col md:flex-row items-start justify-between min-h-[220px] ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Center timeline bullet with pulsing halo ring */}
                <div className="absolute left-[20px] md:left-1/2 w-9 h-9 rounded-full border border-line bg-[#0F172A] -translate-x-1/2 z-10 flex items-center justify-center font-mono text-[11px] font-bold text-accent transition-all duration-300 group-hover:border-accent">
                  <div className="absolute inset-0 rounded-full border border-accent/20 scale-110 group-hover:scale-125 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none" />
                  0{idx + 1}
                </div>

                {/* Main Card (takes left or right side) */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className={`w-[calc(100%-50px)] md:w-[45%] ml-12 md:ml-0 bg-[#0F172A]/70 backdrop-blur-sm border border-line/60 rounded-2xl p-6 md:p-8 hover:border-accent/40 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden`}
                  style={{
                    boxShadow: "none",
                  }}
                >
                  {/* Subtle glassmorphic radial background glow on card hover */}
                  <div className="absolute -right-16 -top-16 w-32 h-32 bg-accent/5 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  {/* Header metadata */}
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="font-mono text-[11px] text-accent/90 border border-accent/30 bg-accent/5 px-2.5 py-0.5 rounded-full flex items-center gap-1.5 font-bold uppercase tracking-wider">
                      <Calendar size={10} />
                      {exp.year}
                    </span>
                  </div>

                  {/* Company */}
                  <p className="font-mono text-sm text-accent font-bold uppercase tracking-wider flex items-center gap-2 mb-1">
                    <Briefcase size={14} />
                    {exp.company}
                  </p>

                  {/* Role Title */}
                  <h3 className="font-display text-xl font-bold text-white uppercase tracking-tight mb-2">
                    {exp.role}
                  </h3>

                  {/* Short description */}
                  <p className="text-secondary text-sm leading-relaxed mb-4 font-sans border-l border-line/40 pl-3">
                    {exp.desc}
                  </p>

                  {/* Key Contributions checklist */}
                  <ul className="flex flex-col gap-2.5 mb-6 text-xs text-secondary/90 font-sans">
                    {exp.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2 leading-relaxed">
                        <CheckCircle2 size={13} className="text-accent flex-shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technology tag badges */}
                  <div className="flex flex-wrap gap-1.5 border-t border-line/40 pt-4">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] text-secondary/90 bg-[#1e293b]/40 hover:bg-[#1e293b]/70 border border-line rounded px-2 py-0.5 transition-colors duration-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Right Side spacer on desktop */}
                <div className="hidden md:block w-[45%]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
