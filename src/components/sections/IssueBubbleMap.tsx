"use client";

import { useMemo, useState } from "react";
import { issueGroups, issueNodes } from "@/data/issueMap";

export default function IssueBubbleMap() {
  const [hoveredGroup, setHoveredGroup] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const selectedNode =
    issueNodes.find((node) => node.id === selectedNodeId) ?? null;

  const relatedNodeIds = useMemo(() => {
    if (!selectedNode) return new Set<string>();

    const related = new Set<string>([selectedNode.id]);

    selectedNode.connections.forEach((id) => related.add(id));

    issueNodes.forEach((node) => {
      if (node.connections.includes(selectedNode.id)) {
        related.add(node.id);
      }
    });

    return related;
  }, [selectedNode]);

  const activeGroup =
    selectedNode?.group ?? hoveredGroup ?? null;

  const activeGroupData =
    issueGroups.find((group) => group.id === activeGroup) ?? null;

  const isNodeVisible = (nodeId: string) => {
    if (selectedNode) {
      return relatedNodeIds.has(nodeId);
    }
    return true;
  };

  const isNodeMuted = (node: (typeof issueNodes)[number]) => {
    if (selectedNode) {
      return !relatedNodeIds.has(node.id);
    }
    if (hoveredGroup) {
      return node.group !== hoveredGroup;
    }
    return false;
  };

  const isGroupMuted = (groupId: string) => {
    if (selectedNode) {
      const hasRelatedNode = issueNodes.some(
        (node) => node.group === groupId && relatedNodeIds.has(node.id)
      );
      return !hasRelatedNode;
    }
    if (hoveredGroup) {
      return groupId !== hoveredGroup;
    }
    return false;
  };

  const visibleConnections = useMemo(() => {
    if (!selectedNode) return [];

    const connections = new Set(selectedNode.connections);

    return issueNodes
      .filter((node) => connections.has(node.id))
      .map((node) => ({
        source: selectedNode,
        target: node,
      }));
  }, [selectedNode]);

  return (
    <section className="border-t border-[#1f1a14]/15 px-6 py-20 md:px-12 lg:px-20">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8a643f]">
            Interactive Issue Map
          </p>

          <h2 className="max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">
            Themes behave like fields. Issues behave like nodes.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#4f463b]">
            Hover a theme field to focus a cluster of issues. Click a white
            issue bubble to reveal only its direct relationships. This helps the
            map feel less like a static chart and more like a layered issue
            ecology.
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#1f1a14]/15 bg-white/40 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-[#8a643f]">
                Focus
              </p>

              <h3 className="mt-4 text-3xl font-semibold">
                {selectedNode
                  ? selectedNode.label.replace("\n", " ")
                  : activeGroupData?.label ?? "Explore the map"}
              </h3>

              <p className="mt-4 leading-7 text-[#4f463b]">
                {selectedNode?.description ??
                  activeGroupData?.description ??
                  "Hover a theme area to focus its issue cluster. Click a white issue bubble to show only the issues directly related to it."}
              </p>
            </div>

            {selectedNode && (
              <button
                onClick={() => setSelectedNodeId(null)}
                className="rounded-full border border-[#1f1a14]/20 px-4 py-2 text-sm text-[#4f463b] transition hover:bg-[#1f1a14] hover:text-white"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mt-12 rounded-[2rem] border border-[#1f1a14]/15 bg-[#e5d6bf] p-4 md:p-8">
        <div
          className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-[#f4efe6]"
          onMouseLeave={() => {
            if (!selectedNode) setHoveredGroup(null);
          }}
        >
          {/* group halos */}
          {issueGroups.map((group) => {
            const muted = isGroupMuted(group.id);
            const active = activeGroup === group.id;

            return (
              <div key={group.id}>
                <button
                  type="button"
                  onMouseEnter={() => {
                    if (!selectedNode) setHoveredGroup(group.id);
                  }}
                  onClick={() => {
                    if (!selectedNode) setHoveredGroup(group.id);
                  }}
                  style={{
                    left: `${group.x}%`,
                    top: `${group.y}%`,
                    width: group.width,
                    height: group.height,
                    transform: "translate(-50%, -50%)",
                  }}
                  className={[
                    "absolute rounded-full transition-all duration-300",
                    active
                      ? "bg-[#c8b292]/35 scale-105"
                      : "bg-[#c8b292]/18",
                    muted ? "opacity-10" : "opacity-100",
                  ].join(" ")}
                />

                <div
                  style={{
                    left: `${group.x}%`,
                    top: `${group.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                  className={[
                    "pointer-events-none absolute z-10 text-center transition-all duration-300",
                    active ? "scale-110 opacity-100" : "opacity-80",
                    muted ? "opacity-15" : "",
                  ].join(" ")}
                >
                  <p className="text-lg font-medium tracking-tight text-[#7d674a] md:text-xl">
                    {group.label}
                  </p>
                </div>
              </div>
            );
          })}

          {/* only show lines when a white bubble is clicked */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            {visibleConnections.map(({ source, target }) => (
              <line
                key={`${source.id}-${target.id}`}
                x1={source.x}
                y1={source.y}
                x2={target.x}
                y2={target.y}
                stroke="#7d674a"
                strokeWidth="0.12"
                opacity="0.28"
              />
            ))}
          </svg>

          {/* issue nodes */}
          {issueNodes.map((node) => {
            const muted = isNodeMuted(node);
            const selected = selectedNodeId === node.id;
            const related = selectedNode ? relatedNodeIds.has(node.id) : false;
            const groupFocused = activeGroup === node.group && !selectedNode;

            return (
              <button
                key={node.id}
                onClick={() =>
                  setSelectedNodeId((current) =>
                    current === node.id ? null : node.id
                  )
                }
                onMouseEnter={() => {
                  if (!selectedNode) setHoveredGroup(node.group);
                }}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  width: node.size,
                  height: node.size,
                  transform: "translate(-50%, -50%)",
                }}
                className={[
                  "absolute z-20 flex items-center justify-center rounded-full border border-[#1f1a14]/12 bg-white/88 text-center text-[11px] leading-tight text-[#1f1a14] shadow-sm transition-all duration-300 md:text-xs",
                  groupFocused ? "scale-110" : "scale-100",
                  selected ? "scale-125 shadow-lg" : "",
                  selectedNode && related ? "opacity-100" : "",
                  muted ? "opacity-12" : "opacity-100",
                ].join(" ")}
              >
                <span className="px-2 whitespace-pre-line">{node.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}