export const profile = {
  name: "Ameen Shaik",
  tagline: "Building pipelines that move millions.\nArchitecting data systems that last.",
  headline: "Senior Data Engineer",
  subheadline: "Cloud-native lakehouse architect · Azure · Databricks · PySpark",
  location: "Boston, MA",
  email: "shaik.amee@northeastern.edu",
  phone: "(857) 919-7308",
  linkedin: "https://www.linkedin.com/in/ameenshaik1998",
  github: "https://github.com/ameenshaik",
  availability: "Open to full-time roles · Summer 2027",
  about: [
    "I engineer the infrastructure that transforms raw, chaotic data into reliable, decision-ready assets at scale. With 4.5+ years building cloud-native platforms across automotive, supply chain, and higher education, I've shipped production systems that process millions of records daily and serve global finance and operations teams.",
    "My work spans the full data stack — from medallion lakehouse design and ETL orchestration to executive-facing BI dashboards. I'm particularly focused on the intersection of data reliability engineering and ML-ready pipeline architecture.",
    "Currently pursuing an MS in Computer Science at Northeastern, where I'm deepening expertise in AI systems and big data infrastructure.",
  ],
  stats: [
    { value: "4.5+", label: "Years Experience" },
    { value: "53", label: "Global Markets Served" },
    { value: "45%", label: "Infra Cost Reduction" },
    { value: "99%+", label: "System Reliability" },
  ],
};

export const projects = [
  {
    id: "supply-chain-pipeline",
    title: "Azure Supply Chain Lakehouse",
    subtitle: "End-to-end medallion architecture on Azure",
    description:
      "Engineered a production-grade ADF + PySpark + Delta Lake pipeline ingesting 180K supply chain records through bronze/silver/gold layers. Implemented a star-schema semantic model powering a Power BI dashboard that surfaced $36.78M in actionable supply chain insights — with 100% data quality SLA enforced at every layer.",
    tags: ["Azure Data Factory", "Databricks", "PySpark", "Delta Lake", "Power BI", "Star Schema"],
    metrics: [
      { value: "180K", label: "records processed" },
      { value: "$36.78M", label: "in surfaced insights" },
      { value: "100%", label: "data quality SLA" },
    ],
    link: "https://github.com/ameenshaik",
    accent: "#00e5cc",
    featured: true,
  },
  {
    id: "mercedes-kpi-migration",
    title: "Mercedes-Benz Global KPI Platform",
    subtitle: "Legacy MSBI → Cloud migration across 53 markets",
    description:
      "Led the full-stack migration of OpEx KPI reporting infrastructure from on-premises MSBI to Azure Data Factory + Databricks for 53 global markets. Resolved 50+ post-launch production issues while maintaining uninterrupted month-end financial reporting cycles. Delivered a 30% reduction in both latency and infrastructure spend.",
    tags: ["Azure Data Factory", "Databricks", "SSRS", "Power BI", "SQL Server", "CI/CD"],
    metrics: [
      { value: "53", label: "global markets" },
      { value: "30%", label: "latency & cost cut" },
      { value: "1M+", label: "xEV records migrated" },
    ],
    link: null,
    accent: "#3d7fff",
    featured: true,
  },
  {
    id: "cummins-data-warehouse",
    title: "Cummins Supply Chain Data Warehouse",
    subtitle: "Unified enterprise BI for global operations",
    description:
      "Designed a three-layer SQL Server data warehouse unifying Sales, Demand, and Parts data from Oracle EBS, WMS, and regional sources. Built SSAS Tabular models and 25+ Power BI dashboards serving global supply chain teams. Automated data validation cut incorrect reporting by 90% and SSIS pipelines accelerated report access by 70%.",
    tags: ["SQL Server", "SSIS", "SSAS Tabular", "Power BI", "Oracle EBS", "SSRS"],
    metrics: [
      { value: "10M+", label: "daily records" },
      { value: "90%", label: "reporting errors cut" },
      { value: "45%", label: "infra cost saved" },
    ],
    link: null,
    accent: "#0aff8f",
    featured: true,
  },
  {
    id: "nlp-sports-summarization",
    title: "Extractive NLP Summarization",
    subtitle: "Published research · IJRTE 2020",
    description:
      "Developed an extractive text summarization engine using TF-IDF, cosine similarity, and NLTK on an unstructured sports article corpus. Achieved 73% precision. Published in International Journal of Recent Technology and Engineering (2020).",
    tags: ["Python", "NLP", "TF-IDF", "NLTK", "Neural Networks"],
    metrics: [
      { value: "73%", label: "precision achieved" },
      { value: "2020", label: "IJRTE published" },
    ],
    link: null,
    accent: "#ff6b35",
    featured: false,
  },
];

export const experience = [
  {
    id: "northeastern",
    role: "Data Engineer — Automation & Analytics",
    company: "Northeastern University",
    type: "Part-time",
    period: "Jan 2026 – Present",
    location: "Boston, MA",
    bullets: [
      "Built Python automation pipelines integrating Workday, Smartsheet, and payroll systems — eliminated 5+ manual workflows processing 15K+ records per cycle with zero human intervention.",
      "Reduced manual processing time by 40%+ for Student Financial Services through API-driven dashboards and end-to-end data workflows.",
      "Deployed real-time data accuracy checks across student employment, timesheet, and grant tracking systems, improving cross-system integrity.",
    ],
    stack: ["Python", "Workday API", "Smartsheet", "REST APIs"],
    accent: "#00e5cc",
  },
  {
    id: "kyndryl",
    role: "Senior Associate · Data Engineering Technical Specialist",
    company: "Kyndryl Solutions",
    client: "Mercedes-Benz R&D India",
    type: "Full-time",
    period: "Aug 2023 – Jul 2025",
    location: "Bangalore, India",
    bullets: [
      "Architected the end-to-end migration of OpEx KPI dashboards (53 global markets) from legacy MSBI to Azure Data Factory + Databricks + Power BI, achieving 30% reduction in latency and infrastructure costs.",
      "Designed a unified data model from scratch for contract and application management systems, enabling reporting on 20+ KPIs across 9 AAP markets.",
      "Resolved 50+ post-launch production issues, sustaining 99%+ reliability for a mission-critical month-end global reporting platform.",
      "Delivered 30+ SSRS reports and owned full delivery lifecycle from requirements to production deployment.",
    ],
    stack: ["Azure Data Factory", "Databricks", "Power BI", "SQL Server", "SSRS", "CI/CD"],
    accent: "#3d7fff",
  },
  {
    id: "infosys-senior",
    role: "Senior Systems Engineer",
    company: "Infosys Technologies",
    client: "Cummins Inc.",
    type: "Full-time",
    period: "Jul 2022 – Aug 2023",
    location: "Hyderabad, India",
    bullets: [
      "Built a three-layer SQL Server data warehouse unifying Oracle EBS, WMS, and regional databases with SSAS Tabular model for self-service analytics.",
      "Reduced infrastructure costs by 45% via warehouse architecture optimization and row-level security implementation.",
      "Cut incorrect reporting by 90% through automated Power BI validation dashboards with cross-source reconciliation logic.",
    ],
    stack: ["SQL Server", "SSIS", "SSAS", "Power BI", "Oracle EBS"],
    accent: "#0aff8f",
  },
  {
    id: "infosys-junior",
    role: "Systems Engineer",
    company: "Infosys Technologies",
    client: "Cummins Inc.",
    type: "Full-time",
    period: "Oct 2020 – Jun 2022",
    location: "Hyderabad, India",
    bullets: [
      "Developed SSIS ETL pipelines processing 10M+ daily records from global order management systems.",
      "Delivered 25+ dashboards across Power BI and SSRS for Global Planning, Logistics, and NRP teams.",
      "Accelerated report access time by 70% by replacing manual file-based ingestion workflows with automated SSIS pipelines.",
    ],
    stack: ["SSIS", "SSRS", "Power BI", "SQL Server"],
    accent: "#0aff8f",
  },
];

export const education = [
  {
    degree: "Master of Science, Computer Science",
    school: "Northeastern University",
    period: "Sep 2025 – May 2027 (Expected)",
    location: "Boston, MA",
    focus: "AI Systems & Big Data Infrastructure",
  },
  {
    degree: "Bachelor of Technology, Computer Science & Engineering",
    school: "Anil Neerukonda Institute of Technology and Sciences",
    period: "Jun 2016 – Sep 2020",
    location: "Visakhapatnam, India",
    focus: null,
  },
];

export const skills = {
  cloud: {
    label: "Cloud & Infra",
    icon: "☁",
    items: ["Azure Data Factory", "Databricks", "Synapse Analytics", "Azure Data Lake", "Snowflake", "Kafka", "Airflow"],
  },
  languages: {
    label: "Languages",
    icon: "</>",
    items: ["Python", "PySpark", "SQL", "R", "Java", "C++"],
  },
  data: {
    label: "Data & BI",
    icon: "◈",
    items: ["Power BI", "SSRS", "SSIS", "SSAS Tabular", "dbt", "Delta Lake"],
  },
  databases: {
    label: "Databases",
    icon: "⬡",
    items: ["SQL Server", "PostgreSQL", "MySQL", "Oracle EBS", "Snowflake"],
  },
  architecture: {
    label: "Architecture",
    icon: "⬗",
    items: ["Medallion Architecture", "Star/Snowflake Schema", "Data Warehousing", "ETL/ELT Design", "Row-Level Security", "CI/CD"],
  },
  ml: {
    label: "ML & AI",
    icon: "⬡",
    items: ["LangChain", "PyTorch", "Scikit-learn", "TensorFlow", "Pandas", "NumPy"],
  },
};

export const certifications = [
  "dbt Fundamentals",
  "Foundations of Software Engineering & Data Management",
];
