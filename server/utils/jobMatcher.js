/**
 * Predefined job dataset
 */
export const JOBS_DATABASE = [
  {
    id: 1,
    role: 'Full Stack',
    title: 'Senior Full Stack Developer',
    company: 'TechCorp',
    description: 'Build and scale SaaS features across frontend and backend systems.',
    responsibilities: [
      'Lead feature development across React and Node.js services',
      'Design APIs, data models, and performance improvements',
      'Mentor engineers and review production code',
    ],
    salary: '$130,000 - $165,000',
    required_skills: [
      'React',
      'Node.js',
      'MongoDB',
      'JavaScript',
      'Express',
      'REST APIs',
    ],
  },
  {
    id: 2,
    role: 'Frontend',
    title: 'Frontend Developer',
    company: 'DesignStudio',
    description: 'Create polished web interfaces with strong UX and performance.',
    responsibilities: [
      'Build reusable React components and page-level features',
      'Collaborate with product designers on interaction patterns',
      'Improve accessibility and Core Web Vitals',
    ],
    salary: '$95,000 - $125,000',
    required_skills: [
      'React',
      'CSS',
      'JavaScript',
      'Tailwind',
      'TypeScript',
      'Figma',
    ],
  },
  {
    id: 3,
    role: 'Backend',
    title: 'Backend Developer',
    company: 'CloudServices',
    description: 'Develop robust backend services and high-throughput APIs.',
    responsibilities: [
      'Design and maintain REST APIs with Express',
      'Optimize MongoDB queries and service reliability',
      'Implement observability and error handling',
    ],
    salary: '$110,000 - $145,000',
    required_skills: [
      'Node.js',
      'MongoDB',
      'Express',
      'REST APIs',
      'AWS',
      'Docker',
    ],
  },
  {
    id: 4,
    role: 'Data',
    title: 'Data Engineer',
    company: 'DataLabs',
    description: 'Build reliable data pipelines and analytics infrastructure.',
    responsibilities: [
      'Implement ETL workflows and data modeling',
      'Maintain distributed processing jobs',
      'Partner with analytics and product stakeholders',
    ],
    salary: '$120,000 - $150,000',
    required_skills: [
      'Python',
      'SQL',
      'ETL',
      'Apache Spark',
      'AWS',
      'Data Warehouse',
    ],
  },
  {
    id: 5,
    role: 'DevOps',
    title: 'DevOps Engineer',
    company: 'InfraStack',
    description: 'Own cloud infrastructure, deployment pipelines, and reliability.',
    responsibilities: [
      'Automate CI/CD workflows and cloud provisioning',
      'Monitor services and incident response',
      'Improve security posture and deployment standards',
    ],
    salary: '$125,000 - $160,000',
    required_skills: [
      'Docker',
      'Kubernetes',
      'AWS',
      'CI/CD',
      'Linux',
      'Terraform',
    ],
  },
  {
    id: 6,
    role: 'Product',
    title: 'Product Manager',
    company: 'InnovateCo',
    description: 'Drive roadmap execution from discovery to delivery.',
    responsibilities: [
      'Define product strategy and quarterly priorities',
      'Write clear product requirements and success metrics',
      'Coordinate cross-functional execution',
    ],
    salary: '$115,000 - $155,000',
    required_skills: [
      'Product Strategy',
      'Analytics',
      'Communication',
      'Leadership',
      'Roadmap Planning',
      'Agile',
    ],
  },
  {
    id: 7,
    role: 'AI/ML',
    title: 'Machine Learning Engineer',
    company: 'NeuroScale',
    description: 'Build, train, and deploy ML models for production recommendation systems.',
    responsibilities: [
      'Train and tune supervised and deep learning models',
      'Deploy inference services and monitor drift',
      'Collaborate with product and data teams on model impact',
    ],
    salary: '$145,000 - $185,000',
    required_skills: [
      'Python',
      'TensorFlow',
      'PyTorch',
      'MLOps',
      'Feature Engineering',
      'Model Monitoring',
    ],
  },
  {
    id: 8,
    role: 'AI/ML',
    title: 'Applied AI Engineer',
    company: 'GenAssist',
    description: 'Ship LLM-powered workflows and retrieval systems in customer-facing products.',
    responsibilities: [
      'Build prompt orchestration pipelines',
      'Design and evaluate RAG systems',
      'Implement guardrails and output quality checks',
    ],
    salary: '$135,000 - $175,000',
    required_skills: [
      'LLMs',
      'Prompt Engineering',
      'RAG',
      'Vector Databases',
      'Python',
      'FastAPI',
    ],
  },
  {
    id: 9,
    role: 'Data Science',
    title: 'Data Scientist',
    company: 'InsightWorks',
    description: 'Drive business decisions with statistical modeling and experimentation.',
    responsibilities: [
      'Develop predictive models and segmentation approaches',
      'Run A/B experiments and interpret outcomes',
      'Communicate insights to business stakeholders',
    ],
    salary: '$125,000 - $160,000',
    required_skills: [
      'Python',
      'SQL',
      'Statistics',
      'Experimentation',
      'Machine Learning',
      'Data Visualization',
    ],
  },
  {
    id: 10,
    role: 'Security',
    title: 'Cybersecurity Engineer',
    company: 'SecureGrid',
    description: 'Protect cloud and application infrastructure through proactive security practices.',
    responsibilities: [
      'Implement security controls and threat detection',
      'Perform vulnerability triage and remediation',
      'Define secure SDLC practices',
    ],
    salary: '$130,000 - $170,000',
    required_skills: [
      'Threat Modeling',
      'SIEM',
      'Cloud Security',
      'Identity and Access Management',
      'Incident Response',
      'Network Security',
    ],
  },
  {
    id: 11,
    role: 'Mobile',
    title: 'Mobile Engineer',
    company: 'PocketWave',
    description: 'Develop high-performance mobile apps for iOS and Android ecosystems.',
    responsibilities: [
      'Build and maintain cross-platform mobile features',
      'Optimize rendering performance and memory usage',
      'Integrate backend APIs and analytics',
    ],
    salary: '$115,000 - $150,000',
    required_skills: [
      'React Native',
      'TypeScript',
      'Mobile Architecture',
      'REST APIs',
      'Performance Optimization',
      'App Store Deployment',
    ],
  },
  {
    id: 12,
    role: 'QA',
    title: 'QA Automation Engineer',
    company: 'ShipRight',
    description: 'Build reliable test automation for fast and safe release pipelines.',
    responsibilities: [
      'Design end-to-end and API automation suites',
      'Integrate automated tests into CI/CD',
      'Track quality metrics and release risk',
    ],
    salary: '$105,000 - $140,000',
    required_skills: [
      'Playwright',
      'Cypress',
      'API Testing',
      'CI/CD',
      'JavaScript',
      'Test Strategy',
    ],
  },
  {
    id: 13,
    role: 'Design',
    title: 'UI/UX Designer',
    company: 'FlowCanvas',
    description: 'Craft user-centered product experiences from discovery through delivery.',
    responsibilities: [
      'Design interaction flows and visual systems',
      'Run usability research and synthesize findings',
      'Collaborate with engineering and product teams',
    ],
    salary: '$95,000 - $130,000',
    required_skills: [
      'Figma',
      'Design Systems',
      'User Research',
      'Prototyping',
      'Interaction Design',
      'Accessibility',
    ],
  },
  {
    id: 14,
    role: 'Cloud',
    title: 'Cloud Solutions Architect',
    company: 'SkyCompute',
    description: 'Design resilient cloud platforms and modernization roadmaps.',
    responsibilities: [
      'Architect multi-service cloud systems',
      'Optimize cost, reliability, and security tradeoffs',
      'Guide migrations and platform standards',
    ],
    salary: '$150,000 - $195,000',
    required_skills: [
      'AWS',
      'Cloud Architecture',
      'Kubernetes',
      'Infrastructure as Code',
      'Cost Optimization',
      'Security Best Practices',
    ],
  },
];

export const normalizeText = (value = '') =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const SKILL_ALIASES = {
  javascript: ['js', 'ecmascript'],
  typescript: ['ts'],
  'node js': ['nodejs', 'node', 'node.js'],
  'rest apis': ['rest api', 'api design', 'http apis'],
  'ci cd': ['cicd', 'continuous integration', 'continuous delivery'],
  kubernetes: ['k8s'],
  'identity and access management': ['iam'],
  'machine learning': ['ml'],
  llms: ['large language models', 'llm'],
  rag: ['retrieval augmented generation'],
  'vector databases': ['vector db', 'vector store'],
  tensorflow: ['tf'],
  pytorch: ['torch'],
  'react native': ['rn'],
  sql: ['postgresql', 'mysql'],
};

const normalizeSkillKey = (skill = '') => normalizeText(skill);

const phraseContains = (source, phrase) => {
  if (!source || !phrase) return false;
  if (phrase.length <= 2) {
    return ` ${source} `.includes(` ${phrase} `);
  }
  return source.includes(phrase);
};

const getSkillVariants = (skill = '') => {
  const normalized = normalizeSkillKey(skill);
  const aliases = SKILL_ALIASES[normalized] || [];
  return [normalized, ...aliases.map((alias) => normalizeText(alias))].filter(Boolean);
};

const skillMatches = (sourceSkill = '', targetSkill = '') => {
  const source = normalizeText(sourceSkill);
  const sourceVariants = getSkillVariants(sourceSkill);
  const targetVariants = getSkillVariants(targetSkill);

  return targetVariants.some((target) =>
    sourceVariants.some(
      (variant) =>
        phraseContains(source, target) ||
        phraseContains(target, source) ||
        phraseContains(variant, target) ||
        phraseContains(target, variant)
    )
  );
};

const splitCompositeSkill = (value = '') =>
  value
    .split(/[,&/|]+/)
    .map((part) => part.trim())
    .filter(Boolean);

const dedupeSkills = (skills = []) => {
  const deduped = [];
  const seen = new Set();

  for (const skill of skills) {
    const normalized = normalizeText(skill);
    if (!normalized || seen.has(normalized)) continue;
    seen.add(normalized);
    deduped.push(skill.trim());
  }

  return deduped;
};

export const inferSkillsFromResumeText = (rawText = '') => {
  const normalizedText = normalizeText(rawText);
  if (!normalizedText) return [];

  const uniqueRequiredSkills = dedupeSkills(
    JOBS_DATABASE.flatMap((job) => job.required_skills)
  );

  return uniqueRequiredSkills.filter((requiredSkill) => {
    const variants = getSkillVariants(requiredSkill);
    return variants.some((variant) => phraseContains(normalizedText, variant));
  });
};

export const extractSkillPool = (analysis = {}, rawText = '') => {
  const rawSkills = [
    ...(analysis.skills || []),
    ...(analysis.technical_skills || []),
    ...(analysis.soft_skills || []),
  ];

  const expanded = rawSkills.flatMap((skill) =>
    typeof skill === 'string' ? splitCompositeSkill(skill) : []
  );

  const inferred = inferSkillsFromResumeText(rawText);
  return dedupeSkills([...expanded, ...inferred]);
};

/**
 * Calculate job match percentage
 * @param {Array<string>} userSkills
 * @param {Array<string>} requiredSkills
 * @returns {Object} Match result with percentage and missing skills
 */
export const calculateJobMatch = (userSkills, requiredSkills) => {
  const matched = requiredSkills.filter((requiredSkill) =>
    userSkills.some((userSkill) => skillMatches(userSkill, requiredSkill))
  );

  const missing = requiredSkills.filter((requiredSkill) => !matched.includes(requiredSkill));

  const matchPercentage = Math.round(
    (matched.length / requiredSkills.length) * 100
  );

  return {
    matchPercentage,
    matched_skills: matched,
    missing_skills: missing,
  };
};

/**
 * Get top job matches
 * @param {Array<string>} userSkills
 * @param {number} limit - Number of top matches to return
 * @returns {Array<Object>} Top matching jobs
 */
export const getTopJobMatches = (userSkills, limit = 3) => {
  const matches = JOBS_DATABASE.map((job) => {
    const matchData = calculateJobMatch(userSkills, job.required_skills);
    return {
      job_id: job.id,
      job_title: job.title,
      role: job.role,
      company: job.company,
      description: job.description,
      match_percentage: matchData.matchPercentage,
      matched_skills: matchData.matched_skills,
      missing_skills: matchData.missing_skills,
      required_skills: job.required_skills,
    };
  });

  // Sort by match percentage descending
  return matches
    .sort((a, b) => b.match_percentage - a.match_percentage)
    .slice(0, limit);
};

export const findJobById = (id) => {
  const numericId = Number(id);
  return JOBS_DATABASE.find((job) => job.id === numericId);
};
