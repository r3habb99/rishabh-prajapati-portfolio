import { Sparkles, Github } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-sm font-medium text-emerald-400 bg-emerald-400/10 rounded-full border border-emerald-400/20">
          <Sparkles className="w-4 h-4" /> Leveraging Efficient AI Models for
          Automation
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight">
          <span className="block text-xl md:text-2xl text-blue-400 font-semibold tracking-normal mb-4">
            Rishabh Prajapati &middot; Software Developer
          </span>
          Building the <span className="text-blue-500">Backbone</span> of
          Intelligence.
        </h1>
        <p className="text-xl md:text-2xl text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed">
          I&apos;m{" "}
          <span className="text-slate-100 font-semibold">
            Rishabh Prajapati
          </span>
          , an Software Developer in Ahmedabad, India, crafting{" "}
          <span className="text-blue-400">scalable systems</span> and{" "}
          <span className="text-indigo-400">AI-powered pipelines</span>.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#experience"
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-500/25"
          >
            View Work
          </a>
          <a
            href="https://github.com/r3habb99"
            target="_blank"
            rel="me noopener noreferrer"
            className="px-8 py-3 bg-slate-800/50 hover:bg-slate-800 text-white font-semibold rounded-xl transition-all border border-slate-700 flex items-center gap-2"
          >
            <Github className="w-5 h-5" /> GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
