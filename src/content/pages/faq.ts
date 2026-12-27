export type AnswerPart = string | { text: string; href: string };

export const faq: {
  title: string;
  description: string;
  questions: { question: string; answer: AnswerPart[] }[];
  closing: string;
} = {
  title: "Common questions",
  description:
    "Do I need a diagnosis? What happens in the first session? How do online sessions work?",
  questions: [
    { question: "Do I need a diagnosis?", answer: ["No. We start with what you are experiencing."] },
    { question: "What happens in the first session?", answer: ["We talk about what has brought you here and what you’d like to change, and you can ask me anything. There is no pressure to continue."] },
    { question: "How often will we meet, and for how long?", answer: ["Typical sessions are held once a week. Some concerns need focused work, and long-standing ones may take longer. We review progress together."] },
    { question: "How do online sessions work?", answer: ["We meet by secure video/ audio call at a time that suits you, from a private space. At the start we agree where you will be, how to reach you if the connection drops, and a plan for difficult moments."] },
    { question: "What does trauma-informed mean?", answer: ["It means safety, choice and pacing come first. You decide what to share and when, and nothing is rushed. See the ", { text: "Trauma-Informed Therapy", href: "/trauma-informed-therapy" }, " page."] },
    { question: "Do you treat [condition]?", answer: ["See ", { text: "Conditions I Work With", href: "/#concerns" }, ". I don’t provide diagnoses, but I work with many conditions across all ages, and I will tell you honestly if I am not the right fit."] },
    { question: "What if you are not the right therapist for me?", answer: ["I’ll say so, and where possible help you find someone who is."] },
    { question: "Do you work with couples, children and families?", answer: ["Yes. See the ", { text: "page for each group", href: "/who-i-work-with" }, "."] },
  ],
  closing: "Get in touch",
};
