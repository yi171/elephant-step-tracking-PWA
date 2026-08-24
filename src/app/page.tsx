const pillars = [
  {
    title: "Field Learning",
    text: "We begin by observing, listening, and understanding elephant-related issues in Thailand before defining our action.",
  },
  {
    title: "Practical Action",
    text: "The main project is a specific intervention shaped by real needs, expert feedback, and ethical reflection.",
  },
  {
    title: "Future Continuity",
    text: "The platform documents our process so future students and collaborators can continue the work.",
  },
];

const focusAreas = [
  "Elephant welfare",
  "Veterinary care",
  "Mahout knowledge",
  "Ethical tourism",
  "Human-elephant coexistence",
  "Future student projects",
];

export default function Home() {
  return (
    <main className="bg-[#f4efe6] text-[#1f1a14]">
      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="grid min-h-[75vh] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-6 text-sm uppercase tracking-[0.35em] text-[#8a643f]">
              Thailand · IEx · Elephant Welfare
            </p>

            <h1 className="max-w-6xl text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
              From elephant knowledge to practical action.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-[#4f463b] md:text-xl">
              A student-led project exploring elephant welfare in Thailand
              through field learning, specific intervention, and a continuable
              knowledge platform for future students and collaborators.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/action"
                className="rounded-full bg-[#1f1a14] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#3a3026]"
              >
                View Our Action
              </a>

              <a
                href="/platform"
                className="rounded-full border border-[#1f1a14]/30 px-6 py-3 text-sm font-medium transition hover:bg-[#1f1a14] hover:text-white"
              >
                Explore Platform
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-[#1f1a14]/15 bg-[#e5d6bf] p-6 shadow-sm">
            <div className="flex aspect-[4/5] flex-col justify-between rounded-[1.5rem] border border-[#1f1a14]/20 bg-[#c8b292] p-8">
              <p className="text-sm uppercase tracking-[0.25em]">
                Project Logic
              </p>

              <div className="space-y-4 text-3xl font-semibold">
                <p>Understand</p>
                <p>↓</p>
                <p>Act</p>
                <p>↓</p>
                <p>Continue</p>
              </div>

              <p className="max-w-xs text-sm leading-6 text-[#3e352b]">
                The action creates immediate learning. The platform preserves
                and extends it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#1f1a14]/15 px-6 py-20 md:px-12 lg:px-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8a643f]">
              Project Position
            </p>

            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              Not just a website. A project with action.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-3xl border border-[#1f1a14]/15 bg-white/40 p-6"
              >
                <h3 className="text-2xl font-semibold">{pillar.title}</h3>
                <p className="mt-4 leading-7 text-[#4f463b]">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#1f1a14] px-6 py-20 text-[#f4efe6] md:px-12 lg:px-20">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#d6bc91]">
          Main Question
        </p>

        <h2 className="max-w-5xl text-4xl font-semibold tracking-tight md:text-6xl">
          How can student fieldwork become a responsible starting point for
          long-term elephant welfare action?
        </h2>

        <p className="mt-8 max-w-3xl text-lg leading-8 text-[#d7cbbb]">
          Instead of claiming to solve the whole elephant issue, this project
          focuses on learning carefully, acting specifically, and leaving behind
          a structure that others can continue.
        </p>
      </section>

      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8a643f]">
              Current Focus Areas
            </p>

            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              We are still defining the exact intervention through fieldwork.
            </h2>
          </div>

          <div className="flex flex-wrap content-start gap-4">
            {focusAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-[#1f1a14]/20 px-5 py-3 text-sm"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}