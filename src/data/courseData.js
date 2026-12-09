export const WHATSAPP_NUMBER = '919919990666';
export const PHONE_DISPLAY = '+91 99199 90666';
export const PHONE_HREF = 'tel:+919919990666';
export const WHATSAPP_MESSAGE =
  'Hello CADD Mantra, I am interested in the AI Power Skills course starting on 22 December 2026. Please share admission details.';

export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export const COURSE_META = {
  brand: 'CADD Mantra',
  tagline: 'Learn AI. Apply AI. Think Smarter.',
  badge: 'ADMISSIONS OPEN',
  title: 'AI Power Skills',
  subheading: 'Work Smarter with Artificial Intelligence',
  summary:
    'A practical, hands-on programme to help you use AI confidently in everyday and professional work.',
  duration: '21 Sessions | 21 Contact Hours',
  sessionFormat: '21 sessions × 1 hour (21 contact hours)',
  startDate: '22 December 2026',
  classTime: '11:00 AM',
  venueName: 'CADD Mantra',
  venueAddressLine1: 'Murli Bhawan, near Sriram Tower,',
  venueAddressLine2: 'Hazratganj, Lucknow.',
  website: 'www.caddmantra.com',
};

export const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: "What You'll Learn", href: '#what-you-learn' },
  { label: 'Course Syllabus', href: '#syllabus' },
  { label: 'Who Can Join', href: '#who-can-join' },
  { label: 'Contact', href: '#contact' },
];

export const COURSE_HIGHLIGHTS = [
  {
    value: '21',
    label: '21 practical sessions',
    detail: 'Structured day-by-day curriculum across three core modules.',
  },
  {
    value: '1 Hr',
    label: '1 hour per session',
    detail: 'Focused 21 contact hours scheduled from 11:00 AM.',
  },
  {
    value: 'Lab',
    label: 'Hands-on learning',
    detail: 'Daily guided exercises grounded in real workplace tasks.',
  },
  {
    value: '10+',
    label: 'Portfolio-based practical exercises',
    detail: 'Build verified templates, documents, briefs, slides, and sheets.',
  },
  {
    value: 'Day 21',
    label: 'Final capstone presentation and certificate award',
    detail: 'Five-minute project presentation evaluated against a rubric.',
  },
];

export const LEARNING_CATEGORIES = [
  {
    number: '01',
    icon: 'cpu',
    title: 'Use AI Tools Confidently',
    description:
      'Understand how generative AI systems work, configure privacy and data-control settings, and select the right assistant for each task.',
  },
  {
    number: '02',
    icon: 'sliders',
    title: 'Write Effective Prompts',
    description:
      'Apply a structured six-stage instruction framework, debug flawed prompts, and build a reusable library of 20 tested templates.',
  },
  {
    number: '03',
    icon: 'mail',
    title: 'Emails, Reports and Resumes',
    description:
      'Draft purpose-first business correspondence, one-page reports, standard operating procedures, meeting minutes, and edited documents.',
  },
  {
    number: '04',
    icon: 'searchCheck',
    title: 'Research and Fact-Check AI',
    description:
      'Scope researchable questions, identify quality sources, spot AI error categories, and compile evidence-based research briefs.',
  },
  {
    number: '05',
    icon: 'presentation',
    title: 'Slides, Posters and Visuals',
    description:
      'Structure five-slide presentations with speaker notes, write visual briefs for awareness posters, and plan 60-second video scripts.',
  },
  {
    number: '06',
    icon: 'barChart',
    title: 'Data, Excel and Smart Decisions',
    description:
      'Clean datasets, generate and manually verify spreadsheet formulas, create accurate charts, and apply structured decision frameworks.',
  },
];

export const SYLLABUS_MODULES = [
  {
    id: 'module-1',
    code: 'MODULE 1',
    title: 'FOUNDATIONS OF APPLIED AI & STRUCTURED COMMUNICATION',
    dayRange: 'Days 1–7',
    summary:
      'Build mental models of generative AI, configure your digital workspace safely, master the six-stage instruction framework, and produce reusable templates and business messages.',
    sessions: [
      {
        day: 1,
        title: 'Introduction to Generative AI & Digital Workspace Setup',
        topics: [
          'Definitions: Artificial Intelligence, Machine Learning, Generative AI & Large Language Models',
          'How AI systems generate responses: tokens, probabilistic prediction and the context window',
          'Capabilities & limitations, including inaccurate outputs and knowledge cut-off',
          'Overview of available AI assistants & criteria for selecting a tool for a given task',
          'Account set-up, interface orientation, privacy & data-control settings',
        ],
        exercise:
          'Configure two tools, submit the same query to both and record differences in quality and tone.',
        deliverable: 'Set-up checklist and tool comparison note',
      },
      {
        day: 2,
        title: 'Identifying High-Value Productivity Use Cases',
        topics: [
          'Screening tasks for AI suitability: repetitive, text-heavy, low-risk & easily verified',
          'Ten core applications: rewriting, summarising, explaining, brainstorming, translating, planning, drafting, proofreading, comparing and formatting',
          'Estimating time saved against a manual baseline',
          'First-pass judgement of output quality',
        ],
        exercise:
          "Complete ten micro-tasks from the participant's own work context & log time taken against the manual estimate.",
        deliverable: 'Productivity impact log',
      },
      {
        day: 3,
        title: 'Structured Instruction Design Framework',
        topics: [
          'Six-stage prompt structure: role, task, context, limits, output format and checks',
          'Purpose of each stage and its effect on the quality of the response',
          'Structured versus unstructured requests: a controlled comparison',
          'Selecting the stages that a given task requires',
        ],
        exercise:
          'Convert three vague requests into complete six-stage prompts & compare outputs against stated criteria.',
        deliverable: 'Personal reference template',
      },
      {
        day: 4,
        title: 'Advanced Instruction Techniques',
        topics: [
          'Instructions with & without worked examples',
          'Role assignment & audience specification',
          'Step-wise reasoning & output constraints',
          'Structured output formats: tables & lists',
          'Iterative refinement, follow-up instructions & asking the system to seek clarification',
        ],
        exercise:
          'Apply each technique to one common task & rank the results on a scoring sheet.',
        deliverable: 'Technique comparison matrix',
      },
      {
        day: 5,
        title: 'Quality Review & Refinement of Instructions',
        topics: [
          'Common causes of poor output: ambiguity, missing context, excessive scope and conflicting instructions',
          'Revision cycle: diagnose, revise, retest and record',
          'Version control using simple naming conventions',
          'Before-and-after documentation of changes',
        ],
        exercise:
          'Debug five deliberately flawed prompts & record the cause and the corrective change for each.',
        deliverable: 'Instruction revision log',
      },
      {
        day: 6,
        title: 'Building a Reusable Instruction Library',
        topics: [
          'Converting effective prompts into reusable templates',
          'Categorisation by use case: study, work, business and personal',
          'Placeholders for adaptable templates',
          'Naming, storage and sharing conventions',
          'Repeatability testing with varied inputs',
        ],
        exercise:
          'Assemble 20 tested templates across study, office and business scenarios.',
        deliverable: 'Portfolio Item 1: library of 20 templates',
      },
      {
        day: 7,
        title: 'Professional Business Correspondence',
        topics: [
          'Audience analysis and purpose-first structure',
          'Message types: requests, follow-ups, escalations, applications, replies and apologies',
          'Tone calibration: formal, neutral and persuasive',
          'Human review for accuracy and personal voice; pre-send checklist',
        ],
        exercise:
          "Draft, refine and finalise five messages relevant to the participant's own context.",
        deliverable: 'Portfolio Item 2: set of five professional messages',
      },
    ],
  },
  {
    id: 'module-2',
    code: 'MODULE 2',
    title: 'BUSINESS DOCUMENTATION, RESEARCH & KNOWLEDGE MANAGEMENT',
    dayRange: 'Days 8–14',
    summary:
      'Produce reports, SOPs, summaries, and meeting trackers; plan structured research, verify AI outputs against primary sources, create study kits, and compile an evidence-based brief.',
    sessions: [
      {
        day: 8,
        title: 'Business Reports & Standard Operating Procedures',
        topics: [
          'Report structure: summary, findings, analysis and recommendation',
          'SOP structure: purpose, scope, responsibilities, procedure, controls and revision history',
          'Outline-first and section-by-section drafting',
          'Consistency checks across sections',
        ],
        exercise:
          'Produce a one-page report and a stepwise SOP on a process familiar to the participant.',
        deliverable: 'Portfolio Items 3 and 4: report and SOP',
      },
      {
        day: 9,
        title: 'Document Editing & Executive Summarization',
        topics: [
          'Summary levels: executive, bullet-point & section-wise',
          'Editing passes: structure, clarity, grammar and style',
          'Strategy for handling long documents',
          'Verifying that meaning is preserved after editing',
        ],
        exercise:
          'Summarise a three-to-five page document at three levels and edit a rough draft with a documented change list.',
        deliverable: 'Summary pack with original-versus-edited comparison',
      },
      {
        day: 10,
        title: 'Meeting Minutes, Action Tracking & Checklists',
        topics: [
          'Minutes format: attendees, agenda, decisions & actions',
          'Action tracker fields: owner, due date & status',
          'Checklist design for recurring workflows',
          'Handling confidential meeting content',
        ],
        exercise:
          'Convert raw meeting notes into minutes and an action tracker; create a checklist for a recurring task.',
        deliverable: 'Minutes template, action tracker & checklist',
      },
      {
        day: 11,
        title: 'Research Planning and Source Identification',
        topics: [
          'From topic to researchable question: scope, boundaries and sub-questions',
          'Keyword and search-string development',
          'Source discovery and source-quality criteria',
          'Assistants with and without live source access',
        ],
        exercise:
          'Scope a topic of choice and produce a question tree and a source plan.',
        deliverable: 'Research scoping sheet',
      },
      {
        day: 12,
        title: 'Information Verification and Risk Control',
        topics: [
          'Error categories: factual, numerical, citation, time-related and logical',
          'Verification methods: triangulation, primary-source checking, lateral reading & cross-tool comparison',
          'Red flags and confidence signals in AI output',
          'Verification checklist and audit documentation',
        ],
        exercise:
          'Audit an AI-generated answer containing seeded errors; classify and correct each.',
        deliverable: 'Verification checklist and audit record',
      },
      {
        day: 13,
        title: 'Learning Material and Study Planning',
        topics: [
          'Active recall and question types: multiple-choice, short answer & application',
          'Structured note formats such as Cornell & outline notes',
          'Spaced revision scheduling',
          'Goal-based planning with time-boxed study blocks',
        ],
        exercise:
          'Generate a quiz, structured notes and a two-week study plan from a chosen syllabus topic.',
        deliverable: 'Study kit',
      },
      {
        day: 14,
        title: 'Evidence-Based Research Brief',
        topics: [
          'Brief structure: background, key findings, evidence, implications & references',
          'Integrating the outputs of Days 11 & 12',
          'Citation discipline & correct paraphrasing',
          'Final accuracy review',
        ],
        exercise:
          'Compile a two-page research brief using the scoping sheet and verified sources.',
        deliverable: 'Portfolio Item 5: research brief',
      },
    ],
  },
  {
    id: 'module-3',
    code: 'MODULE 3',
    title: 'COMMUNICATION DESIGN, DATA ANALYSIS AND CAPSTONE',
    dayRange: 'Days 15–21',
    summary:
      'Design presentations, posters, and video scripts; clean datasets and analyse spreadsheet charts responsibly; map a capstone workflow and present your portfolio.',
    sessions: [
      {
        day: 15,
        title: 'Presentation Development',
        topics: [
          'Storyline design and one message per slide',
          'Slide content and speaker notes',
          'Layout, hierarchy, contrast and white space',
          'Applying content to a presentation template',
        ],
        exercise:
          "Build a five-slide presentation with speaker notes on a topic from the participant's portfolio.",
        deliverable: 'Portfolio Item 6: five-slide presentation',
      },
      {
        day: 16,
        title: 'Visual Communication & Poster Design',
        topics: [
          'Visual brief structure: subject, style, composition, lighting and aspect ratio',
          'Poster hierarchy: headline, visual, supporting text & call to action',
          'Limitations: text rendering, factual accuracy & bias',
          'Usage rights & disclosure of AI-generated imagery',
        ],
        exercise:
          'Design an event or awareness poster using an AI-generated visual & produce supporting images.',
        deliverable: 'Portfolio Items 7 & 8: poster & visuals',
      },
      {
        day: 17,
        title: 'Video Content Planning & Digital Copywriting',
        topics: [
          'Script structure: opening hook, body & call to action',
          'Shot list & storyboard fundamentals',
          'Captions, hashtags & platform-specific adaptation',
          'Accessibility: subtitles & readable on-screen text',
        ],
        exercise:
          'Write a 60-second script, a shot list and three platform-specific captions.',
        deliverable: 'Script and caption pack',
      },
      {
        day: 18,
        title: 'Spreadsheet Efficiency & Data Preparation',
        topics: [
          'Core functions: SUM, AVERAGE, IF, COUNTIF, SUMIF & LOOKUP functions',
          'Data cleaning: duplicates, blanks & inconsistent formats',
          'Describing a formula requirement in plain language',
          'Validation through spot checks & test values',
        ],
        exercise:
          'Clean a sample dataset & apply AI-generated formulas, verifying each result manually.',
        deliverable: 'Formula workbook with validation notes',
      },
      {
        day: 19,
        title: 'Data Analysis and Visual Reporting',
        topics: [
          'Descriptive analysis: totals, averages, trends, outliers and comparisons',
          'Chart selection: bar, line, pie and scatter',
          'Chart integrity: axes, labels, scale and source notes',
          'Writing insight statements; data privacy when using AI tools',
        ],
        exercise:
          'Analyse a dataset, produce one chart and write three insight statements.',
        deliverable: 'Portfolio Items 9 and 10: data analysis and chart',
      },
      {
        day: 20,
        title: 'Process Design and Capstone Planning',
        topics: [
          'Decision frameworks: pros and cons, weighted scoring and SWOT',
          'Process mapping and sequencing of linked instructions',
          'Capstone planning: scope, milestones and deliverables',
          'Selecting a project track: job application, study, business marketing, office toolkit or teaching',
        ],
        exercise:
          'Draft the capstone plan and workflow map; confirm the project track with the facilitator.',
        deliverable: 'Capstone plan and workflow map',
      },
      {
        day: 21,
        title: 'Capstone Presentation, Evaluation and Certification',
        topics: [
          'Five-minute presentation guidelines',
          'Evaluation against the published rubric',
          'Portfolio submission and reflection',
          'Next-step roadmap for continued skill development',
        ],
        exercise: 'Deliver the final presentation and submit the portfolio.',
        deliverable: 'Final submission and certificate award',
      },
    ],
  },
];

export const PORTFOLIO_OUTCOMES = [
  {
    tag: 'Day 6 · Portfolio Item 1',
    title: 'Prompt templates and instruction library',
    description:
      'A categorised collection of 20 tested, reusable prompt templates built with placeholders across study, office, and business scenarios.',
  },
  {
    tag: 'Day 7 · Portfolio Item 2',
    title: 'Professional business messages',
    description:
      'Five finalised messages—covering requests, follow-ups, applications, replies, or escalations—reviewed for accuracy and tone.',
  },
  {
    tag: 'Days 8–10 · Portfolio Items 3 & 4',
    title: 'Reports, SOPs and meeting documentation',
    description:
      'A one-page business report, a stepwise Standard Operating Procedure, multi-level summaries, meeting minutes, and an action tracker.',
  },
  {
    tag: 'Days 11–14 · Portfolio Item 5',
    title: 'Research brief and verification checklist',
    description:
      'A two-page evidence-based research brief backed by a research scoping sheet, source plan, and error audit record.',
  },
  {
    tag: 'Days 15–17 · Portfolio Items 6, 7 & 8',
    title: 'Presentation, poster and visual content',
    description:
      'A five-slide presentation with speaker notes, an event or awareness poster with supporting visuals, and a 60-second video script pack.',
  },
  {
    tag: 'Days 18–19 · Portfolio Items 9 & 10',
    title: 'Spreadsheet and data analysis work',
    description:
      'A cleaned dataset with manually verified Excel formulas, a properly labelled chart, and three structured insight statements.',
  },
  {
    tag: 'Days 20–21 · Capstone',
    title: 'Final capstone project and portfolio submission',
    description:
      'A workflow map and five-minute final presentation on a chosen track (job application, study, business marketing, office toolkit, or teaching) evaluated for certificate award.',
  },
];

export const AUDIENCE_GROUPS = [
  {
    icon: 'graduationCap',
    title: 'Students',
    description:
      'Create active-recall quizzes, structured Cornell or outline notes, two-week study plans, and verified research briefs.',
  },
  {
    icon: 'briefcase',
    title: 'Job Seekers',
    description:
      'Apply structured AI workflows to business correspondence, job application tracks, presentations, and a documented practical portfolio.',
  },
  {
    icon: 'building',
    title: 'Working Professionals',
    description:
      'Streamline daily emails, executive summaries, SOPs, meeting minutes, action trackers, and spreadsheet analysis.',
  },
  {
    icon: 'laptop',
    title: 'Freelancers',
    description:
      'Build repeatable prompt templates, visual communication briefs, digital copywriting packs, and client-ready reports.',
  },
  {
    icon: 'trendingUp',
    title: 'Entrepreneurs',
    description:
      'Use decision frameworks, marketing copy planning, data reporting, and standard operating procedures across day-to-day operations.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What is the AI Power Skills programme?',
    answer:
      'AI Power Skills is a practical, hands-on training programme by CADD Mantra designed to help participants use AI tools confidently in everyday and professional work—covering structured prompting, business documentation, research verification, visual communication, spreadsheet analysis, and a final capstone project.',
  },
  {
    question: 'How long is the course?',
    answer:
      'The programme runs for 21 sessions of 1 hour each, totalling 21 contact hours across three structured modules.',
  },
  {
    question: 'When does the course start?',
    answer:
      'The upcoming batch starts on 22 December 2026, with classes scheduled from 11:00 AM.',
  },
  {
    question: 'Who can join?',
    answer:
      'The programme is open to Students, Job Seekers, Working Professionals, Freelancers, and Entrepreneurs. For specific eligibility or prerequisite questions, please contact the CADD Mantra team directly.',
  },
  {
    question: 'What will I learn?',
    answer:
      'You will learn six core areas across 21 sessions: using AI tools confidently, writing effective prompts, drafting emails, reports and resumes, researching and fact-checking AI outputs, creating slides, posters and visuals, and working with data, Excel formulas, and structured decision frameworks.',
  },
  {
    question: 'Is the programme practical?',
    answer:
      'Yes. Every single session includes a hands-on practical exercise and a concrete deliverable—building up to 10 portfolio items (such as a 20-template prompt library, business messages, a report and SOP, a research brief, slides, a poster, and spreadsheet analysis) plus a final capstone presentation.',
  },
  {
    question: 'How can I enquire about admission?',
    answer:
      'You can enquire directly on WhatsApp or call +91 99199 90666 for admission details, seat availability, and fee information, or visit the CADD Mantra centre in Hazratganj, Lucknow.',
  },
  {
    question: 'Where is the training centre located?',
    answer:
      'The training centre is located at CADD Mantra, Murli Bhawan, near Sriram Tower, Hazratganj, Lucknow.',
  },
];
