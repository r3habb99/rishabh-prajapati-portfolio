import { Bot, Layers, Zap } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Bot,
    iconColor: "text-blue-400",
    title: "Efficient AI Models",
    description:
      "Implementing lightweight and highly efficient LLMs for real-time customer engagement and automated decision-making.",
  },
  {
    icon: Layers,
    iconColor: "text-indigo-400",
    title: "Data Pipelines",
    description:
      "Designing RAG (Retrieval-Augmented Generation) architectures to ground AI models in enterprise-specific knowledge.",
  },
  {
    icon: Zap,
    iconColor: "text-emerald-400",
    title: "Agentic Architectures",
    description:
      "Building Node.js microservices capable of handling high-throughput data processing and complex API integrations.",
  },
];

export default function Highlights() {
  return (
    <section className="py-12 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        {HIGHLIGHTS.map(({ icon: Icon, iconColor, title, description }) => (
          <div
            key={title}
            className="p-8 rounded-[2rem] bg-slate-900/50 border border-slate-800"
          >
            <Icon className={`${iconColor} mb-4 w-8 h-8`} />
            <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
