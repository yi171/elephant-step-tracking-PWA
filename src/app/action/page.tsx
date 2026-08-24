import PageHeader from "@/components/sections/PageHeader";
import ActionTimeline from "@/components/sections/ActionTimeline";

const actionPrinciples = [
  {
    title: "Action before platform",
    text: "The platform supports the work, but the main project is still a specific action shaped by field learning.",
  },
  {
    title: "Specific before broad",
    text: "We avoid claiming to solve the whole elephant issue. We look for one meaningful point of intervention.",
  },
  {
    title: "Learning before proposing",
    text: "Each stage of the timeline helps us move from early assumptions toward a more grounded project direction.",
  },
];

export default function ActionPage() {
  return (
    <main className="bg-[#f4efe6] text-[#1f1a14]">
      <PageHeader
        eyebrow="03 · Action"
        title="Our action is still developing through research, meetings, and fieldwork."
        description="This page records how the project moves from initial discussion to field learning in Thailand. The timeline helps us show that the final intervention is not invented suddenly, but grows through a process of learning, reflection, and decision-making."
      />

      <section className="border-t border-[#1f1a14]/15 px-6 py-20 md:px-12 lg:px-20">
        <div className="grid gap-5 md:grid-cols-3">
          {actionPrinciples.map((principle) => (
            <div
              key={principle.title}
              className="rounded-3xl border border-[#1f1a14]/15 bg-white/40 p-7"
            >
              <h2 className="text-2xl font-semibold">{principle.title}</h2>
              <p className="mt-4 leading-7 text-[#4f463b]">
                {principle.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <ActionTimeline />

      <section className="border-t border-[#1f1a14]/15 px-6 py-20 md:px-12 lg:px-20">
        <div className="rounded-[2rem] border border-[#1f1a14]/15 bg-[#e5d6bf] p-8 md:p-12">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8a643f]">
            Current Status
          </p>

          <h2 className="max-w-4xl text-3xl font-semibold tracking-tight md:text-5xl">
            We are now in Thailand, using fieldwork to define the most
            responsible and useful intervention.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#4f463b]">
            The final action may become a prototype, toolkit, guide, spatial
            analysis, documentation system, or collaboration proposal. What
            matters is that it comes from the field, responds to real needs, and
            can be continued after this IEx cycle.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/fieldwork"
              className="rounded-full bg-[#1f1a14] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#3a3026]"
            >
              View Fieldwork Journal
            </a>

            <a
              href="/platform"
              className="rounded-full border border-[#1f1a14]/30 px-6 py-3 text-sm font-medium transition hover:bg-[#1f1a14] hover:text-white"
            >
              Continue to Platform
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}