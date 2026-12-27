export type Qualification = {
  label: string;
};

export type Modality = {
  name: string;
  description: string;
};

export type Concern = {
  name: string;
  description: string;
};

export type NavChild = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

export const site = {
  practice: {
    name: "Inner Voice Therapy",
    logo: "Inner Voice",
    wordmark: "INNER VOICE THERAPY",
    professionalEyebrow: "Psychotherapy & Counselling",
    tagline: "Understanding what lies beneath.",
    domain: "[TODO] Domain name",
  },
  therapist: {
    fullName: "[TODO] Therapist's full name",
    title: "[TODO] Professional title (exact, as registered)",
    titleDisplay: "Psychotherapist & Counsellor",
    qualifications: [
      "[TODO] Master of Psychotherapy & Counselling — University, Year",
      "[TODO] Bachelor’s Degree — University, Year",
      "[TODO] Additional qualification — University, Year",
    ] satisfies string[],
    registration:
      "[TODO] Professional registration / membership / accreditation number",
    additionalTraining: "[TODO] Additional clinical training & certifications",
    portraitSrc: "/portrait.png",
    portraitAlt: "[TODO] Professional portrait of the therapist",
  },
  jurisdiction: {
    country: "[TODO] Jurisdiction country",
    region: "[TODO] Jurisdiction state/region",
  },
  contact: {
    email: "[TODO] Enquiry destination inbox",
    responseTime: "[TODO] Expected response time",
    location: "[TODO] Practice address, or online only",
    onlineSessions: "[TODO] Online sessions",
    sessionLength: "[TODO] Session length",
    fees: "[TODO] Fees",
    availability: "[TODO] Availability",
    cancellationPolicy: "[TODO] Cancellation policy",
    confidentiality:
      "[TODO] Jurisdiction-specific privacy, confidentiality, record-keeping and limits-of-confidentiality information.",
  },
  crisis: {
    emergency: "[TODO] Local emergency service",
    crisisLine: "[TODO] Local crisis line",
    notice:
      "Psychotherapy is not an emergency service. If you are in immediate danger or need urgent mental-health support, contact",
    contactPageLead:
      "If you are in immediate danger or require urgent mental-health assistance, please contact your local emergency service or crisis service.",
  },
  cta: {
    enquiry: "Make an Enquiry",
    sendEnquiry: "Send Enquiry",
    exploreTherapy: "Explore Therapy",
    exploreInsights: "Explore Insights",
    meet: "Meet [Name]",
  },
  nav: [
    { label: "About", href: "/about" },
    {
      label: "Therapy",
      href: "/therapy",
      children: [
        { label: "Approach", href: "/therapy" },
        { label: "What to Expect", href: "/therapy/what-to-expect" },
      ],
    },
    {
      label: "Who I Work With",
      href: "/who-i-work-with",
      children: [
        { label: "Adults", href: "/who-i-work-with" },
        {
          label: "Children & Adolescents",
          href: "/who-i-work-with/children-and-adolescents",
        },
        {
          label: "Couples & Families",
          href: "/who-i-work-with/couples-and-families",
        },
      ],
    },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  footer: {
    legal: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
    copyright: "All rights reserved.",
  },
  form: {
    emailHonesty:
      "This form sends your message to me by email. Please share only what you’re comfortable sending that way — we can talk through the rest in person.",
    bringsPlaceholder: "You don’t need to write a perfect explanation of what’s wrong.",
    success:
      "Thank you. I have received your enquiry and will reply as soon as I can.",
    failure: "Something went wrong sending the form. You can email me directly at",
    labels: {
      name: "Name",
      email: "Email",
      phone: "Phone",
      brings: "What brings you to therapy?",
      about: "I’m enquiring about",
      format: "Preferred format",
      anythingElse: "Anything else you’d like me to know?",
    },
    aboutOptions: [
      { value: "individual", label: "Individual" },
      { value: "couples", label: "Couples" },
      { value: "family", label: "Family" },
      { value: "child", label: "Child or Adolescent" },
    ],
    formatOptions: [
      { value: "in-person", label: "In person" },
      { value: "online", label: "Online" },
    ],
  },
  modalities: [
    {
      name: "Cognitive Behavioural Therapy — CBT",
      description:
        "Exploring the relationship between thoughts, emotions and behaviour, and identifying patterns that may be maintaining distress.",
    },
    {
      name: "Dialectical Behaviour Therapy — DBT",
      description:
        "Developing emotional regulation, distress tolerance, interpersonal effectiveness and more deliberate responses to intense emotions.",
    },
    {
      name: "Acceptance & Commitment Therapy — ACT",
      description:
        "Building psychological flexibility, clarifying values and developing a different relationship with difficult thoughts and emotions.",
    },
    {
      name: "Schema Therapy",
      description:
        "Exploring longstanding beliefs and patterns about yourself, other people and relationships, particularly when these have become deeply established.",
    },
    {
      name: "Person-Centred Therapy",
      description:
        "Bringing empathy, authenticity and acceptance into the therapeutic relationship, while respecting the individual’s subjective experience.",
    },
    {
      name: "Systemic & Family Approaches",
      description:
        "Understanding difficulties within the context of relationships, family systems and the wider environment.",
    },
    {
      name: "Motivational Interviewing",
      description:
        "Working with ambivalence and helping people explore the reasons for — and barriers to — meaningful change.",
    },
    {
      name: "Behavioural & Functional Approaches",
      description:
        "Understanding behaviour in context: what happens before it, what maintains it and what purpose it may serve.",
    },
    {
      name: "Mindfulness-Based Approaches",
      description:
        "Developing greater awareness of thoughts, emotions and habitual reactions, creating more choice in how to respond.",
    },
  ] satisfies Modality[],
  concerns: [
    {
      name: "Anxiety & emotional distress",
      description:
        "Anxiety, persistent worry, overwhelm, low mood, stress and difficulties managing emotions.",
    },
    {
      name: "Relationships",
      description:
        "Conflict, communication, attachment, boundaries, recurring patterns and emotional disconnection.",
    },
    {
      name: "Self & identity",
      description:
        "Self-esteem, perfectionism, shame, self-criticism, identity and difficulties with confidence or self-worth.",
    },
    {
      name: "Behaviour & emotional regulation",
      description:
        "Impulsivity, avoidance, anger, difficult behaviours and patterns that feel difficult to control.",
    },
    {
      name: "Development & neurodivergence",
      description:
        "Support around ADHD, autism and developmental differences, including associated emotional, behavioural, social and family difficulties.",
    },
    {
      name: "Life changes & adjustment",
      description:
        "Transitions, loss, changes in relationships, education, work, family circumstances or identity.",
    },
    {
      name: "Longstanding or complex difficulties",
      description:
        "Concerns that have developed over time, involve several overlapping difficulties, or have not responded to straightforward solutions.",
    },
  ] satisfies Concern[],
  quotes: {
    rogers: {
      text: "The curious paradox is that when I accept myself just as I am, then I can change.",
      attribution: "Carl Rogers, On Becoming a Person",
    },
    yalom: {
      text: "I prefer to think of my patients and myself as fellow travelers.",
      attribution: "Irvin D. Yalom, The Gift of Therapy",
    },
  },
  legal: {
    privacy: {
      title: "Privacy",
      body: "[TODO] Jurisdiction-specific privacy notice. Do not publish until confirmed by the therapist or their lawyer.",
    },
    terms: {
      title: "Terms",
      body: "[TODO] Practice terms of use. Do not publish until confirmed by the therapist or their lawyer.",
    },
  },
  notFound: {
    heading: "This page isn’t here.",
    body: "The address may have changed, or the page may not exist. If you were looking for a way to get in touch, you can make an enquiry.",
    cta: "Make an Enquiry",
  },
} as const;

export const pages = {
  home: {
    title: "Inner Voice Therapy",
    description:
      "There is usually more to the problem than the problem itself. Psychotherapy and counselling.",
    hero: {
      headingBefore: "There is usually ",
      headingEmphasis: "more",
      headingAfter: " to the problem than the problem itself.",
      stanza: [
        "You may know what is troubling you.",
        "You may even understand why.",
      ],
      paragraphs: [
        "And yet, understanding something does not always make it easier to change.",
        "Perhaps you keep finding yourself in the same patterns. You overthink, withdraw, react more strongly than you would like, struggle in relationships, or feel that something is wrong without quite knowing what it is.",
        "Sometimes there is a clear problem.",
        "Sometimes there is simply a sense that something is no longer working.",
        "Psychotherapy can help you understand what is happening — and what to do with that understanding.",
      ],
    },
    beneath: {
      eyebrow: "Looking beneath the surface",
      paragraphs: [
        "People rarely arrive in therapy as a single problem.",
        "What brings someone to therapy may be anxiety, low mood, conflict, anger, relationship difficulties, self-doubt, behavioural concerns, a major life change, or something difficult to put into words.",
        "But there may be more to understand beneath the presenting concern:",
      ],
      stanza: [
        "The ways you have learned to cope.",
        "What you believe about yourself.",
        "What you expect from other people.",
        "Patterns that have developed over time.",
        "Experiences that continue to influence the present.",
      ],
      closing:
        "Therapy can help bring those connections into focus — without reducing you to a diagnosis, a symptom or a single explanation.",
    },
    change: {
      eyebrow: "When you know something needs to change",
      stanza: [
        "You might want to stop overthinking.",
        "Communicate differently.",
        "Feel less anxious.",
        "Understand your relationships.",
        "Manage your emotions.",
        "Feel more confident in yourself.",
        "Or simply feel more like yourself again.",
      ],
      emphasis: [
        "Those goals matter.",
        "So does understanding what keeps getting in the way.",
      ],
      paragraphs: [
        "Depending on what you need, therapy may involve developing insight, changing behavioural patterns, learning practical skills, examining deeply held beliefs, working with difficult emotions, improving relationships, or making sense of experiences that continue to affect you.",
        "The work is different for different people.",
      ],
    },
    approachTeaserEyebrow: "An integrative approach",
    concernTeaserEyebrow: "Who I work with",
    insightsEyebrow: "Insights",
  },
  about: {
    title: "About",
    description:
      "My approach to psychotherapy combines clinical knowledge with genuine curiosity about the person behind the presenting problem.",
    heading: "Meet [NAME]",
    paragraphs: [
      "My approach to psychotherapy combines clinical knowledge with genuine curiosity about the person behind the presenting problem.",
      "My professional experience has taken me across psychotherapy, counselling, behavioural, educational and family settings, working with children, adolescents and adults across a broad range of emotional, psychological, developmental, behavioural and relational difficulties.",
      "I have also worked with presentations where several difficulties overlap — where understanding the whole picture matters more than finding a single explanation.",
      "That experience has shaped the way I practise.",
      "I don’t believe people can be adequately understood by a diagnosis, a symptom or a behaviour alone.",
      "Good therapy asks better questions.",
    ],
    qualificationsHeading: "My qualifications",
    qualitiesHeading: "What I bring to therapy",
    qualities: [
      {
        name: "Clinical thinking",
        body: "Therapy is more than conversation. Psychological theory, formulation and evidence-based interventions provide a framework for understanding difficulties and deciding how best to work with them.",
      },
      {
        name: "Curiosity",
        body: "I don’t want to make assumptions about you before understanding your experience.",
      },
      {
        name: "Flexibility",
        body: "Some people need space to explore. Others need structure, skills and practical strategies. Often, therapy requires both.",
      },
      {
        name: "Honesty",
        body: "Therapy cannot promise instant transformation. Meaningful change usually requires understanding, practice and time.",
      },
      {
        name: "Respect",
        body: "You know your experience better than anyone else. My role is to bring professional knowledge, perspective and clinical judgement to the work.",
      },
    ],
  },
  therapy: {
    title: "Therapy",
    description:
      "There is no single way therapy should look. Therapy is a process of understanding, examining and working with your difficulties.",
    heading: "What actually happens in therapy?",
    paragraphs: [
      "There is no single way therapy should look.",
      "For one person, it may involve understanding a pattern that has existed for years.",
      "For another, learning how to manage emotions that feel overwhelming.",
      "For someone else, the work may centre on relationships, identity, behaviour, difficult experiences or a major transition.",
      "Therapy is not simply talking about your problems.",
      "It is a process of understanding, examining and working with them.",
    ],
    integrativeEyebrow: "An integrative approach",
    integrativeLede:
      "My practice draws from several established therapeutic approaches.",
    closingEyebrow: "The approach follows the person.",
    closingParagraphs: [
      "A list of modalities tells you what a therapist has studied.",
      "It doesn’t tell you what your therapy will actually involve.",
      "The important question is not simply:",
    ],
    questionOld: "“Which therapy do you use?”",
    questionBridge: "It is:",
    questionNew: "“What does this person need, and what is most likely to help?”",
    displayLine:
      "The method follows the formulation — not the other way around.",
  },
  expect: {
    title: "What to expect",
    description:
      "You don’t have to know how therapy works before you begin. The first session is about beginning to understand what brings you there.",
    heading: "You don’t have to know how therapy works before you begin.",
    intro: [
      "Starting therapy can feel unfamiliar.",
      "You are meeting someone you’ve never met and talking about parts of your life that you may not usually discuss with other people.",
      "The first session isn’t about performing therapy correctly.",
      "It is about beginning to understand what brings you there.",
    ],
    steps: [
      {
        number: "01",
        title: "The first conversation",
        body: [
          "We’ll discuss what has been happening, what led you to seek therapy, what you would like to change and anything important about your current circumstances.",
          "You don’t need to tell your entire life story in one session.",
        ],
        questions: [] as string[],
      },
      {
        number: "02",
        title: "Understanding the difficulty",
        body: [
          "As therapy progresses, we can identify patterns, priorities and possible ways forward.",
        ],
        questions: [
          "What is maintaining the difficulty?",
          "What needs attention first?",
          "What can be changed directly?",
          "What may require more time?",
        ],
      },
      {
        number: "03",
        title: "Different sessions can look different",
        body: [
          "One session may involve exploring the past.",
          "Another may involve learning a practical skill.",
          "Another may involve examining a belief you’ve held for years.",
          "Another may focus on a relationship or something happening right now.",
          "Therapy isn’t meant to follow a script.",
        ],
        questions: [] as string[],
      },
    ],
    challenging: {
      heading: "Therapy can be challenging.",
      paragraphs: [
        "Good therapy is not always comfortable.",
        "Meaningful change can require us to examine beliefs, behaviours or relationship patterns that are difficult to acknowledge.",
        "That does not mean therapy should feel harsh.",
        "It means that sometimes looking honestly is part of moving forward.",
      ],
    },
    duration: {
      heading: "How long does therapy take?",
      paragraphs: [
        "There is no universal number of sessions.",
        "Some difficulties can be addressed through focused work. Others have developed over many years and may require longer-term therapy.",
        "The appropriate length depends on the difficulty, your goals, progress and what is clinically appropriate.",
        "Therapy should have a purpose.",
      ],
    },
  },
  who: {
    title: "Who I work with",
    description:
      "I work with children, adolescents and adults, as well as couples and families, across a broad range of psychological, emotional, behavioural, developmental and relational concerns.",
    heading: "Different people. Different problems. Different stages of life.",
    lede: "I work with children, adolescents and adults, as well as couples and families, across a broad range of psychological, emotional, behavioural, developmental and relational concerns.",
    closing:
      "These categories are starting points, not definitions of the people who come to therapy.",
    displayLine: "You don’t need to diagnose yourself before making contact.",
    childLink: "Children & Adolescents",
    couplesLink: "Couples & Families",
  },
  children: {
    title: "Children & adolescents",
    description:
      "Young people may communicate distress through behaviour, withdrawal, irritability, emotional outbursts, difficulties at school or changes in relationships.",
    heading: "When difficulties don’t always come out in words.",
    paragraphs: [
      "Young people may communicate distress through behaviour, withdrawal, irritability, emotional outbursts, difficulties at school or changes in relationships.",
      "Therapy may involve talking, creative or play-based approaches, behavioural work, emotional regulation, skills development and working with parents or other important adults where appropriate.",
      "The focus is on understanding the young person within the context of their development, relationships and environment.",
    ],
  },
  couples: {
    title: "Couples & families",
    description:
      "Couples therapy looks at the pattern between people, rather than simply deciding who is right.",
    heading: "Sometimes the difficulty lives between people.",
    intro: "Relationships can become caught in patterns that neither person consciously chose.",
    stanza: [
      "One pursues.",
      "The other withdraws.",
      "One becomes critical.",
      "The other becomes defensive.",
    ],
    paragraphs: [
      "Eventually, both can become convinced that the other person is the problem.",
      "Couples therapy looks at the pattern between people, rather than simply deciding who is right.",
      "The work may involve communication, emotional connection, conflict, boundaries, expectations, attachment patterns and the cycles that keep bringing the same difficulties back.",
    ],
    familyHeading: "Family therapy",
    familyParagraphs: [
      "Families develop patterns too.",
      "Roles can become fixed. Communication can become indirect. One person’s difficulties can affect everyone.",
      "Family therapy can help explore these dynamics and consider what may need to change within the wider system.",
      "The purpose is not to assign blame.",
      "It is to understand what is happening — and what can happen differently.",
    ],
  },
  insights: {
    title: "Insights",
    description:
      "The Insights section explores psychological ideas behind the patterns we experience — written to be clinically informed without becoming clinical jargon.",
    heading: "Psychology worth thinking about.",
    lede: "The Insights section explores psychological ideas behind the patterns we experience — written to be clinically informed without becoming clinical jargon.",
  },
  contact: {
    title: "Contact",
    description:
      "You don’t need to write a perfect explanation of what’s wrong. Tell me a little about what has been happening and what you’re looking for.",
    heading: "Thinking about therapy?",
    lede: [
      "You don’t need to write a perfect explanation of what’s wrong.",
      "Tell me a little about what has been happening and what you’re looking for. That is enough to begin a conversation.",
    ],
    enquireHeading: "Enquire",
    practicalHeading: "Practical information",
    confidentialityHeading: "Confidentiality & privacy",
    urgentHeading: "If you need urgent help",
    urgentLead: "Psychotherapy is not an emergency service.",
    practical: [
      { label: "Location", key: "location" },
      { label: "Online sessions", key: "onlineSessions" },
      { label: "Session length", key: "sessionLength" },
      { label: "Fees", key: "fees" },
      { label: "Availability", key: "availability" },
      { label: "Cancellation policy", key: "cancellationPolicy" },
    ] as const,
  },
} as const;

export function displayName() {
  return site.therapist.fullName.startsWith("[TODO]")
    ? "[NAME]"
    : site.therapist.fullName;
}

export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}
