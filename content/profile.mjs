const netlifySiteUrl = process.env.NETLIFY === 'true' ? process.env.URL : undefined;

export const profile = {
  name: 'Abdullah Usman',
  initials: 'AU',
  role: 'AI/ML Engineer · Agentic AI & Intelligent Automation',
  headline: ['Engineering AI that', 'works beyond the demo.'],
  intro: 'I build AI agents, automate business workflows, and test how these systems behave when inputs, tools, or expectations change. My work spans applied machine learning and full-stack product development.',
  location: 'Istanbul, Türkiye',
  availability: 'Open to international remote opportunities',
  academicStatus: 'Final-year BS Computer Science · International exchange',
  email: 'abdullahusman.dev@gmail.com',
  phone: '+92-317-7316347',
  github: 'https://github.com/AbdullahUsman0',
  linkedin: 'https://www.linkedin.com/in/abdullah-usman-fast/',
  siteUrl: netlifySiteUrl?.replace(/\/$/, '') || 'https://abdullahusman0.github.io',
};

export const focus = [
  {title: 'AI agents & automation', description: 'Tool calling, human approvals and business-system integrations.', filter: 'ai-agents'},
  {title: 'Evaluation & reliability', description: 'Scenario-based testing, failure analysis and repeatable evaluations.', filter: 'evaluation'},
  {title: 'Applied ML & RAG', description: 'Multilingual NLP, retrieval and small-model experimentation.', filter: 'applied-ai'},
  {title: 'Full-stack engineering', description: 'APIs and data workflows that connect AI to web and mobile products.', filter: 'full-stack'},
];

export const experience = [
  {
    id: 'swiftsolutions', title: 'SwiftSolutions', category: 'Professional experience', status: 'Completed',
    role: 'Domain Implementation and Testing — Agentic AI Workflows', dates: 'January–April 2026', location: 'Full-time · Remote',
    description: 'Implemented domain-specific workflows and validated multi-agent behavior across scenarios.',
    responsibilities: [
      'Translated domain requirements into agent workflows and checked their behavior against expected outcomes.',
      'Used Python to automate workflow checks and evaluate reliability, correctness and performance across scenarios.',
      'Analyzed recurring failure cases and refined prompts and context to address them.',
    ],
    technologies: ['Agentic AI', 'Python', 'Workflow QA', 'Prompt and context evaluation'],
  },
  {
    id: 'blunder-bot', title: 'Blunder Bot Technologies', category: 'Professional experience', status: 'Internship',
    role: 'AI Automation Intern', location: 'Australia · Remote',
    description: 'Built client-facing automation for business messaging, with a focus on affordable WhatsApp workflows.',
    responsibilities: [
      'Developed chatbots and connected language models with external APIs for client workflows.',
      'Built a business messaging bot with cost efficiency as a design goal.',
      'Implemented end-to-end handoffs across messaging and business process steps.',
    ],
    technologies: ['WhatsApp', 'LLM integration', 'External APIs', 'Business process automation'],
  },
  {
    id: 'pitb', title: 'Punjab Information Technology Board', category: 'Professional experience', status: 'Internship',
    role: 'AI Intern', location: 'Lahore, Pakistan',
    description: 'Contributed to AI/ML applications for public-sector digital services and to the redesign of a chatbot.',
    responsibilities: [
      'Worked on data processing, pipeline improvements and model testing.',
      'Contributed to chatbot architecture changes aimed at faster, more effective responses.',
      'Supported AI integration for public-sector workflows.',
    ],
    technologies: ['Applied ML', 'Data processing', 'Model testing', 'Chatbot architecture'],
  },
  {
    id: 'kazinex', title: 'Kazinex', category: 'Professional experience', status: 'Completed',
    role: 'Technical Project Management Intern', dates: 'June–July 2026', location: 'UAE · Remote',
    description: 'Supported technical project planning, progress reporting and milestone tracking.',
    responsibilities: [
      'Worked with Primavera P6 schedules and XER files.',
      'Prepared structured progress reports and supported resource allocation and milestone tracking.',
      'Gained exposure to AI-assisted project management workflows.',
    ],
    technologies: ['Primavera P6', 'XER', 'Scheduling', 'Progress reporting'],
  },
];

export const ventures = [
  {id: 'aeroxify', title: 'Aeroxify', status: 'Co-Founder · In development', description: 'Developing a technology venture focused on AI, automation and software. My work combines product engineering and discovery with business development and cross-functional collaboration.', details: 'Co-developed five prototype concepts for business workflows, covering quotation management, field operations, document processing, project operations and customer management.'},
  {id: 'arvista', title: 'ARVista Technologies', status: 'Hospitality AR · Product development', description: 'Exploring interactive 3D restaurant menus that help diners visualize dishes on their phones. The venture combines technical research, product design and exploration of a business model.', details: 'The engineering challenge is keeping 3D dishes realistic and responsive on mobile while giving devices with limited AR capabilities a usable fallback.', link: 'https://github.com/AbdullahUsman0/ARVISTA-Tech'},
];

export const socialImpact = {
  id: 'kaflah', title: 'Kaflah and community organizations', status: 'Nonprofit technology',
  description: 'Contributed website development and digital workflow improvements to support nonprofit operations and help organizations manage routine work.',
};

export const education = [
  {id: 'fast', title: 'FAST-NUCES Lahore', field: 'BS Computer Science', dates: '2023–present', location: 'Lahore, Pakistan'},
  {id: 'fsmvu', title: 'Fatih Sultan Mehmet Vakıf University', field: 'International exchange · AI & Data Science', dates: 'September 2026–January 2027', location: 'Istanbul, Türkiye'},
];

export const recognition = [
  {title: 'Dean’s List', detail: 'Recognized by FAST-NUCES for exceptional academic performance.'},
  {title: 'Third place · Neural Nova', detail: 'Machine learning competition · B.Tech Fest, BNU'},
  {title: 'Fourth place · Idea competition', detail: 'FAST Job Fair'},
];

export const leadership = [
  {
    role: 'General Secretary',
    organization: 'Character Building Society',
    description: 'I helped run the society’s day-to-day operations and coordinated the teams behind its events, publicity, media, design, and setup. The society brings students together to discuss ethics and social responsibility through talks and awareness sessions.',
  },
  {
    role: 'Executive Council Member',
    organization: 'Idyllic Youth',
    description: 'I contributed to planning and coordinating student initiatives with the executive council. Idyllic Youth gives students a place to build practical skills and connect with others interested in social entrepreneurship and community work.',
  },
  {
    role: 'Head of Event Management',
    organization: 'FASTCARE',
    description: 'I led event planning and logistics for FASTCARE, coordinating schedules and team responsibilities for community-service events. The society focuses on supporting people experiencing hardship in the local community.',
  },
];

export const campusAmbassadors = [
  {
    organization: 'Bano Qabil Pakistan',
    role: 'Campus Ambassador',
    event: 'Alibaba Cloud AI Hackathon Pakistan 2026',
    status: '2026',
    achievement: 'Regional Finalist',
    description: 'I represented Bano Qabil Pakistan on campus and competed in the same nationwide AI hackathon. Alkhidmat Foundation Pakistan reported more than 16,000 applications across the country.',
    sourceLabel: 'Read the hackathon recap',
    sourceUrl: 'https://alkhidmat.org/about-us/latest/blog/alibaba-cloud-x-alkhidmat-ai-hackathon-2026',
  },
  {
    organization: 'LUMS Religious Society (LRS)',
    role: 'Campus Ambassador',
    event: 'LUMS Religious Festival 2027',
    status: 'Current',
    description: 'I represent the LUMS Religious Festival on campus and help students find information about taking part. The society’s annual festival brings together student delegations from across Pakistan for competitions, talks and community events.',
    sourceLabel: 'Visit the festival’s Instagram',
    sourceUrl: 'https://www.instagram.com/lumsreligiousfestival/',
  },
];

export const certifications = [
  {title: 'Build AI Agents with n8n'},
  {title: 'Generative AI Application Developer', detail: 'NCEAC–HEC'},
];

export const skills = [
  {title: 'Agents & orchestration', tools: ['OpenAI', 'n8n', 'MCP', 'Human approval workflows']},
  {title: 'AI, NLP & evaluation', tools: ['Python', 'PyTorch', 'scikit-learn', 'Transformers', 'RAG', 'Whisper', 'llama.cpp', 'LoRA']},
  {title: 'Software & data', tools: ['FastAPI', 'React', 'TypeScript', 'Node.js', 'React Native', 'MySQL', 'MongoDB', 'Docker', 'C++']},
];

export const cvVariants = [
  {title: 'Agentic AI & Automation Engineer CV', file: 'agentic-ai-automation.pdf'},
  {title: 'AI Evaluation & Quality Engineer CV', file: 'ai-evaluation-quality.pdf'},
  {title: 'Applied AI/ML & GenAI Engineer CV', file: 'applied-ai-genai.pdf'},
  {title: 'AI Software & Full-Stack Engineer CV', file: 'ai-software-full-stack.pdf'},
  {title: 'AI/ML Research CV', file: 'ai-ml-research.pdf'},
];
