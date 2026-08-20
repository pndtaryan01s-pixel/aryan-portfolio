import { ContactInfo, EducationItem, Language, Project, SkillCategory } from '../types';

export const personalInfo: ContactInfo = {
  name: "Aryan Dubey",
  title: "Business Administration Student",
  email: "pndtaryan01s@gmail.com",
  phone: "+91 9911844152",
  location: "Faridabad, Haryana, India",
  address: "Village Palwali, Faridabad, Haryana",
  university: "YMCA University",
  college: "Aravali College",
  degree: "Bachelor of Business Administration (BBA)",
  duration: "2025 – 2028",
  summary: "Motivated Business Administration student with a strong sense of responsibility and organization. Proficient in core computer applications including word processing, spreadsheets, and presentation software. Eager to apply academic knowledge and a disciplined work ethic in a first professional role."
};

export const languages: Language[] = [
  {
    name: "English",
    level: "Professional Working Proficiency",
    fluency: "Fluent (Writing & Speaking)",
    description: "Business communication, executive summaries, presentations & academic research.",
    greeting: "Welcome to my portfolio!",
    flag: "🇬🇧"
  },
  {
    name: "Hindi",
    level: "Native / Bilingual",
    fluency: "Native Fluency",
    description: "Native mother tongue with seamless verbal articulation and cross-cultural communication.",
    greeting: "नमस्ते! मेरे पोर्टफोलियो में आपका स्वागत है।",
    flag: "🇮🇳"
  },
  {
    name: "German",
    level: "Elementary / Ongoing Learner",
    fluency: "A1/A2 Foundations",
    description: "Basic conversational phrases, vocabulary, and active international language interest.",
    greeting: "Hallo! Willkommen in meinem Portfolio.",
    flag: "🇩🇪"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    name: "Office & Productivity Software",
    description: "Core computer applications and technical workflow competencies",
    skills: [
      {
        name: "Spreadsheet Management (MS Excel)",
        level: "Advanced Proficiency",
        percentage: 90,
        description: "Data modeling, formula computation (VLOOKUP, INDEX/MATCH, SUMIFS), pivot tables, and dynamic visual dashboards.",
        keyHighlights: [
          "Financial formula modeling & variance calculations",
          "Automated pivot tables & dynamic charts",
          "Data cleansing, filtering & conditional formatting"
        ],
        iconName: "FileSpreadsheet"
      },
      {
        name: "Presentation Design (MS PowerPoint)",
        level: "High Proficiency",
        percentage: 88,
        description: "High-impact visual pitch decks, executive presentation storyboarding, infographics, and clear business narratives.",
        keyHighlights: [
          "Clean visual hierarchy & infographic layouts",
          "Pitch deck synthesis & market brief decks",
          "Slide master templating & consistent typography"
        ],
        iconName: "Presentation"
      },
      {
        name: "Word Processing (MS Word)",
        level: "Expert Layouts",
        percentage: 92,
        description: "Comprehensive documentation, executive reports, formal business correspondence, standard operating procedures (SOPs).",
        keyHighlights: [
          "Structured report templates & citations",
          "Professional styling, headers & table formatting",
          "Document automation & mail merge workflows"
        ],
        iconName: "FileText"
      }
    ]
  },
  {
    name: "Business Administration & Management",
    description: "Foundational domain knowledge in management, analytics, and organizational dynamics",
    skills: [
      {
        name: "Time Management & Organization",
        level: "Core Strength",
        percentage: 95,
        description: "Systematic task prioritization, agile academic scheduling, project milestone tracking, and deadline discipline.",
        keyHighlights: [
          "Prioritization matrices (Eisenhower technique)",
          "Milestone roadmapping & checklist execution",
          "Resource allocation for multi-task workflows"
        ],
        iconName: "Clock"
      },
      {
        name: "Responsibility & Reliability",
        level: "Distinguishing Trait",
        percentage: 96,
        description: "Proven commitment to high-standard execution, accountability in collaborative assignments, and dependable follow-through.",
        keyHighlights: [
          "100% on-time milestone delivery",
          "Proactive problem identification & resolution",
          "Ethical academic & business standard adherence"
        ],
        iconName: "ShieldCheck"
      },
      {
        name: "Business Analytics & Research",
        level: "Working Knowledge",
        percentage: 82,
        description: "Synthesizing market information, financial statement interpretation, competitive benchmarking, and trend analysis.",
        keyHighlights: [
          "Secondary market research & SWOT matrices",
          "Cost structure breakdown & budget tracking",
          "KPI evaluation & operational metric benchmarking"
        ],
        iconName: "TrendingUp"
      }
    ]
  }
];

export const educationHistory: EducationItem[] = [
  {
    degree: "Bachelor of Business Administration (BBA)",
    institution: "Aravali College",
    affiliatedTo: "YMCA University of Science and Technology",
    period: "2025 – 2028",
    status: "In Progress (Active Undergraduate)",
    location: "Faridabad, Haryana",
    description: "Rigorous 3-year undergraduate program focusing on general management, financial accounting, organizational behavior, marketing strategies, business law, and quantitative techniques.",
    coreSubjects: [
      "Principles & Practice of Management",
      "Financial Accounting & Cost Management",
      "Business Statistics & Quantitative Methods",
      "Organizational Behavior & Human Resources",
      "Marketing Management & Consumer Insights",
      "Business Communication & Professional Ethics"
    ],
    highlights: [
      "Consistent academic engagement in core management & analytical coursework",
      "Active participant in classroom case studies and business plan simulations",
      "Mastered practical computing applications tailored for corporate administration"
    ]
  }
];

export const projects: Project[] = [
  {
    id: "financial-budget-model",
    title: "Financial Budget & Cash Flow Forecast Model",
    category: "financial",
    categoryLabel: "Financial Analysis",
    shortDescription: "A dynamic MS Excel financial model with sensitivity analysis, variance calculations, and executive dashboard charts.",
    fullDescription: "Constructed a comprehensive, parameterized business financial projection model designed for a medium-scale retail startup. The workbook features automated P&L statements, monthly cash flow projections, cost variance monitors, and an executive KPI summary card using advanced Excel formulas and Pivot Charts.",
    role: "Lead Financial Modeler & Designer",
    duration: "Academic Semester Project",
    tools: ["MS Excel", "Pivot Tables", "Financial Ratios", "Conditional Formatting"],
    metrics: [
      { label: "Formulas Implemented", value: "35+" },
      { label: "Forecast Horizon", value: "36 Months" },
      { label: "Variance Accuracy", value: "100%" }
    ],
    deliverables: [
      "Dynamic 3-statement forecast sheet with automated sumifs and lookup references",
      "Scenario selector toggle (Conservative, Base, Aggressive growth cases)",
      "Executive graphical dashboard highlighting Breakeven Point and Gross Margin trends"
    ],
    keyTakeaways: [
      "Honed deep proficiency in Excel formula nesting, data validation rules, and chart formatting",
      "Learned how operational working capital cycles directly impact liquidity forecasting"
    ],
    featured: true,
    interactivePreviewType: "spreadsheet"
  },
  {
    id: "market-entry-strategy",
    title: "Market Entry & Competitive Strategy Deck",
    category: "strategy",
    categoryLabel: "Strategic Management",
    shortDescription: "High-impact MS PowerPoint presentation evaluating market viability, competitor positioning, and go-to-market tactics.",
    fullDescription: "Researched and created an executive-ready 16-slide pitch deck analyzing the competitive landscape for fast-moving consumer wellness goods in Tier-1 & Tier-2 Indian cities. Emphasized clear visual hierarchy, customer persona mapping, SWOT evaluation, and distinct value proposition frameworks.",
    role: "Strategic Analyst & Slide Designer",
    duration: "Case Study Simulation",
    tools: ["MS PowerPoint", "Market Research", "SWOT Framework", "Visual Storytelling"],
    metrics: [
      { label: "Slide Decks Created", value: "16 Slides" },
      { label: "Competitors Benchmarked", value: "5 Brands" },
      { label: "Target Demographics", value: "Tier 1 & 2" }
    ],
    deliverables: [
      "Clean, modern 16:9 executive presentation deck with consistent custom color palettes",
      "Competitor matrix mapping pricing vs. feature parity",
      "Actionable 4-phase rollout roadmap with milestones and key performance indicators (KPIs)"
    ],
    keyTakeaways: [
      "Mastered slide master typography, infographic design, and executive summary condensation",
      "Strengthened ability to distill complex qualitative research into rapid executive takeaways"
    ],
    featured: true,
    interactivePreviewType: "presentation"
  },
  {
    id: "business-operations-sop",
    title: "Standard Operating Procedures (SOP) & Documentation",
    category: "operations",
    categoryLabel: "Operations & Process",
    shortDescription: "Structured business operations manual and compliance documentation formatted cleanly in MS Word.",
    fullDescription: "Authored a complete, formal 24-page Standard Operating Procedure (SOP) document outlining daily administrative, inventory intake, and vendor onboarding protocols for an enterprise service department. Implemented automated tables of contents, standardized heading schemes, and process flowcharts.",
    role: "Process Documentation Specialist",
    duration: "Management Practice Project",
    tools: ["MS Word", "Process Mapping", "Documentation Standards", "Layout Design"],
    metrics: [
      { label: "Standardized SOPs", value: "8 Workflows" },
      { label: "Page Count", value: "24 Pages" },
      { label: "Compliance Checklist", value: "15 Items" }
    ],
    deliverables: [
      "Standardized multi-tier document template with automated table of contents and page numbering",
      "Visual step-by-step decision flowcharts for approval hierarchies",
      "Audit and sign-off compliance checklists for department supervisors"
    ],
    keyTakeaways: [
      "Established mastery over professional MS Word styling, section breaks, and macro-free templates",
      "Understood how standardized documentation minimizes operational friction and training overhead"
    ],
    featured: true,
    interactivePreviewType: "report"
  },
  {
    id: "campus-symposium-logistics",
    title: "University Business Forum Planning & Coordination",
    category: "research",
    categoryLabel: "Organizational Leadership",
    shortDescription: "Resource allocation, scheduling, and logistics coordination for a collegiate business leadership seminar.",
    fullDescription: "Coordinated cross-functional task schedules, participant registration rosters, and audio-visual resource allocation for a 150+ attendee campus academic seminar. Tracked budget expenditures and managed real-time schedule adjustments with zero downtime.",
    role: "Logistics Coordinator & Time Manager",
    duration: "Collegiate Event",
    tools: ["MS Excel", "Time Management", "Event Logistics", "Team Communication"],
    metrics: [
      { label: "Attendees Managed", value: "150+" },
      { label: "Budget Variance", value: "< 2%" },
      { label: "Session Schedule Adherence", value: "100%" }
    ],
    deliverables: [
      "Minute-by-minute event master timeline and speaker coordination sheet",
      "Real-time attendee registration tracker with live attendance tally",
      "Post-event expense consolidation report submitted to college administration"
    ],
    keyTakeaways: [
      "Demonstrated reliable on-the-ground leadership, responsibility, and cool-headed problem resolution",
      "Validated time management frameworks under tight multi-stakeholder deadlines"
    ],
    featured: false,
    interactivePreviewType: "workflow"
  }
];

export const coreStrengths = [
  {
    title: "Meticulous Attention to Detail",
    description: "Committed to delivering error-free spreadsheets, polished slide decks, and rigorously formatted documentation.",
    icon: "CheckCircle2"
  },
  {
    title: "Disciplined Work Ethic",
    description: "Self-driven accountability, punctual delivery on all commitments, and a high degree of personal responsibility.",
    icon: "Award"
  },
  {
    title: "Rapid Learning Agility",
    description: "Quick to master new software tools, adapt to evolving business workflows, and absorb complex business concepts.",
    icon: "Zap"
  },
  {
    title: "Multilingual Communication",
    description: "Versatile communication abilities across English, Hindi, and foundational German for diverse workplace environments.",
    icon: "Globe"
  }
];
