import { Gamepad2, Youtube, Instagram, ExternalLink } from "lucide-react";

const YOUTUBE_URL = "https://www.youtube.com/@r3habbgaming";
const INSTAGRAM_URL = "https://www.instagram.com/ytrishigamer_/";

const YOUTUBE_LATEST_VIDEO_ID = "N7Pl0ZNslgo";
const YOUTUBE_MORE_VIDEO_IDS = ["OMaGnG9Brvs", "je8CJ3wSvGs"];
const YOUTUBE_EMBED_URL = `https://www.youtube.com/embed/${YOUTUBE_LATEST_VIDEO_ID}?playlist=${YOUTUBE_MORE_VIDEO_IDS.join(",")}`;
const INSTAGRAM_EMBED_URL = "https://www.instagram.com/ytrishigamer_/embed";

export default function BeyondCode() {
  return (
    <section id="beyond-code" className="py-24 px-4 bg-slate-900/10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-sm font-medium text-indigo-400 bg-indigo-400/10 rounded-full border border-indigo-400/20">
            <Gamepad2 className="w-4 h-4" /> Beyond Code &middot; Gaming &amp;
            Content
          </div>
          <h2 className="text-4xl font-bold text-white tracking-tight mb-4">
            After Hours: Gaming &amp;{" "}
            <span className="text-gradient">Creator Life</span>
          </h2>
          <p className="text-slate-400 leading-relaxed">
            When I step away from building AI agentic workflows and scalable APIs, I
            switch gears into gaming, live streams, and short-form content.
            Check out my latest videos, gameplay highlights, and clips across
            YouTube and Instagram.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* YouTube Card */}
          <div className="experience-card p-8 rounded-[2.5rem] card-gradient flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-red-500/10 rounded-xl text-red-400 border border-red-500/20">
                  <Youtube className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    @r3habbgaming
                  </h3>
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-medium">
                    YouTube Channel
                  </p>
                </div>
              </div>

              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="me noopener noreferrer"
                className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-red-600/20 flex items-center gap-2"
              >
                <Youtube className="w-4 h-4" />
                Visit Channel
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Full gameplay sessions, competitive highlights, and gaming streams
              from after-work hours.
            </p>

            <div className="w-full h-[360px] sm:h-[400px] rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 mt-auto">
              <iframe
                src={YOUTUBE_EMBED_URL}
                title="YouTube latest videos from @r3habbgaming"
                className="w-full h-full"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>

          {/* Instagram Card */}
          <div className="experience-card p-8 rounded-[2.5rem] card-gradient flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-pink-500/10 rounded-xl text-pink-400 border border-pink-500/20">
                  <Instagram className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    @ytrishigamer_
                  </h3>
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-medium">
                    Instagram Reels &amp; Clips
                  </p>
                </div>
              </div>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="me noopener noreferrer"
                className="px-5 py-2.5 bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 hover:opacity-90 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-pink-500/20 flex items-center gap-2"
              >
                <Instagram className="w-4 h-4" />
                Follow on Instagram
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Quick gaming reels, clutch moments, and behind-the-scenes clips
              shared straight from my setup.
            </p>

            <div className="w-full h-[360px] sm:h-[400px] rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 mt-auto">
              <iframe
                src={INSTAGRAM_EMBED_URL}
                title="Instagram profile @ytrishigamer_"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
