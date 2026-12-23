import { Cpu, Database, Server, Code2 } from "lucide-react";

const PROJECTS = [
  {
    icon: Database,
    title: "GenAI Chatbot",
    description:
      "Built a context-aware AI agent using structured internal documentation and custom JS functions to reduce support tickets.",
    tag: "Efficient AI Models",
  },
  {
    icon: Server,
    title: "CBG-Automaton",
    description:
      "An automated invoice processing system achieving 95% data accuracy using multi-model OCR pipelines (Paddle/Tesseract).",
    tag: "Node.js | Python",
  },
  {
    icon: Code2,
    title: "CRM Migration",
    description:
      "High-speed automation for large-scale data sync between legacy platforms and modern headless CRMs.",
    tag: "TypeScript",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-4 bg-slate-900/10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-3">
          <Cpu className="text-blue-500" /> AI &amp; Systems Engineering
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {PROJECTS.map(({ icon: Icon, title, description, tag }) => (
            <div
              key={title}
              className="p-8 rounded-[2rem] bg-slate-900/30 border border-slate-800 hover:bg-slate-900/50 transition-all flex flex-col h-full"
            >
              <div className="p-3 bg-blue-500/10 rounded-xl w-fit mb-6 text-blue-400">
                <Icon />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
              <p className="text-slate-400 text-sm mb-6 flex-grow leading-relaxed">
                {description}
              </p>
              <div className="text-[10px] font-mono text-blue-400/80 uppercase tracking-widest bg-blue-400/5 py-1 px-3 rounded w-fit">
                {tag}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
