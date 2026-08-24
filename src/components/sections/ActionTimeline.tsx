"use client";

import { useState } from "react";
import { actionTimeline, type ActionTimelineItem } from "@/data/actionTimeline";

export default function ActionTimeline() {
  const [hoveredItem, setHoveredItem] = useState<ActionTimelineItem>(
    actionTimeline[0]
  );
  const [selectedItem, setSelectedItem] = useState<ActionTimelineItem | null>(
    null
  );

  return (
    <section className="border-t border-[#1f1a14]/15 px-6 py-20 md:px-12 lg:px-20">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8a643f]">
            Action Timeline
          </p>

          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
            Our action develops through stages.
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4f463b]">
            Hover each stage to preview its visual record. Click to open the
            detailed reflection, outcome, and role in the project.
          </p>

          <div className="mt-10 overflow-hidden rounded-[2rem] border border-[#1f1a14]/15 bg-[#e5d6bf]">
            {hoveredItem.image ? (
              <div
                className="h-[360px] bg-cover bg-center"
                style={{ backgroundImage: `url(${hoveredItem.image})` }}
              />
            ) : (
              <div className="flex h-[360px] items-center justify-center bg-[#c8b292]/40 p-8">
                <div className="text-center">
                  <p className="text-sm uppercase tracking-[0.3em] text-[#8a643f]">
                    Image Preview
                  </p>
                  <h3 className="mt-4 text-3xl font-semibold">
                    {hoveredItem.title}
                  </h3>
                  <p className="mt-4 max-w-sm leading-7 text-[#4f463b]">
                    Add a photo later in{" "}
                    <span className="font-medium">
                      public/images/actions
                    </span>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-[19px] top-0 h-full w-px bg-[#1f1a14]/15 md:left-[27px]" />

          <div className="space-y-6">
            {actionTimeline.map((item, index) => {
              const isHovered = hoveredItem.id === item.id;

              return (
                <button
                  key={item.id}
                  onMouseEnter={() => setHoveredItem(item)}
                  onClick={() => setSelectedItem(item)}
                  className="group relative grid w-full grid-cols-[40px_1fr] gap-5 text-left md:grid-cols-[56px_1fr]"
                >
                  <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#1f1a14]/20 bg-[#f4efe6] text-sm font-medium md:h-14 md:w-14">
                    {index + 1}
                  </div>

                  <article
                    className={[
                      "rounded-[2rem] border p-7 transition duration-300",
                      isHovered
                        ? "border-[#1f1a14]/30 bg-[#e5d6bf] shadow-sm"
                        : "border-[#1f1a14]/15 bg-white/40",
                    ].join(" ")}
                  >
                    <p className="text-sm uppercase tracking-[0.3em] text-[#8a643f]">
                      {item.date}
                    </p>

                    <h3 className="mt-4 text-3xl font-semibold tracking-tight">
                      {item.title}
                    </h3>

                    <p className="mt-4 leading-7 text-[#4f463b]">
                      {item.shortDescription}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#1f1a14]/15 px-3 py-1.5 text-xs text-[#4f463b]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <p className="mt-6 text-sm font-medium text-[#1f1a14]">
                      Click to open details →
                    </p>
                  </article>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {selectedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1f1a14]/60 px-4 py-8 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] bg-[#f4efe6] p-6 shadow-2xl md:p-10">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-[#8a643f]">
                  {selectedItem.date}
                </p>

                <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
                  {selectedItem.title}
                </h2>
              </div>

              <button
                onClick={() => setSelectedItem(null)}
                className="rounded-full border border-[#1f1a14]/20 px-4 py-2 text-sm transition hover:bg-[#1f1a14] hover:text-white"
              >
                Close
              </button>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="overflow-hidden rounded-[1.5rem] border border-[#1f1a14]/15 bg-[#e5d6bf]">
                {selectedItem.image ? (
                  <div
                    className="h-80 bg-cover bg-center"
                    style={{ backgroundImage: `url(${selectedItem.image})` }}
                  />
                ) : (
                  <div className="flex h-80 items-center justify-center bg-[#c8b292]/40 p-8 text-center">
                    <p className="max-w-xs text-sm uppercase tracking-[0.3em] text-[#8a643f]">
                      Detail Image Placeholder
                    </p>
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-2xl font-semibold">
                  {selectedItem.detailTitle}
                </h3>

                <p className="mt-4 leading-8 text-[#4f463b]">
                  {selectedItem.detail}
                </p>

                <div className="mt-8 rounded-3xl border border-[#1f1a14]/15 bg-white/40 p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-[#8a643f]">
                    Outcome
                  </p>

                  <p className="mt-3 leading-7 text-[#4f463b]">
                    {selectedItem.outcome}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selectedItem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#1f1a14]/15 px-3 py-1.5 text-xs text-[#4f463b]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}