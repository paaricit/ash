import { audienceLinks } from "@/content/site";

export type TermItem = { term: string; text: string };

export type AudiencePage = {
  title: string;
  href: string;
  /** Home and hub card. */
  quote: string;
  headline: string;
  intro: string[];
  list: { heading: string; items: (string | TermItem)[] };
  how?: { heading: string; paragraphs: string[]; items?: TermItem[] };
  notes: TermItem[];
  cta: string;
};

const [child, adult, couple, family, neuro] = audienceLinks;

export const audienceHub = {
  eyebrow: "Who I work with",
  heading: "Who is therapy for?",
  lede: "Trauma-informed online psychotherapy and counselling for children, teenagers, adults, couples and families.",
  more: "More info",
} as const;

export const audiences = {
  children: {
    title: child.label,
    href: child.href,
    quote: "My child is struggling and I can’t tell why.",
    headline: "When your child is struggling, you want answers.",
    intro: [
      "Young people rarely say “I’m anxious” or “I feel overwhelmed.” It shows up as anger, withdrawal, refusing school, outbursts, sleep or friendship changes, or a child who has simply stopped being themselves.",
      "You are not failing, and neither is your child. Behaviour is a message. Therapy helps us read it.",
    ],
    list: {
      heading: "You might be noticing",
      items: [
        "Big reactions that seem out of proportion",
        "Avoiding school, friends or activities they used to enjoy",
        "Worry, perfectionism or constant reassurance-seeking",
        "Anger, impulsivity or difficulty managing feelings",
        "Changes after a family change, loss, move or difficult event",
        "A feeling that something is not right, and no clear reason why",
      ],
    },
    how: {
      heading: "How I work with children and teens",
      paragraphs: [
        "Sessions are matched to age. Younger children often use play, drawing and creative methods to show what they can’t yet say. Teenagers usually prefer conversation, skills and a space that feels like theirs. Parents or carers are involved where appropriate, because change holds best when home is part of it.",
      ],
      items: [
        { term: "Understanding first.", text: "What is the behaviour doing for them, and what keeps it going?" },
        { term: "Practical skills.", text: "Emotional regulation, coping and communication tools, practised between sessions." },
        { term: "Support for you.", text: "Guidance on how to respond at home." },
      ],
    },
    notes: [
      { term: "Approaches that may be used:", text: "play and creative methods, CBT, ACT, DBT-informed emotional regulation skills, behavioural and functional approaches, attachment-informed and systemic work." },
      { term: "A trauma-informed practice:", text: "many young people’s difficulties follow frightening, painful or unsettling experiences. I work at your child’s pace, explain what we are doing in words they understand, and never push them to talk about things before they are ready." },
    ],
    cta: "Book a free consultation to talk about your child",
  },
  adults: {
    title: adult.label,
    href: adult.href,
    quote: "I know what I should do, and I still can’t do it.",
    headline: "You understand the problem. Something still isn’t changing.",
    intro: [
      "Maybe you overthink everything, or hold it together on the outside and feel stretched thin inside. Maybe you keep ending up in the same kinds of relationships, or you know exactly what you need to do and still can’t do it.",
      "That is common, and it is usually not about effort. It is about patterns that formed for good reasons and have stopped serving you.",
    ],
    list: {
      heading: "Therapy can help with",
      items: [
        { term: "Anxiety, stress and low mood:", text: "worry, overwhelm, exhaustion" },
        { term: "Self and identity:", text: "self-criticism, perfectionism, shame, confidence" },
        { term: "Relationships:", text: "conflict, boundaries, closeness, repeating patterns" },
        { term: "Anger and habits that are hard to change:", text: "impulsivity, avoidance, emotional regulation" },
        { term: "Life transitions:", text: "loss, change, work, study, major decisions" },
        { term: "Long-standing difficulties:", text: "things that have been with you for years" },
      ],
    },
    how: {
      heading: "What sessions are like",
      paragraphs: [
        "We start with what is happening now, then make sense of the patterns underneath: what they protect you from, and what they cost. Depending on you, therapy might be practical and skills-based, reflective and exploratory, or a mix. You set the pace, and I will say honestly when something is hard to look at but worth it.",
      ],
    },
    notes: [
      { term: "A trauma-informed practice:", text: "if difficult experiences are part of your story, we go at a pace you can manage. You choose what to share and when, and we build stability before going deeper." },
      { term: "Approaches that may be used:", text: "CBT, ACT, DBT skills, schema therapy, psychodynamic, person-centred, mindfulness-based, existential and attachment-informed work." },
      { term: "Already tried therapy?", text: "A previous experience doesn’t predict this one. Different therapists, approaches and formulations can feel very different. We can talk about what did and didn’t help." },
    ],
    cta: "Book a free consultation",
  },
  couples: {
    title: couple.label,
    href: couple.href,
    quote: "The same argument keeps coming back.",
    headline: "The problem usually isn’t one person. It’s the pattern between you.",
    intro: [
      "One of you pursues, the other withdraws. One criticises, the other defends. The same argument returns in new forms, and you both end up feeling unheard.",
      "Most couples caught in this cycle didn’t choose it. Couples therapy helps you step outside it and see what is happening underneath.",
    ],
    list: {
      heading: "Common reasons couples come",
      items: [
        "Recurring conflict and communication breakdown",
        "Feeling emotionally disconnected or distant",
        "Trust and repair after a rupture",
        "Differences over boundaries, expectations or intimacy",
        "Parenting pressure and major life changes",
      ],
    },
    how: {
      heading: "How it works",
      paragraphs: [
        "Sessions focus on the relationship, not on deciding who is right. We identify the cycle you are in, understand what each of you needs underneath it, and practise different ways of responding. Both joint sessions and individual sessions will be conducted based on your needs.",
      ],
    },
    notes: [
      { term: "A trauma-informed practice:", text: "past experiences, including early relationships and earlier ruptures, often shape how partners react to each other. We look at this with care, at a pace that feels safe for both of you." },
      { term: "Approaches that may be used:", text: "Systemic and attachment-informed work, CBT-based communication skills, psychodynamic and schema perspectives." },
      { term: "Is couples therapy right for us?", text: "If there is current abuse, coercion or safety concern in the relationship, we will talk first about whether joint work is appropriate." },
    ],
    cta: "Book a free consultation as a couple, or on your own first",
  },
  families: {
    title: family.label,
    href: family.href,
    quote: "One person’s difficulty is affecting all of us.",
    headline: "When one person is struggling, the whole family feels it.",
    intro: [
      "Families develop patterns. Over time, roles become fixed, communication changes, and one person ends up carrying the problem for everyone.",
      "Family therapy is not about blame. It looks at how the family works as a system, so that change doesn’t depend on one person fixing themselves.",
    ],
    list: {
      heading: "Family therapy can help with",
      items: [
        "Ongoing conflict or communication breakdown",
        "A child or teenager whose difficulties affect everyone",
        "Parenting disagreements and pressure",
        "Adjusting to change, loss, separation or a new family structure",
        "Roles and expectations that no longer work",
      ],
    },
    how: {
      heading: "What to expect",
      paragraphs: [
        "We begin by hearing from everyone, in a way that is safe for each person. Then we look at the patterns between you, what each person needs, and what small changes could make a difference",
      ],
    },
    notes: [
      { term: "Approaches that may be used:", text: "systemic and family approaches, attachment-informed work, behavioural and functional approaches, CBT and play-based methods with younger members." },
      { term: "A trauma-informed practice:", text: "families often carry shared experiences of loss, conflict or stress. I pay attention to safety for every member, make sure everyone has a voice, and never place blame." },
    ],
    cta: "Book a free consultation",
  },
  adhdAutism: {
    title: neuro.label,
    href: neuro.href,
    quote: "I want support that fits how my mind works.",
    headline: "Support that works with how your mind works.",
    intro: [
      "ADHD, autism and other developmental differences are not character flaws, and they are not something to be trained out of a person. But they often come with real emotional, behavioural, social and family strain, especially in a world not built around them.",
      "Therapy can help you or your child understand what is happening, build skills that fit, and reduce the daily friction.",
    ],
    list: {
      heading: "Support for",
      items: [
        { term: "Children and teenagers:", text: "emotional regulation, meltdowns and anger, school stress, friendships, anxiety" },
        { term: "Adults:", text: "overwhelm, perfectionism, masking, relationships, late or recent identification, burnout" },
        { term: "Parents and families:", text: "understanding a child’s needs, reducing conflict, responding in ways that help" },
      ],
    },
    how: {
      heading: "My approach",
      paragraphs: [
        "I aim to understand needs, environment and patterns instead of making anyone fit an arbitrary idea of normal. Work may include practical strategies, emotional regulation skills, behavioural support, and family or school-focused guidance. Each person’s strengths come first.",
      ],
    },
    notes: [
      { term: "A trauma-informed practice:", text: "many neurodivergent people have lived with years of misunderstanding, masking or being told they were too much. I work in a way that is predictable, flexible and respects your sensory and communication needs, with no pressure to perform." },
      { term: "Please note:", text: "I provide therapy and support, not diagnostic assessment. I can help you understand where to seek one." },
    ],
    cta: "Book a free consultation",
  },
} satisfies Record<string, AudiencePage>;

/** Card titles on the home page and hub use the names in the content document. */
export const audienceCards = [
  { ...audiences.children },
  { ...audiences.adults },
  { ...audiences.couples },
  { ...audiences.families },
  { ...audiences.adhdAutism, title: "Complex Diagnosis" },
];
