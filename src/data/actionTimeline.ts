export type ActionTimelineItem = {
  id: string;
  date: string;
  title: string;
  shortDescription: string;
  detailTitle: string;
  detail: string;
  outcome: string;
  image: string | null;
  tags: string[];
};

export const actionTimeline: ActionTimelineItem[] = [
  {
    id: "team-meetup",
    date: "Stage 01",
    title: "Team Meet-up",
    shortDescription:
      "We first aligned our interests, expectations, and possible project directions around elephant welfare.",
    detailTitle: "Starting from shared uncertainty",
    detail:
      "At the beginning, our team did not want to force a solution too early. We used the first meet-up to discuss what we already knew, what we did not know, and what kind of project would be responsible for an IEx context. This helped us frame the platform not as the main intervention, but as a support structure for our practical action.",
    outcome:
      "Initial project direction: combine field learning, a specific action, and a knowledge platform for continuity.",
    image: null,
    tags: ["Team Alignment", "Project Framing", "Early Direction"],
  },
  {
    id: "professor-meeting",
    date: "Stage 02",
    title: "Meeting with Professor",
    shortDescription:
      "We discussed how the project could avoid being too broad and instead become grounded in a real issue.",
    detailTitle: "Moving from broad concern to focused action",
    detail:
      "The professor meeting helped us clarify that an elephant-related project should not simply claim to help elephants in general. It needs a clearer problem, a specific action, and a responsible way of engaging with existing knowledge and stakeholders. This pushed us to think about fieldwork, collaboration, and continuity more carefully.",
    outcome:
      "Key shift: the project should focus on a specific action, while the website supports documentation and future continuation.",
    image: null,
    tags: ["Mentorship", "Problem Framing", "Research Direction"],
  },
  {
    id: "self-study",
    date: "Stage 03",
    title: "Self-study",
    shortDescription:
      "Before entering the field, we studied elephant welfare, tourism, healthcare, mahouts, and human-elephant relations.",
    detailTitle: "Building background before entering the field",
    detail:
      "Self-study allowed us to understand that elephant welfare in Thailand is not one isolated issue. It connects to tourism, labour, veterinary care, conservation, public perception, and local communities. This stage helped us prepare better questions and avoid entering the field with overly simple assumptions.",
    outcome:
      "Research base: issue map, stakeholder map, and possible action directions.",
    image: null,
    tags: ["Research", "Issue Mapping", "Preparation"],
  },
  {
    id: "thailand-fieldwork",
    date: "Stage 04",
    title: "Now in Thailand",
    shortDescription:
      "We are now using fieldwork to observe, listen, document, and define the most responsible action direction.",
    detailTitle: "Learning from the field",
    detail:
      "Now that we are in Thailand, the project moves from preparation into observation. This stage is about seeing care environments, speaking with people, documenting field evidence, and identifying where our specific action can be useful. The final intervention should come from what we learn here, not from assumptions made before arrival.",
    outcome:
      "Current focus: use fieldwork to define the practical intervention and document the process through the platform.",
    image: null,
    tags: ["Thailand", "Fieldwork", "Action Development"],
  },
];