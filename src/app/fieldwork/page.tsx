import PageHeader from "@/components/sections/PageHeader";
import { fieldNotes } from "@/data/fieldNotes";

const methods = [
  "Observation",
  "Photo documentation",
  "Interview notes",
  "Spatial mapping",
  "Care routine mapping",
  "Ethical reflection",
];

export default function FieldworkPage() {
  const featuredNote = fieldNotes[0];
  const otherNotes = fieldNotes.slice(1);

  return (
    <main className="bg-[#f4efe6] text-[#1f1a14]">
      <PageHeader
        eyebrow="02 · Fieldwork Journal"
        title="Fieldwork is recorded as a living journal of observations."
        description="This page documents what we see, hear, question, and slowly understand during our time in Thailand. Each post becomes part of the project evidence, helping us move from broad concern to a specific and responsible action."
      />

      <section className="border-t border-[#1f1a14]/15 px-6 py-20 md:px-12 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8a643f]">
              Fieldwork Method
            </p>

            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              We use field notes to document learning before deciding what to
              build.
            </h2>
          </div>

          <div>
            <p className="max-w-3xl text-lg leading-8 text-[#4f463b]">
              Each field note can contain photographs, site observations,
              stakeholder insights, sketches, and reflections. The aim is not to
              collect everything, but to record moments that help clarify the
              project direction.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {methods.map((method) => (
                <span
                  key={method}
                  className="rounded-full border border-[#1f1a14]/20 px-5 py-3 text-sm"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#1f1a14] px-6 py-20 text-[#f4efe6] md:px-12 lg:px-20">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#d6bc91]">
          Featured Observation
        </p>

        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-white/5">
            {featuredNote.image ? (
              <div
                className="h-[420px] bg-cover bg-center"
                style={{ backgroundImage: `url(${featuredNote.image})` }}
              />
            ) : (
              <div className="flex h-[420px] items-center justify-center bg-[#c8b292]/30">
                <p className="max-w-xs text-center text-sm uppercase tracking-[0.3em] text-[#d6bc91]">
                  Photo / Sketch Placeholder
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-sm uppercase tracking-[0.3em] text-[#d6bc91]">
              {featuredNote.date} · {featuredNote.category}
            </p>

            <h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
              {featuredNote.title}
            </h2>

            <p className="mt-6 text-lg leading-8 text-[#d7cbbb]">
              {featuredNote.excerpt}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {featuredNote.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/20 px-4 py-2 text-sm text-[#f4efe6]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8a643f]">
              Observation Posts
            </p>

            <h2 className="max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">
              Notes from the field.
            </h2>
          </div>

          <p className="max-w-sm leading-7 text-[#4f463b]">
            These posts will later connect to full observation pages with
            photos, captions, sketches, and references.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {otherNotes.map((note) => (
            <article
              key={note.slug}
              className="overflow-hidden rounded-[2rem] border border-[#1f1a14]/15 bg-white/40"
            >
              {note.image ? (
                <div
                  className="h-64 bg-cover bg-center"
                  style={{ backgroundImage: `url(${note.image})` }}
                />
              ) : (
                <div className="flex h-64 items-center justify-center bg-[#e5d6bf]">
                  <p className="text-center text-xs uppercase tracking-[0.3em] text-[#8a643f]">
                    Add field photo later
                  </p>
                </div>
              )}

              <div className="p-7">
                <p className="text-sm uppercase tracking-[0.25em] text-[#8a643f]">
                  {note.date} · {note.location}
                </p>

                <h3 className="mt-4 text-3xl font-semibold tracking-tight">
                  {note.title}
                </h3>

                <p className="mt-4 leading-7 text-[#4f463b]">
                  {note.excerpt}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {note.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#1f1a14]/15 px-3 py-1.5 text-xs text-[#4f463b]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-7 border-t border-[#1f1a14]/10 pt-5">
                  <p className="text-sm uppercase tracking-[0.25em] text-[#8a643f]">
                    Observation
                  </p>
                  <p className="mt-3 leading-7 text-[#4f463b]">
                    {note.observation}
                  </p>

                  <p className="mt-5 text-sm uppercase tracking-[0.25em] text-[#8a643f]">
                    Reflection
                  </p>
                  <p className="mt-3 leading-7 text-[#4f463b]">
                    {note.reflection}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#1f1a14]/15 px-6 py-20 md:px-12 lg:px-20">
        <div className="rounded-[2rem] border border-[#1f1a14]/15 bg-[#e5d6bf] p-8 md:p-12">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8a643f]">
            Later CMS Structure
          </p>

          <h2 className="max-w-4xl text-3xl font-semibold tracking-tight md:text-5xl">
            Each field note can later become a CMS post with images,
            categories, tags, and full writing.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#4f463b]">
            For now, the posts are stored in a local data file. This allows the
            website to look and work like a blog before we connect Sanity or
            another CMS.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/action"
              className="rounded-full bg-[#1f1a14] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#3a3026]"
            >
              Continue to Action
            </a>

            <a
              href="/platform"
              className="rounded-full border border-[#1f1a14]/30 px-6 py-3 text-sm font-medium transition hover:bg-[#1f1a14] hover:text-white"
            >
              View Platform
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}