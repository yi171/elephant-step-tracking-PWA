import Link from "next/link";
import PageHeader from "@/components/sections/PageHeader";

const partnerGroups = [
  {
    title: "Academic Partners",
    examples: "Chiang Mai University, NUS, future IEx teams",
    role: "Support research framing, student continuity, field learning, and future project development.",
  },
  {
    title: "Public / Conservation Institutions",
    examples: "Thai elephant-related public agencies and conservation centres",
    role: "Provide institutional knowledge, long-term context, and possible pathways for responsible collaboration.",
  },
  {
    title: "Veterinary Experts",
    examples: "Elephant hospitals, wildlife vets, care specialists",
    role: "Guide healthcare-related questions, lifting support, recovery needs, and animal welfare considerations.",
  },
  {
    title: "Mahouts and Caregivers",
    examples: "Mahouts, sanctuary staff, elephant handlers",
    role: "Contribute practical knowledge, daily care experience, and grounded feedback on what is actually useful.",
  },
  {
    title: "Sanctuaries and Field Sites",
    examples: "Elephant camps, sanctuaries, rescue centres",
    role: "Offer real contexts where fieldwork, observation, and future design testing may take place.",
  },
  {
    title: "Future Students",
    examples: "IEx students, design students, research groups",
    role: "Continue the project through new field notes, briefs, prototypes, and partner relationships.",
  },
];

const collaborationSteps = [
  {
    number: "01",
    title: "Identify shared interests",
    text: "We first clarify where our project direction overlaps with the needs of researchers, caregivers, vets, or institutions.",
  },
  {
    number: "02",
    title: "Learn before proposing",
    text: "Before asking for support or access, we need to understand what work is already being done and where student work can be useful.",
  },
  {
    number: "03",
    title: "Document responsibly",
    text: "The platform records field learning, but it should avoid exposing sensitive information, overclaiming impact, or simplifying complex relationships.",
  },
  {
    number: "04",
    title: "Create continuity",
    text: "The goal is not only one-time collaboration, but a structure that future students and partners can continue building on.",
  },
];

const collaborationValues = [
  "Mutual learning",
  "Respect for local expertise",
  "Animal welfare first",
  "No overclaiming impact",
  "Transparent documentation",
  "Long-term continuity",
  "Ethical fieldwork",
  "Practical usefulness",
];

export default function CollaborationPage() {
  return (
    <main className="bg-[#f4efe6] text-[#1f1a14]">
      <PageHeader
        eyebrow="05 · Collaboration"
        title="The project can grow through careful collaboration."
        description="Our IEx project is student-led, but elephant welfare is not something students can approach alone. Collaboration with academic, veterinary, public, and local partners can help the project become more grounded, responsible, and continuable."
      />

      <section className="border-t border-[#1f1a14]/15 px-6 py-20 md:px-12 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8a643f]">
              Collaboration Position
            </p>

            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              Collaboration is not just about access. It is about responsibility.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-[#4f463b]">
            <p>
              Elephant-related work already involves many people with deep
              experience: mahouts, veterinarians, sanctuary staff, researchers,
              conservation institutions, and public agencies.
            </p>

            <p>
              Our role is not to replace this knowledge. Our role is to learn
              from it, organize it carefully, and identify where a student-led
              action can support rather than simplify the existing system.
            </p>

            <p>
              The platform can become a bridge between field learning, academic
              research, and future student projects.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#1f1a14] px-6 py-20 text-[#f4efe6] md:px-12 lg:px-20">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#d6bc91]">
          Partner Network
        </p>

        <h2 className="max-w-5xl text-4xl font-semibold tracking-tight md:text-6xl">
          A possible network around fieldwork, care, research, and future action.
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {partnerGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-3xl border border-white/15 bg-white/5 p-7"
            >
              <h3 className="text-2xl font-semibold">{group.title}</h3>

              <p className="mt-4 text-sm uppercase tracking-[0.25em] text-[#d6bc91]">
                Possible examples
              </p>

              <p className="mt-3 leading-7 text-[#d7cbbb]">
                {group.examples}
              </p>

              <p className="mt-6 text-sm uppercase tracking-[0.25em] text-[#d6bc91]">
                Role
              </p>

              <p className="mt-3 leading-7 text-[#d7cbbb]">{group.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8a643f]">
              Collaboration Process
            </p>

            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              We need a careful process before proposing partnership.
            </h2>
          </div>

          <div className="space-y-5">
            {collaborationSteps.map((step) => (
              <div
                key={step.number}
                className="grid gap-5 rounded-3xl border border-[#1f1a14]/15 bg-white/40 p-6 md:grid-cols-[80px_1fr]"
              >
                <p className="text-sm uppercase tracking-[0.3em] text-[#8a643f]">
                  {step.number}
                </p>

                <div>
                  <h3 className="text-2xl font-semibold">{step.title}</h3>
                  <p className="mt-3 leading-7 text-[#4f463b]">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#1f1a14]/15 px-6 py-20 md:px-12 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8a643f]">
              Collaboration Values
            </p>

            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              The way we collaborate matters as much as what we build.
            </h2>
          </div>

          <div className="flex flex-wrap content-start gap-3">
            {collaborationValues.map((value) => (
              <span
                key={value}
                className="rounded-full border border-[#1f1a14]/20 px-5 py-3 text-sm"
              >
                {value}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#1f1a14]/15 px-6 py-20 md:px-12 lg:px-20">
        <div className="rounded-[2rem] border border-[#1f1a14]/15 bg-[#e5d6bf] p-8 md:p-12">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8a643f]">
            Long-Term Pathway
          </p>

          <h2 className="max-w-4xl text-3xl font-semibold tracking-tight md:text-5xl">
            The ideal outcome is not only a finished student project, but a
            relationship that future work can continue.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#4f463b]">
            Through potential collaboration with universities, elephant-related
            institutions, veterinarians, mahouts, sanctuaries, and future
            students, the project can move beyond a one-time IEx submission. The
            platform becomes a shared memory of what was learned, what was
            attempted, and what could happen next.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/"
              className="rounded-full bg-[#1f1a14] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#3a3026]"
            >
              Back to Home
            </Link>

            <a
              href="/fieldwork"
              className="rounded-full border border-[#1f1a14]/30 px-6 py-3 text-sm font-medium transition hover:bg-[#1f1a14] hover:text-white"
            >
              View Fieldwork Journal
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}