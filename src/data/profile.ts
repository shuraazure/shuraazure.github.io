export interface ProjectItem {
  slug: string;
  title: string;
  channelCode: string;
  summary: string;
  metric: string;
  stack: string[];
  description: string;
  impact: string[];
  githubUrl?: string;
  accent: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: {
    label: string;
    detail: string;
    metric: string;
  }[];
}

export interface PublicationItem {
  title: string;
  venue: string;
  year: string;
  docId: string;
  url: string;
  summary: string;
  metric: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  code: string;
  year: string;
  url: string;
  detail: string;
}

export interface PosterSlide {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  metric: string;
  bg: string;
  accent: string;
  code: string;
}

export interface TerminalQA {
  prompt: string;
  reply: string[];
}

export const PROFILE = {
  name: 'Hardik Rawat',
  monogram: 'HR',
  title: 'AI, Data & Supply Chain Systems Engineer',
  location: 'Ghaziabad (Noida NCR), India',
  education: {
    school: 'Vellore Institute of Technology',
    degree: 'B.Tech — Computer Science and Engineering (Spec. in AI & ML)',
    period: '2022 – 2026',
    gpa: '8.41 / 10.0',
    location: 'Vellore, India',
  },
  contacts: {
    email: 'hardikunova19@gmail.com',
    phone: '+91-8851449841',
    linkedin: 'https://www.linkedin.com/in/hardik-rawat-0b82a73b4',
    github: 'https://github.com/shuraazure',
    githubHandle: 'shuraazure',
    publicRepoCount: 14,
  },
  languages: [
    { name: 'English', level: 'Fluent' },
    { name: 'Hindi', level: 'Native' },
    { name: 'German', level: 'Goethe A2' },
    { name: 'Japanese', level: 'JLPT N5' },
  ],
  bioManifesto:
    "I don't just analyze tables — I build systems that move real cargo, turn 3-day analytical bottlenecks into sub-15ms queries, and keep multi-step AI agents fast and deterministic under production loads.",
  tickerText:
    'THIS TICKER IS NOT AN LLM. IT IS AN ARRAY — 271K+ MT ANALYZED · 92.6% OTIF SLA COMPLIANCE · SUB-12MS DUCKDB PARQUET QUERIES · $1.2M+ REVENUE PROTECTED · 250+ TOK/S NEBIUS INFERENCE · 10M+ LAKEHOUSE ROWS · 91% IEEE SARC ACCURACY · 3.9X CONVERSION LIFT · ',
  heroTelemetry: [
    { label: 'BASE', value: 'VAIGHAI AGRO / NOIDA NCR' },
    { label: 'STATUS', value: 'COMPRESSING LATENCY' },
    { label: 'CERTIFIED', value: 'DP-700 · NEBIUS AGENTIC AI' },
    { label: 'UPLINK', value: 'GITHUB/SHURAAZURE · OK' },
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Vaighai Agro Products Ltd.',
    role: 'Supply Chain Data Science & Solutions Engineering Intern',
    period: 'July 2026 – Present',
    location: 'Coimbatore, India (Remote)',
    summary:
      'Owned end-to-end analytics, risk modeling, serverless Lakehouse automation, and GenAI/RAG tooling across a 200+ node multi-echelon supply chain.',
    highlights: [
      {
        label: 'Network & Warehouse Design',
        detail:
          'Analyzed 271,000+ MT of multi-echelon transaction records across 200+ vendor nodes to model factory-to-hub allocation, yard staging, and safety stock.',
        metric: '-14.2% freight · -22.5% stockouts',
      },
      {
        label: 'SupplyRadar Risk Engine',
        detail:
          'Architected an enterprise risk engine tracking 200+ decentralized supplier nodes; isolated 10,053 MT of volume deficits with automated reallocation plans.',
        metric: '$1.2M+ revenue safeguarded',
      },
      {
        label: 'OTIF SLA & Dispatch Telemetry',
        detail:
          'Engineered KPI pipelines across 155K+ shipments monitoring OTIF rates, dock-to-stock latencies, and dispatch SLAs.',
        metric: '78.4% → 92.6% OTIF · -31.8% TAT',
      },
      {
        label: 'Serverless Lakehouse & GenAI RAG',
        detail:
          'Built DuckDB + Azure Blob Parquet queries in sub-12ms, automated C-suite Power Automate briefings, and deployed internal RAG/GenAI workflows via Nebius Token Factory + AST SQL validation.',
        metric: '18+ hrs/wk saved · -88% compute',
      },
      {
        label: 'Predictive Churn & Demand Models',
        detail:
          'Trained a HistGradientBoostingClassifier with Platt calibration for 90-day supplier drop-offs plus a WAPE ensemble demand regressor.',
        metric: '34.2% → 18.7% error · -16.4% buffer',
      },
      {
        label: 'Climate-Risk Yard Logistics',
        detail:
          'Integrated Open-Meteo precipitation APIs with NOAA Oceanic Niño Index (ONI) lag models to forecast outdoor drying yard halts 16 days ahead.',
        metric: '$340K+ demurrage averted',
      },
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    slug: 'nebius-agentic-inference',
    title: 'Agentic Inference Optimization & Multi-Provider Benchmark',
    channelCode: 'CH 02 // INFERENCE',
    summary:
      'Low-latency ReAct agent optimization using Nebius Token Factory, prefix KV-cache reuse, and Tavily grounding.',
    metric: '250+ tok/s P50 · >80% cache hit · <1s TTFT',
    stack: ['Nebius Token Factory', 'Tavily', 'OpenRouter', 'Python', 'ZDR Security'],
    description:
      'Benchmarked open-weight reasoning models (DeepSeek, Qwen, Llama) across neocloud providers to eliminate the 30 tok/s human-chat bottleneck in multi-turn autonomous agent workflows.',
    impact: [
      'Sustained ~250 tok/s P50 throughput with sub-second TTFT across high-volume reasoning loops',
      'Exploited >80% prefix KV-cache hit rates on repeating agent system prompts and JSON tool schemas',
      'Evaluated tenant isolation, Zero Data Retention (ZDR), and Tavily search tool grounding',
    ],
    accent: '#f2b705',
  },
  {
    slug: 'fulfillment-kpi-agent-suite',
    title: 'Automated Fulfillment KPI & Agentic Intelligence Suite',
    channelCode: 'CH 03 // AGENTIC BI',
    summary:
      'Self-service operational cockpit pairing DuckDB with an Agentic LLM loop and deterministic AST SQL validation.',
    metric: '<15ms discovery · +12.2% on-time · 99.9% uptime',
    stack: ['Python', 'Streamlit', 'DuckDB', 'Parquet', 'Gemini/Grok APIs', 'AST SQL'],
    description:
      'Replaced fragmented spreadsheets across 4 teams with a natural-language-to-SQL decision product featuring multi-LLM fallback routing so primary endpoint outages never drop user workflows.',
    impact: [
      'Compressed bottleneck root-cause discovery from 3 days to sub-15ms real-time execution',
      'Saved 15+ hours/week across 4 operational teams while lifting on-time dispatches by 12.2%',
      'Guaranteed 99.9% availability via dynamic multi-provider failover and deterministic AST SQL checks',
    ],
    accent: '#4ade80',
  },
  {
    slug: 'cineanalytics-lakehouse',
    title: 'CineAnalytics: End-to-End Enterprise Data Lakehouse',
    channelCode: 'CH 03 // LAKEHOUSE',
    summary:
      'Event-driven Medallion Lakehouse (Bronze/Silver/Gold) on ADLS Gen2 with Databricks Auto Loader & Delta SCD Type 2.',
    metric: '10M+ rows · -62% query latency · 100% automated',
    stack: ['PySpark', 'Databricks', 'Delta Lake', 'Azure Logic Apps', 'Tableau'],
    description:
      'Architected incremental streaming ingestion via cloudFiles with schema evolution, Delta Lake MERGE INTO SCD Type 2 versioning, Z-Order clustering, and a Gold-layer Star Schema.',
    impact: [
      'Processed 10M+ transaction rows with 100% ACID consistency and zero manual engineering intervention',
      'Slashed analytical Tableau query latency by 62% via Z-Order clustering and Gold-layer modeling',
    ],
    githubUrl: 'https://github.com/shuraazure/Cineanalytics-azure',
    accent: '#38bdf8',
  },
  {
    slug: 'market-arbitrage-agent',
    title: 'Autonomous Procurement Pricing & Market Arbitrage Agent',
    channelCode: 'CH 03 // ARBITRAGE',
    summary:
      'Autonomous polling daemon and NLP entity parser calculating Discount to Market (DTM) alerts across secondary markets.',
    metric: '4h → <90s response · 28% below FMV · 97.4% precision',
    stack: ['Python', 'Session Pooling', 'NLP Entity Parser', 'Webhooks'],
    description:
      'Continuously monitors raw material price fluctuations using authenticated session pooling, extracts unformatted quote attributes via NLP, and fires automated high-margin replenishment triggers.',
    impact: [
      'Cut inquiry response latency from 4+ hours down to <90 seconds',
      'Secured inventory at 28% below fair market value with 97.4% extraction precision over 1,400+ quotes',
    ],
    accent: '#e06c50',
  },
  {
    slug: 'clickstream-intent-engine',
    title: 'Multi-Product Clickstream Analytics & Intent Dispatcher',
    channelCode: 'CH 02 // GROWTH UX',
    summary:
      'Edge behavioral telemetry (cursor velocity, scroll depth, click paths) + competitor ad scraping driving 3.9x conversion lift.',
    metric: '2.3% → 9.1% conv (3.9x) · 44.2% opens · <15m attribution',
    stack: ['Python', 'Edge Telemetry', 'Jev Scraper', 'Firmographics', 'Funnel Analytics'],
    description:
      'Enriched visitor sessions with reverse-IP B2B firmographics, scraped competitor pricing deltas, mapped behavioral signals to product affinity vectors, and dispatched personalized re-engagement triggers within 15 minutes.',
    impact: [
      'Boosted abandoned session conversion from 2.3% to 9.1% (3.9x multiplier)',
      'Lifted cold post-visit open rates from 16.8% to 44.2% and cut lead attribution latency from 24h to <15 min',
    ],
    accent: '#a78bfa',
  },
  {
    slug: 'milp-network-optimization',
    title: 'Supply Chain Network Optimization & Facility Allocation Engine',
    channelCode: 'CH 01 // OPTIMIZATION',
    summary:
      'Mixed-integer linear programming (MILP) network model optimizing regional hubs, storage tariffs, and freight routes.',
    metric: '-14.8% cost · -3.4 days (28%) lead time · 89% utilization',
    stack: ['Python', 'PuLP (MILP)', 'SciPy', 'Pandas', 'NetworkX'],
    description:
      'Simulated trade-offs across warehousing tariffs, transport freight rates, and fulfillment lead-time slabs across 150K+ multi-echelon shipment records.',
    impact: [
      'Reduced total landed logistics cost by 14.8% and cut order-to-delivery lead time by 3.4 days (28%)',
      'Increased warehouse storage space utilization from 68% to 89%',
    ],
    accent: '#fb923c',
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    title: 'SentimentR: Hybrid Framework Integrating Heuristics with LLMs',
    venue: 'IEEE Xplore',
    year: '2026',
    docId: '11502364',
    url: 'https://ieeexplore.ieee.org/document/11502364',
    summary:
      'Couples rule-based VADER heuristics with LLM contextual reasoning to classify sarcasm, irony, and cultural context, outperforming BERT baselines.',
    metric: '91% accuracy on SARC benchmark',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: 'Microsoft Certified: Fabric Data Engineer Associate',
    issuer: 'Microsoft',
    code: 'DP-700',
    year: '2026',
    url: 'https://learn.microsoft.com',
    detail:
      'Validated enterprise Lakehouse engineering, PySpark pipelines, Delta governance, and real-time analytics at scale.',
  },
  {
    name: 'Nebius Agentic AI Builder Certification',
    issuer: 'Nebius',
    code: 'CREDLY VERIFIED',
    year: '2026',
    url: 'https://www.credly.com/badges/0ca305e8-ac6f-4ae9-be3c-cf7e6bedc531/public_url',
    detail:
      'Hands-on builder credential covering Nebius Token Factory inference, multi-step RAG workflows, and Tavily agent search grounding.',
  },
];

export const REAL_GITHUB_REPOS = [
  {
    name: 'Cineanalytics-azure',
    language: 'Jupyter / PySpark',
    stars: 1,
    url: 'https://github.com/shuraazure/Cineanalytics-azure',
    note: 'End-to-end Azure Databricks & Delta Lake Medallion Lakehouse',
  },
  {
    name: 'Airbnb_Snowflake_DBT_Data_Engineer_Project',
    language: 'SQL / dbt',
    stars: 1,
    url: 'https://github.com/shuraazure/Airbnb_Snowflake_DBT_Data_Engineer_Project',
    note: 'Cloud warehouse modeling & dbt transformations on Snowflake',
  },
  {
    name: 'SQL-DATA-WAREHOUSE-PROJECT-',
    language: 'T-SQL',
    stars: 0,
    url: 'https://github.com/shuraazure/SQL-DATA-WAREHOUSE-PROJECT-',
    note: 'Medallion SQL data warehouse architecture & dimensional modeling',
  },
  {
    name: 'vahnix-tactical-intelligence',
    language: 'HTML / Analytics',
    stars: 0,
    url: 'https://github.com/shuraazure/vahnix-tactical-intelligence',
    note: 'Interactive tactical intelligence dashboard interface',
  },
  {
    name: 'kiddo-data-platform',
    language: 'Python',
    stars: 0,
    url: 'https://github.com/shuraazure/kiddo-data-platform',
    note: 'Python data platform & pipeline tooling',
  },
  {
    name: 'STOCK',
    language: 'Jupyter / Python',
    stars: 0,
    url: 'https://github.com/shuraazure/STOCK',
    note: 'Quantitative market & financial data analysis notebooks',
  },
];

export const POSTER_SLIDES: PosterSlide[] = [
  {
    id: 'sentimentr',
    tag: 'IEEE_2026 // PAPER_11502364',
    title: 'SENTIMENTR',
    subtitle: 'HEURISTICS + LLM REASONING FOR SARCASM & CULTURAL NUANCE',
    metric: '91% SARC BENCHMARK · BEATS BERT BASELINES',
    bg: '#161b2e',
    accent: '#f2b705',
    code: 'DOC // 11502364',
  },
  {
    id: 'nebius',
    tag: 'CREDLY // TOKEN_FACTORY',
    title: '250+ TOK/S',
    subtitle: 'PREFIX KV-CACHE REUSE & LOW-LATENCY AGENTIC INFERENCE',
    metric: '>80% CACHE HIT RATE · <1S TTFT · ZDR HARDENED',
    bg: '#14261c',
    accent: '#4ade80',
    code: 'NODE // AGENTIC_AI',
  },
  {
    id: 'supplyradar',
    tag: 'PROD_ENGINE // VAIGHAI_AGRO',
    title: 'SUPPLYRADAR',
    subtitle: '200+ VENDOR NODES · 10,053 MT DEFICITS ISOLATED IN REAL TIME',
    metric: '$1.2M+ PROTECTED · OTIF 78.4% → 92.6%',
    bg: '#2b1815',
    accent: '#e06c50',
    code: 'SYS // RISK_v2',
  },
  {
    id: 'cineanalytics',
    tag: 'LAKEHOUSE // DP-700',
    title: 'CINEANALYTICS',
    subtitle: 'ADLS GEN2 + AUTO LOADER + DELTA SCD TYPE 2 + Z-ORDER',
    metric: '10M+ ROWS · -62% QUERY LATENCY · 100% AUTO',
    bg: '#112633',
    accent: '#38bdf8',
    code: 'DELTA // GOLD_STAR',
  },
  {
    id: 'arbitrage',
    tag: 'AUTONOMOUS_AGENT // NLP',
    title: 'ARBITRAGE_<90S',
    subtitle: 'SESSION POOLING + NLP QUOTE EXTRACTION + DTM ALERTS',
    metric: '4H → <90S RESPONSE · 97.4% PRECISION · -28% COST',
    bg: '#261a38',
    accent: '#c084fc',
    code: 'AGT // DTM_PULSE',
  },
];

export const SKILLS_MATRIX = [
  {
    category: 'AI, Agents & ML',
    items: [
      'Nebius Token Factory',
      'RAG Pipelines',
      'Agentic LLM Loops',
      'Multi-LLM Fallback Routing',
      'Prefix KV-Caching',
      'AST SQL Validation',
      'HistGradientBoosting',
      'Platt Calibration',
      'WAPE Forecasting',
      'NLP / VADER + LLMs',
    ],
  },
  {
    category: 'Data Engineering & Cloud',
    items: [
      'Microsoft Fabric (DP-700)',
      'Azure Databricks',
      'Delta Lake (SCD Type 2)',
      'PySpark & Spark SQL',
      'DuckDB & Parquet',
      'Azure Data Lake Gen2',
      'Snowflake / dbt',
      'PostgreSQL / T-SQL',
      'Docker & GitHub Actions',
    ],
  },
  {
    category: 'Product & Supply Chain',
    items: [
      'Network Optimization (MILP)',
      'OTIF SLA & TAT Analytics',
      'Clickstream Telemetry',
      'Funnel & A/B Experimentation',
      'PRD & User Story Design',
      'Tableau & Power BI',
      'Streamlit & Power Automate',
      'REST APIs & Webhooks',
    ],
  },
];

export const TERMINAL_PRESETS: TerminalQA[] = [
  {
    prompt: 'What did Hardik ship at Vaighai Agro?',
    reply: [
      '> loading production_ledger: Vaighai Agro Products Ltd. (July 2026–Present)',
      '• Analyzed 271,000+ MT across 200+ vendor nodes → -14.2% freight, -22.5% stockouts.',
      '• Architected SupplyRadar Risk Engine → isolated 10,053 MT deficits ($1.2M+ revenue protected).',
      '• Raised OTIF SLA compliance from 78.4% → 92.6% across 155K+ shipments (-31.8% TAT).',
      '• Built Azure Blob + DuckDB sub-12ms Parquet analytics (-88% cloud cost, 18+ hrs/wk saved).',
      '• Deployed internal RAG & GenAI workflows powered by Nebius Token Factory + AST SQL.',
    ],
  },
  {
    prompt: 'Why does he obsess over inference speed?',
    reply: [
      '> benchmark_trace: Human Chat (30 tok/s) vs. Agentic Reasoning (250+ tok/s)',
      '• Chatbots were built for human reading (~25–30 tok/s). Agents do not read; they loop.',
      '• A multi-step ReAct agent burns 4,000+ reasoning & tool tokens per task.',
      '• At 30 tok/s, that stalls for >2 minutes. At 250+ tok/s with >80% prefix KV-cache reuse,',
      '  multi-step tool calling + verification runs in real time with sub-second TTFT.',
      '• Validated hands-on via Credly-verified Nebius Agentic AI Builder Certification.',
    ],
  },
  {
    prompt: 'Tell me about IEEE SentimentR & DP-700.',
    reply: [
      '> credentials_check: VERIFIED [2026]',
      '• IEEE Xplore (Doc ID: 11502364): "SentimentR: Hybrid Framework Integrating Heuristics with LLMs".',
      '  Coupled VADER heuristics with LLM reasoning to reach 91% accuracy on SARC (beating BERT).',
      '• Microsoft Certified: Fabric Data Engineer Associate (DP-700).',
      '• Education: B.Tech CSE (AI & ML), VIT (2022–2026) · 8.41 GPA.',
    ],
  },
  {
    prompt: 'How was this broadcast site built?',
    reply: [
      '> inspecting local bundle: HR BROADCAST DIVISION // v3.1',
      '• Dual-surface architecture: /creative (CRT broadcast) + /minimal (zero-ceremony brief).',
      '• Built in React 19 + TypeScript + Vite with zero external asset bloat.',
      '• Real-time Canvas 3D ASCII cube, Bayer 4x4 ordered-dithering footer sky, & CRT noise/scanlines.',
      '• Synthesized Web Audio API clicks/hum + playable CH 06 Token Router arcade mini-game.',
    ],
  },
];

export function matchTerminalReply(input: string): string[] {
  const q = input.toLowerCase().trim();
  if (!q) return ['> error: empty signal. type "help" or pick a prompt above.'];
  if (q === 'help' || q === '?') {
    return [
      'AVAILABLE COMMANDS:',
      '  vaighai    — Vaighai Agro production metrics & SupplyRadar',
      '  nebius     — Token Factory, RAG & 250+ tok/s inference thesis',
      '  projects   — CineAnalytics, Arbitrage Agent, Clickstream, MILP',
      '  ieee       — SentimentR IEEE Xplore publication & DP-700 cert',
      '  contact    — Email, phone, GitHub (shuraazure) & LinkedIn',
      '  minimal    — Hint to switch to /minimal brief view',
    ];
  }
  if (q.includes('vaighai') || q.includes('ship') || q.includes('intern') || q.includes('work')) {
    return TERMINAL_PRESETS[0].reply;
  }
  if (q.includes('nebius') || q.includes('infer') || q.includes('speed') || q.includes('agent') || q.includes('rag')) {
    return TERMINAL_PRESETS[1].reply;
  }
  if (q.includes('ieee') || q.includes('dp-700') || q.includes('dp700') || q.includes('cert') || q.includes('sentiment')) {
    return TERMINAL_PRESETS[2].reply;
  }
  if (q.includes('built') || q.includes('site') || q.includes('stack') || q.includes('website')) {
    return TERMINAL_PRESETS[3].reply;
  }
  if (q.includes('project') || q.includes('cine') || q.includes('milp') || q.includes('arbitrage')) {
    return [
      '> listing featured_projects [6]:',
      '1. Nebius Agentic Inference Harness — 250+ tok/s P50, >80% prefix cache hit',
      '2. Automated Fulfillment KPI Suite — DuckDB + Gemini/Grok AST SQL (<15ms, +12.2% dispatches)',
      '3. CineAnalytics Lakehouse — PySpark/Delta SCD Type 2 on 10M+ rows (-62% query latency)',
      '4. Autonomous Market Arbitrage Agent — NLP 97.4% precision, 4h → <90s alert latency',
      '5. Clickstream Intent Engine — 2.3% → 9.1% conversion (3.9x lift), <15m attribution',
      '6. MILP Network Optimization — 150K+ shipments, -14.8% landed cost, 89% utilization',
    ];
  }
  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire')) {
    return [
      '> uplink channels for Hardik Rawat:',
      '  EMAIL    : hardikunova19@gmail.com',
      '  PHONE    : +91-8851449841',
      '  GITHUB   : https://github.com/shuraazure (14 public repos)',
      '  LINKEDIN : https://www.linkedin.com/in/hardik-rawat-0b82a73b4',
      '  BASE     : Ghaziabad (Noida NCR) — open to Gurugram / Bengaluru / Remote',
    ];
  }
  return [
    `> query "${input}" routed via local deterministic engine (no network, no model):`,
    '  Hardik Rawat blends Supply Chain Engineering (271K+ MT, 92.6% OTIF) with Data Lakehouses',
    '  (DP-700, 10M+ rows) & Agentic AI (Nebius Token Factory, IEEE SentimentR 91% accuracy).',
    '  Type "help", "vaighai", "projects", "nebius", "ieee", or "contact" for full telemetry.',
  ];
}
