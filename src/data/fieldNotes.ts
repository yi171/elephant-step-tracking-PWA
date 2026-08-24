export type FieldNote = {
  slug: string;
  title: string;
  date: string;
  location: string;
  category: string;
  excerpt: string;
  observation: string;
  reflection: string;
  tags: string[];
  image: string | null;
};

export const fieldNotes: FieldNote[] = [
  {
    slug: "arrival-in-thailand",
    title: "Arriving before understanding",
    date: "Field Note 01",
    location: "Thailand",
    category: "Reflection",
    excerpt:
      "Before defining a problem, our first task is to slow down and understand the system we are entering.",
    observation:
      "At this early stage, the project is still open. We are not yet trying to prove a solution, but to observe how elephant welfare is shaped by care routines, people, institutions, and space.",
    reflection:
      "This reminds us that fieldwork should not be used to confirm our assumptions. It should help us question them.",
    tags: ["Fieldwork", "Ethics", "Starting Point"],
    image: null,
  },
  {
    slug: "mapping-stakeholders",
    title: "Who is already involved?",
    date: "Field Note 02",
    location: "Chiang Mai / Northern Thailand",
    category: "Stakeholder Mapping",
    excerpt:
      "Elephant welfare is shaped by many people: mahouts, veterinarians, researchers, sanctuary staff, visitors, and public institutions.",
    observation:
      "The issue is not only about elephants as isolated subjects. It is also about labour, tourism, veterinary care, public trust, and long-term relationships between humans and elephants.",
    reflection:
      "A useful intervention has to understand who it is for, who maintains it, and who may be affected by it.",
    tags: ["Stakeholders", "Mahouts", "Institutions"],
    image: null,
  },
  {
    slug: "looking-for-action",
    title: "Looking for a specific action",
    date: "Field Note 03",
    location: "Field Research",
    category: "Design Opportunity",
    excerpt:
      "The goal is to move from broad concern to one practical action that responds to a real need.",
    observation:
      "Possible directions include elephant healthcare support, mahout knowledge documentation, ethical visitor education, or tools for future student continuity.",
    reflection:
      "The website is not the main action. It should support the action by documenting what we learn and making it continuable.",
    tags: ["Action", "Prototype", "Design Direction"],
    image: null,
  },
];