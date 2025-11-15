const itinerary = [
  {
    day: "Day 1",
    title: "Sunset Arrival",
    description: "Touch down in Santorini and capture blue hour hues over Oia’s cliffside domes.",
  },
  {
    day: "Day 2",
    title: "Aegean Cruise",
    description: "Sail a private catamaran, drift through volcanic coves, and record golden light reflections.",
  },
  {
    day: "Day 3",
    title: "Flavor Quest",
    description: "Enjoy a guided food crawl through Fira—local chefs, night markets, and candlelit tables.",
  },
  {
    day: "Day 4",
    title: "Caldera Hike",
    description: "Hike the rim at sunrise, break for a caldera picnic, and glide the camera along sweeping vistas.",
  },
  {
    day: "Day 5",
    title: "Farewell Finale",
    description: "Wrap with a rooftop brunch and a final aerial-style reveal of the Aegean horizon.",
  },
];

const filmSpecs = [
  { label: "Resolution", value: "4K UHD (3840 × 2160)" },
  { label: "Frame Rate", value: "Cinematic 24 fps" },
  { label: "Duration", value: "5 s teaser reel" },
  { label: "Color Treatment", value: "Sunrise sapphire LUT + warm highlights" },
];

const sceneBoard = [
  {
    timecode: "00:00 — Establishing",
    punchline: "Glowing horizon transitions from dawn to full sunlight.",
    detail:
      "Animated gradients emulate a drone reveal, setting the Aegean mood with warm light rays sweeping the sea.",
  },
  {
    timecode: "00:02 — Story Title",
    punchline: "Santorini Escape title overlay anchors the narrative.",
    detail:
      "Bold typography pulses gently with the soundtrack beat, introducing the journey with refined motion design.",
  },
  {
    timecode: "00:03 — Daily Chapters",
    punchline: "Each day’s headline floats in as a cinematic lower-third.",
    detail:
      "Layered panel animates in sync with your captured footage, leaving ample space for B-roll or drone passes.",
  },
  {
    timecode: "00:04 — Signature Ending",
    punchline: "Progress bar glides to completion and prompts the final toast.",
    detail:
      "Call-to-action locks the story with a final flare, perfect for sharing on socials or big-screen showcase.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100 antialiased">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-24 h-[520px] w-[520px] rounded-full bg-cyan-400/20 blur-[160px]" />
        <div className="absolute right-0 top-0 h-[420px] w-[420px] -translate-y-1/2 translate-x-1/3 rounded-full bg-purple-500/10 blur-[200px]" />
      </div>

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 pb-28 pt-16 lg:px-10">
        <section className="grid gap-12 lg:grid-cols-[1.35fr,1fr]">
          <div className="space-y-10">
            <div className="space-y-6">
              <p className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.35em] text-cyan-300/80">
                Trip Film Commission
                <span className="h-px w-16 bg-cyan-300/40" />
              </p>
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                High-fidelity 4K travel reel crafted for your Santorini escape.
              </h1>
              <p className="max-w-2xl text-lg text-slate-300">
                A cinematic teaser designed for large displays and social premieres. The sequence blends stylized
                gradients with itinerary callouts, ready for overlaying live footage from your journey.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {filmSpecs.map((spec) => (
                <div key={spec.label} className="rounded-3xl border border-slate-800/80 bg-slate-900/60 p-6 shadow-lg">
                  <p className="text-sm uppercase tracking-widest text-slate-400">{spec.label}</p>
                  <p className="mt-3 text-lg font-medium text-white">{spec.value}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-cyan-400/40 transition hover:bg-cyan-300 hover:shadow-cyan-300/50"
                href="/media/trip-highlights.mp4"
                download
              >
                Download 4K Master
              </a>
              <a
                className="inline-flex items-center justify-center rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/80 hover:text-white"
                href="#itinerary"
              >
                Explore storyboard
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -m-6 rounded-[36px] border border-slate-200/10 bg-slate-800/50 blur-3xl" />
            <div className="relative overflow-hidden rounded-[32px] border border-slate-700/60 bg-slate-900/70 shadow-[0_45px_90px_-45px_rgba(15,23,42,0.8)]">
              <video
                src="/media/trip-highlights.mp4"
                controls
                preload="metadata"
                playsInline
                className="h-full w-full object-cover"
                poster="/poster/santorini-frame.jpg"
              >
                Your browser does not support the video tag.
              </video>
              <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs tracking-[0.3em] uppercase text-slate-100/80 backdrop-blur">
                Mastered in 4K
              </div>
            </div>
          </div>
        </section>

        <section id="itinerary" className="grid gap-12 lg:grid-cols-[1fr,1.25fr]">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/70">Narrative Arc</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Storyboarded days on the island</h2>
            <p className="text-lg text-slate-300">
              Each chapter is synchronized with the on-screen overlays in the reel. Swap in your captured footage to
              elevate the experience or present this sequence standalone as a teaser before the full film.
            </p>
            <div className="rounded-3xl border border-slate-800/70 bg-slate-900/50 p-6 text-sm text-slate-300">
              <p className="font-semibold text-white">Director’s Note</p>
              <p className="mt-3">
                The motion cues are timed to 110 BPM; drop in an upbeat lounge or cinematic score and the typography will
                appear perfectly choreographed.
              </p>
            </div>
          </div>

          <ol className="relative space-y-6 border-l border-slate-800/70 pl-8">
            <div className="absolute left-[-9px] top-1 h-4 w-4 rounded-full border border-cyan-200/80 bg-cyan-400 shadow shadow-cyan-400/40" />
            {itinerary.map((stop, index) => (
              <li key={stop.day} className="group relative rounded-3xl border border-transparent bg-slate-900/40 p-6 transition hover:border-cyan-300/40 hover:shadow-[0_24px_40px_-20px_rgba(14,165,233,0.45)]">
                <span className="absolute left-[-40px] top-7 h-px w-6 bg-slate-700 transition group-hover:bg-cyan-300/70" />
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200/70">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{stop.day}</span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-white">{stop.title}</h3>
                <p className="mt-3 text-slate-300">{stop.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/70">Scene Treatment</p>
              <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Edit-ready highlights</h2>
            </div>
            <a
              href="/media/trip-highlights.mp4"
              download
              className="inline-flex items-center justify-center rounded-full border border-cyan-300/70 px-5 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200 transition hover:border-cyan-200 hover:text-white"
            >
              Grab MP4
            </a>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {sceneBoard.map((scene) => (
              <article
                key={scene.timecode}
                className="group relative overflow-hidden rounded-3xl border border-slate-800/70 bg-slate-900/50 p-8 transition hover:border-cyan-300/40"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-300/0 via-transparent to-cyan-400/10 opacity-0 transition group-hover:opacity-100" />
                <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">{scene.timecode}</p>
                <h3 className="mt-4 text-xl font-semibold text-white">{scene.punchline}</h3>
                <p className="mt-3 text-sm text-slate-300">{scene.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden rounded-[40px] border border-cyan-300/20 bg-gradient-to-br from-cyan-500/15 via-slate-900 to-purple-500/10 p-12 shadow-[0_45px_90px_-50px_rgba(56,189,248,0.55)]">
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Ready for your personal footage drop?
            </h2>
            <p className="text-lg text-slate-200">
              Swap in your raw clips, add your soundtrack of choice, and publish. This master exports perfectly to LED
              walls, projectors, and modern 4K TVs without additional grading.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:hello@santorini-escape.film"
                className="inline-flex items-center justify-center rounded-full bg-white/90 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-white"
              >
                Deliver assets
              </a>
              <a
                href="/media/trip-highlights.mp4"
                download
                className="inline-flex items-center justify-center rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white/90 transition hover:bg-white/10 hover:text-white"
              >
                Download teaser
              </a>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-20 -top-24 h-[420px] w-[420px] rounded-full bg-white/15 blur-[200px]" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[180px]" />
        </section>
      </main>
    </div>
  );
}
