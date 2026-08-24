export type IssueGroup = {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  description: string;
};

export type IssueNode = {
  id: string;
  label: string;
  group: string;
  x: number;
  y: number;
  size: number;
  description: string;
  connections: string[];
};

export const issueGroups: IssueGroup[] = [
  {
    id: "welfare",
    label: "Welfare",
    x: 28,
    y: 33,
    width: 240,
    height: 200,
    description:
      "Welfare connects daily care, physical condition, environment, and the quality of human-elephant interaction.",
  },
  {
    id: "healthcare",
    label: "Healthcare",
    x: 44,
    y: 62,
    width: 230,
    height: 210,
    description:
      "Healthcare includes treatment, lifting, injury response, recovery, and the physical conditions needed for care.",
  },
  {
    id: "tourism",
    label: "Tourism",
    x: 68,
    y: 28,
    width: 220,
    height: 180,
    description:
      "Tourism influences public perception, elephant use, camp economies, and visitor behaviour.",
  },
  {
    id: "mahouts",
    label: "Mahouts",
    x: 77,
    y: 69,
    width: 210,
    height: 180,
    description:
      "Mahouts carry practical and embodied knowledge, but are also shaped by labour conditions and institutional structures.",
  },
  {
    id: "habitat",
    label: "Habitat",
    x: 16,
    y: 74,
    width: 200,
    height: 170,
    description:
      "Habitat relates to wild elephant movement, conflict, corridors, and the spatial relationship between elephants and communities.",
  },
];

export const issueNodes: IssueNode[] = [
  {
    id: "fragmented-knowledge",
    label: "Fragmented\nKnowledge",
    group: "welfare",
    x: 18,
    y: 19,
    size: 58,
    description:
      "Knowledge is often split across research, local practice, institutions, and temporary student work.",
    connections: ["local-knowledge", "visitor-ethics", "daily-care"],
  },
  {
    id: "daily-care",
    label: "Daily\nCare",
    group: "welfare",
    x: 31,
    y: 23,
    size: 54,
    description:
      "Welfare is shaped by routines of feeding, bathing, movement, rest, and human handling.",
    connections: ["injury", "income", "space-quality"],
  },
  {
    id: "space-quality",
    label: "Space\nQuality",
    group: "welfare",
    x: 24,
    y: 41,
    size: 52,
    description:
      "Spatial conditions affect comfort, movement, treatment, and long-term welfare.",
    connections: ["conflict", "corridors", "daily-care"],
  },

  {
    id: "injury",
    label: "Injury",
    group: "healthcare",
    x: 37,
    y: 54,
    size: 54,
    description:
      "Injury requires appropriate treatment environments, safe handling, and experienced support.",
    connections: ["lifting", "recovery", "daily-care"],
  },
  {
    id: "lifting",
    label: "Lifting",
    group: "healthcare",
    x: 51,
    y: 57,
    size: 58,
    description:
      "Large-animal lifting is a difficult practical challenge involving equipment, space, and trained people.",
    connections: ["recovery", "labour", "local-knowledge", "injury"],
  },
  {
    id: "recovery",
    label: "Recovery",
    group: "healthcare",
    x: 46,
    y: 79,
    size: 56,
    description:
      "Recovery is often long-term and depends on environment, monitoring, and adapted care routines.",
    connections: ["lifting", "injury", "training"],
  },

  {
    id: "visitor-ethics",
    label: "Visitor\nEthics",
    group: "tourism",
    x: 64,
    y: 12,
    size: 55,
    description:
      "Visitors often want ethical choices, but their understanding may be limited or simplified.",
    connections: ["income", "visitor-education", "fragmented-knowledge"],
  },
  {
    id: "income",
    label: "Income",
    group: "tourism",
    x: 81,
    y: 24,
    size: 52,
    description:
      "Tourism income shapes maintenance, care resources, and the pressures placed on camps and workers.",
    connections: ["visitor-ethics", "labour", "daily-care"],
  },
  {
    id: "visitor-education",
    label: "Visitor\nEducation",
    group: "tourism",
    x: 60,
    y: 30,
    size: 50,
    description:
      "Responsible interpretation can shape how visitors understand welfare, care, and conservation.",
    connections: ["visitor-ethics", "fragmented-knowledge"],
  },

  {
    id: "labour",
    label: "Labour",
    group: "mahouts",
    x: 87,
    y: 58,
    size: 50,
    description:
      "Mahout labour is physically demanding and deeply tied to safety, care, and long-term welfare outcomes.",
    connections: ["lifting", "income", "training"],
  },
  {
    id: "local-knowledge",
    label: "Local\nKnowledge",
    group: "mahouts",
    x: 68,
    y: 83,
    size: 58,
    description:
      "Practical knowledge is highly valuable, but it is rarely documented in ways accessible to students or outsiders.",
    connections: ["fragmented-knowledge", "lifting", "training"],
  },
  {
    id: "training",
    label: "Training",
    group: "mahouts",
    x: 79,
    y: 79,
    size: 48,
    description:
      "Training and skill transmission influence treatment, handling, safety, and continuity of care.",
    connections: ["local-knowledge", "labour", "recovery"],
  },

  {
    id: "conflict",
    label: "Conflict",
    group: "habitat",
    x: 19,
    y: 92,
    size: 52,
    description:
      "Human-elephant conflict affects settlements, farms, safety, and conservation policy.",
    connections: ["corridors", "space-quality"],
  },
  {
    id: "corridors",
    label: "Corridors",
    group: "habitat",
    x: 10,
    y: 77,
    size: 50,
    description:
      "Wild elephant movement depends on landscape continuity, protected routes, and spatial planning.",
    connections: ["conflict", "space-quality"],
  },
];