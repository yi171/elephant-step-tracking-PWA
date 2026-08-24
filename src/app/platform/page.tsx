import PageHeader from "@/components/sections/PageHeader";

const platformModules = [
  {
    title: "Field Notes",
    label: "Document",
    text: "A blog-style record of observations, photos, sketches, interviews, and reflections from Thailand.",
  },
  {
    title: "Issue Map",
    label: "Organize",
    text: "A structured view of how elephant welfare connects to tourism, healthcare, mahouts, conservation, and local communities.",
  },
  {
    title: "Action Timeline",
    label: "Track",
    text: "A record of how the project develops from early meetings to fieldwork and practical intervention.",
  },
  {
    title: "Knowledge Library",
    label: "Research",
    text: "A future archive of academic sources, case studies, glossary terms, and practical summaries.",
  },
  {
    title: "Project Briefs",
    label: "Continue",
    text: "Future design opportunities that students, researchers, or partners can continue after this IEx cycle.",
  },
  {
    title: "Partner Network",
    label: "Collaborate",
    text: "A place to map potential collaborators such as universities, public agencies, vets, mahouts, and sanctuaries.",
  },
];

const cmsFeatures = [
  "Add field notes without editing code",
  "Upload photos and captions",
  "Create research summaries",
  "Tag posts by issue and location",
  "Publish future project briefs",
  "Manage partner profiles",
];

const futureDataTypes = [
  {
    title: "Field Note",
    fields: "title, date, location, category, image, observation, reflection",
  },
  {
    title: "Research Source",
    fields: "citation, summary, key claim, practical implication, tags",
  },
  {
    title: "Project Brief",
    fields: "problem, user, possible action, risk, next step, collaborator",
  },
  {
    title: "Partner",
    fields: "name, type, location, role, contact status, relevance",
  },
];

export default function PlatformPage() {
  return (
    <main className="bg-[#f4efe6] text-[#1f1a14]">
      <PageHeader
        eyebrow="04 · Platform"
        title="The platform turns project learning into a continuable system."
        description="The platform is not the main intervention. It supports the intervention by documenting fieldwork, organizing research, and making the project easier for future students and collaborators to continue."
      />

      <section className="border-t border-[#1f1a14]/15 px-6 py-20 md:px-12 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8a643f]">
              Platform Role
            </p>

            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              The action creates learning. The platform preserves and extends
              it.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-[#4f463b]">
            <p>
              Many student projects end when the course ends. Research,
              interviews, sketches, and field observations often remain scattered
              across slides, notes, and personal folders.
            </p>

            <p>
              This platform is designed as a project memory. It allows our IEx
              work to remain visible, structured, and useful after the first
              version is submitted.
            </p>

            <p>
              In the long term, it can become a shared knowledge base for future
              IEx students, academic collaborators, and elephant-related
              partners in Thailand.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#1f1a14] px-6 py-20 text-[#f4efe6] md:px-12 lg:px-20">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#d6bc91]">
          Platform Modules
        </p>

        <h2 className="max-w-5xl text-4xl font-semibold tracking-tight md:text-6xl">
          A support structure for research, action, and future continuity.
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {platformModules.map((module) => (
            <div
              key={module.title}
              className="rounded-3xl border border-white/15 bg-white/5 p-7"
            >
              <p className="text-sm uppercase tracking-[0.3em] text-[#d6bc91]">
                {module.label}
              </p>

              <h3 className="mt-4 text-2xl font-semibold">{module.title}</h3>

              <p className="mt-4 leading-7 text-[#d7cbbb]">{module.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8a643f]">
              CMS Direction
            </p>

            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              Later, this can become an editable CMS-powered knowledge platform.
            </h2>
          </div>

          <div>
            <p className="max-w-2xl text-lg leading-8 text-[#4f463b]">
              For now, the website uses local data files. This keeps the build
              fast and stable. Later, the same structure can connect to a CMS so
              new posts, photos, research sources, and project briefs can be
              added without changing code.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {cmsFeatures.map((feature) => (
                <span
                  key={feature}
                  className="rounded-full border border-[#1f1a14]/20 px-5 py-3 text-sm"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#1f1a14]/15 px-6 py-20 md:px-12 lg:px-20">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8a643f]">
          Future Content Types
        </p>

        <h2 className="max-w-5xl text-4xl font-semibold tracking-tight md:text-6xl">
          The platform is structured so it can grow beyond this first project.
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {futureDataTypes.map((type) => (
            <div
              key={type.title}
              className="rounded-3xl border border-[#1f1a14]/15 bg-white/40 p-7"
            >
              <h3 className="text-2xl font-semibold">{type.title}</h3>

              <p className="mt-4 text-sm uppercase tracking-[0.25em] text-[#8a643f]">
                Future CMS fields
              </p>

              <p className="mt-3 leading-7 text-[#4f463b]">{type.fields}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[#1f1a14]/15 px-6 py-20 md:px-12 lg:px-20">
        <div className="rounded-[2rem] border border-[#1f1a14]/15 bg-[#e5d6bf] p-8 md:p-12">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8a643f]">
            Platform Statement
          </p>

          <h2 className="max-w-4xl text-3xl font-semibold tracking-tight md:text-5xl">
            This website is not just a presentation page. It is the beginning of
            a knowledge infrastructure.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#4f463b]">
            Its purpose is to help future students understand what we learned,
            what we attempted, what remains unfinished, and where the next
            project can begin. In that way, the platform becomes part of the
            project&apos;s impact.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/collaboration"
              className="rounded-full bg-[#1f1a14] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#3a3026]"
            >
              Continue to Collaboration
            </a>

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