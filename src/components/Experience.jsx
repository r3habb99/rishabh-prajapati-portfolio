import { MapPin } from "lucide-react";

const EXPERIENCES = [
  {
    period: "Feb 2025 – Feb 2026",
    company: "Rapidops",
    role: "Junior Software Engineer",
    location: "Ahmedabad, India",
    skills: ["Node.js", "TypeScript", "GCP"],
    bullets: [
      "Architected 30+ scalable REST APIs using TypeScript supporting enterprise applications.",
      "Engineered automated AI-driven migration pipelines for 10k+ records.",
      "Optimized JSON transformations for enterprise CRM integrations.",
    ],
  },
  {
    period: "June 2023 – Aug 2024",
    company: "Brainvire Infotech",
    role: "Associate Software Engineer",
    location: "Ahmedabad, India",
    skills: ["GraphQL", "PostgreSQL", "Express.js"],
    bullets: [
      "Developed high-concurrency GraphQL services and optimized production stability.",
      "Refactored monoliths into performant microservices using Node.js.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-16">
          <h2 className="text-4xl font-bold text-white tracking-tight">
            Professional Experience
          </h2>
          <div className="hidden md:block h-px flex-1 mx-8 bg-slate-800"></div>
        </div>

        <div className="space-y-8">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.company}
              className="experience-card group relative grid md:grid-cols-[1fr_2fr] gap-8 p-8 rounded-[2.5rem] card-gradient"
            >
              <div>
                <div className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
                  {exp.period}
                </div>
                <h3 className="text-3xl font-bold text-white mb-1">
                  {exp.company}
                </h3>
                <p className="text-lg text-slate-400 font-medium mb-4">
                  {exp.role}
                </p>
                <p className="text-sm text-slate-500 flex items-center gap-2 uppercase tracking-widest">
                  <MapPin className="w-4 h-4" /> {exp.location}
                </p>
                <div className="flex flex-wrap gap-2 mt-6">
                  {exp.skills.map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col justify-center border-l border-slate-800/50 md:pl-12">
                <ul className="space-y-4">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-4">
                      <div className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 glow-dot"></div>
                      <p className="text-slate-300">{bullet}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
