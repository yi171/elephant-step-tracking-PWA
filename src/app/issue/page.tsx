import PageHeader from "@/components/sections/PageHeader";
import IssueBubbleMap from "@/components/sections/IssueBubbleMap";

const issueLayers = [
  {
    number: "01",
    title: "Elephant welfare is not isolated",
    text: "Welfare is connected to health, tourism, labour, space, conservation, and the everyday relationship between elephants and humans.",
  },
  {
    number: "02",
    title: "Knowledge is scattered",
    text: "Academic research, veterinary knowledge, mahout experience, NGO work, and student projects often exist in separate places.",
  },
  {
    number: "03",
    title: "Action needs context",
    text: "Without understanding the system, even well-intended projects can become shallow, temporary, or disconnected from real needs.",
  },
];

const systemFactors = [
  "Animal welfare",
  "Veterinary care",
  "Mahout labour",
  "Tourism economy",
  "Visitor behaviour",
  "Sanctuary operation",
  "Human-elephant conflict",
  "Local communities",
  "Public agencies",
  "University research",
];

const projectGaps = [
  {
    title: "No clear entry point",
    text: "Students entering the topic often do not know where to begin, what to read, who to speak to, or how to act responsibly.",
  },
  {
    title: "Limited continuity",
    text: "Many student projects end when the course ends, even when the research, field relationships, and design opportunities could continue.",
  },
  {
    title: "Weak connection between research and action",
    text: "Information may exist, but it is not always translated into practical project directions, tools, prototypes, or future briefs.",
  },
];

export default function IssuePage() {
  return (
    <main className="bg-[#f4efe6] text-[#1f1a14]">
      <PageHeader
        eyebrow="01 · The Issue"
        title="Elephant welfare is not one problem. It is a connected system."
        description="In Thailand, elephant-related issues involve animal welfare, veterinary care, mahout livelihoods, tourism, conservation, public policy, and local communities. Before proposing any intervention, our project begins by mapping how these issues connect."
      />

      <section className="border-t border-[#1f1a14]/15 px-6 py-20 md:px-12 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8a643f]">
              Why This Matters
            </p>

            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              The challenge is not only caring. It is knowing how to act.
            </h2>
          </div>

          <div className="space-y-5">
            {issueLayers.map((item) => (
              <div
                key={item.number}
                className="grid gap-5 rounded-3xl border border-[#1f1a14]/15 bg-white/40 p-6 md:grid-cols-[80px_1fr]"
              >
                <p className="text-sm uppercase tracking-[0.3em] text-[#8a643f]">
                  {item.number}
                </p>

                <div>
                  <h3 className="text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-[#4f463b]">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <IssueBubbleMap />

      <section className="bg-[#1f1a14] px-6 py-20 text-[#f4efe6] md:px-12 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#d6bc91]">
              System View
            </p>

            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              Each issue belongs to a wider network of people, institutions, and
              environments.
            </h2>
          </div>

          <div>
            <p className="max-w-2xl text-lg leading-8 text-[#d7cbbb]">
              Our issue map does not try to simplify the elephant problem into
              one cause or one solution. Instead, it helps us see where a
              student-led project can responsibly enter the system without
              ignoring the people and practices already involved.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {systemFactors.map((factor) => (
                <span
                  key={factor}
                  className="rounded-full border border-white/20 px-5 py-3 text-sm text-[#f4efe6]"
                >
                  {factor}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-12 lg:px-20">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8a643f]">
          Project Gap
        </p>

        <h2 className="max-w-5xl text-4xl font-semibold tracking-tight md:text-6xl">
          Information exists, but it is not always organized for responsible
          action.
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {projectGaps.map((gap) => (
            <div
              key={gap.title}
              className="rounded-3xl border border-[#1f1a14]/15 bg-[#e5d6bf] p-7"
            >
              <h3 className="text-2xl font-semibold">{gap.title}</h3>
              <p className="mt-4 leading-7 text-[#4f463b]">{gap.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[#1f1a14]/15 px-6 py-20 md:px-12 lg:px-20">
        <div className="rounded-[2rem] border border-[#1f1a14]/15 bg-white/40 p-8 md:p-12">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8a643f]">
            Our Position
          </p>

          <h2 className="max-w-4xl text-3xl font-semibold tracking-tight md:text-5xl">
            We do not begin by claiming to solve the elephant issue. We begin by
            learning where a specific action could be useful.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#4f463b]">
            This issue page becomes the foundation for the rest of the project.
            It helps us move from broad concern to focused action, from
            scattered information to structured knowledge, and from a short-term
            student project to something that future collaborators can continue.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/fieldwork"
              className="rounded-full bg-[#1f1a14] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#3a3026]"
            >
              Continue to Fieldwork
            </a>

            <a
              href="/action"
              className="rounded-full border border-[#1f1a14]/30 px-6 py-3 text-sm font-medium transition hover:bg-[#1f1a14] hover:text-white"
            >
              View Our Action
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}