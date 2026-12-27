/**
 * Single source of truth for personal content.
 * Project numbers come from the public repositories and unfinished work is labelled.
 * Order: software first, then AI, with the two featured projects on top.
 */
export const profile = {
  name: "Kanan Kotwani",
  role: "Software developer · AI & ML undergraduate, BIT Mesra",
  location: "India",
  summary:
    "Software developer building backends and mobile apps, with a research side in AI. I build things from scratch, then measure whether they work.",
  now: "Mobile Developer Intern at PanScience AI, and research assistant on the Legal Lens project.",
  openTo: "Open to collaborating on backend, cloud and AI projects.",
};

export const contacts = [
  {
    label: "Email",
    value: "kanankotwani28@gmail.com",
    link: "mailto:kanankotwani28@gmail.com",
  },
  {
    label: "GitHub",
    value: "kanankotwani28",
    link: "https://github.com/kanankotwani28",
  },
  {
    label: "LinkedIn",
    value: "kanan-kotwani",
    link: "https://www.linkedin.com/in/kanan-kotwani",
  },
  {
    label: "LeetCode",
    value: "kanankotwani28",
    link: "https://leetcode.com/u/kanankotwani28/",
  },
];

export type Metric = { label: string; before: number; after: number; unit: string };

export type Project = {
  id: string;
  name: string;
  tagline: string;
  status: string;
  stack: string[];
  repo?: string;
  demo?: string;
  points: string[];
  flow?: string[];
  chart?: { title: string; beforeLabel: string; afterLabel: string; note: string; rows: Metric[] };
};

export const featuredProjects: Project[] = [
  {
    id: "roofline",
    name: "Roofline LLM inference harness",
    tagline: "Predict decode throughput analytically, then check it honestly.",
    status: "CPU results only: GPU throughput not yet measured",
    stack: ["PyTorch", "llama.cpp", "vLLM", "CUDA"],
    repo: "https://github.com/kanankotwani28/llm-roofline-benchmark",
    flow: ["Model config", "FLOPs and bytes", "Roofline model", "Benchmark + validate"],
    chart: {
      title: "KV-cache memory saved, Qwen2.5-0.5B on CPU",
      beforeLabel: "fp16",
      afterLabel: "Quantized",
      note: "Perplexity change: INT8 +1.98%, INT4 +239%, per-channel kc8v4 +0.37%. INT4 collapsed because a few outlier key channels flatten their neighbours.",
      rows: [
        { label: "INT8", before: 0, after: 46.9, unit: "%" },
        { label: "INT4", before: 0, after: 71.9, unit: "%" },
        { label: "kc8v4", before: 0, after: 40.3, unit: "%" },
      ],
    },
    points: [
      "Analytical throughput model that accounts for grouped-query attention, calibrated against measured GPU ceilings (calibration needs a GPU run).",
      "Compressed INT8 and INT4 KV caches plugged into Hugging Face attention, with perplexity measured through them.",
      "Controlled benchmarking protocol with throttling detection and bootstrapped confidence intervals.",
    ],
  },
  {
    id: "legal-lens",
    name: "The Legal Lens",
    tagline: "Hybrid retrieval over Indian law: vector search plus a knowledge graph.",
    status: "Ongoing research at BIT Mesra",
    stack: ["Qdrant", "Neo4j", "RAG"],
    flow: ["Legal query", "Vector search", "Graph traversal", "Verified answer"],
    points: [
      "Built a hybrid retrieval engine over 500+ Indian statutes by synchronizing Qdrant vector search with Neo4j graph traversal, enabling sub-second factual verification of legal queries.",
      "Designed and evaluated multiple document-chunking strategies, cutting context loss by 25% and improving the relevance of retrieved precedents.",
      "Research Assistant and Knowledge Graph & Data Pipeline Lead, with Dr. Gyanendra Tiwari and Dr. Rachit Garg.",
    ],
  },
];

export const softwareProjects: Project[] = [
  {
    id: "concord",
    name: "Concord",
    tagline:
      "Duplicate, late and out-of-order payment webhooks in; one exactly-once state stream out.",
    status: "Core engine built on simulated gateways; AI layer next",
    stack: ["Java 21", "Spring Boot", "DynamoDB", "SQS FIFO", "PostgreSQL", "Docker", "JUnit 5"],
    repo: "https://github.com/kanankotwani28/concord",
    flow: ["Webhooks", "Idempotent ingest", "State machine", "Outbox delivery"],
    points: [
      "Idempotent ingestion with DynamoDB conditional writes, per-payment ordering with SQS FIFO message groups, and a transactional outbox against duplicate merchant effects.",
      "Three gateway simulators with distinct state machines and HMAC signing, plus a seeded fault-injection engine covering six failure types.",
      "Exactly-once behaviour checked with JUnit 5 tests that replay seeded fault scenarios deterministically.",
    ],
  },
  {
    id: "booking",
    name: "Event booking backend",
    tagline: "Seat booking that does not oversell, with API rate limiting.",
    status: "Load tested locally",
    stack: ["FastAPI", "Python", "SQLAlchemy", "SQLite", "AWS EC2"],
    repo: "https://github.com/kanankotwani28/event-management",
    points: [
      "Transactional locking and strict isolation levels: zero oversells across five load-test scenarios, up to 1,000 requests from 100 concurrent workers.",
      "Token-bucket rate-limiting middleware: a burst of 5, refilled at 1 request per second.",
    ],
  },
  {
    id: "atomity",
    name: "Atomity multi-cloud view",
    tagline: "Animated cloud-cost interface.",
    status: "Live demo",
    stack: ["TypeScript"],
    repo: "https://github.com/kanankotwani28/atomity-multicloud",
    demo: "https://atomity-multicloud-9stv.vercel.app/",
    points: [],
  },
  {
    id: "search",
    name: "Mini search engine",
    tagline: "TF-IDF ranking written from scratch.",
    status: "Learning project",
    stack: ["Python"],
    repo: "https://github.com/kanankotwani28/mini-search-engine",
    points: [],
  },
];

export const aiProjects: Project[] = [
  {
    id: "extraction",
    name: "Schema-constrained extraction",
    tagline: "Product text in, JSON that always matches the schema out.",
    status: "In progress: fine-tuning not finished",
    stack: ["PyTorch", "PEFT", "XGrammar", "Qwen2.5-1.5B (4-bit)"],
    repo: "https://github.com/kanankotwani28/constrained-llm-extraction",
    flow: ["Listing + schema", "Compile grammar", "Mask illegal tokens", "Valid JSON"],
    chart: {
      title: "Base model on 3,000 validation listings",
      beforeLabel: "Free-form",
      afterLabel: "Grammar-constrained",
      note: "Constraining guarantees structure, not correctness. The strict free-form score is low mostly because of Markdown code fences. The 5,000-listing test set has not been run.",
      rows: [
        { label: "Schema validity (strict)", before: 20.1, after: 100, unit: "%" },
        { label: "Field accuracy", before: 7.3, after: 26.6, unit: "%" },
      ],
    },
    points: [
      "Wrote a Qwen2 decoder from scratch (grouped-query attention, RoPE, KV cache). Max logit difference against Hugging Face on real weights: 9.97e-5 (SDPA), 0.0 (eager).",
      "Built the data pipeline by re-aligning MAVE labels to Amazon Reviews 2023 text, with near-duplicate products kept in one split.",
      "QLoRA training has started. The ablation, constrained beam search and error analysis are written but not yet run on the real model.",
    ],
  },
  {
    id: "sentinel",
    name: "LLM Prompt Sentinel",
    tagline: "A layered guardrail that screens prompts for jailbreaks.",
    status: "Small sample evaluation",
    stack: ["Python", "Groq (Llama 3.3-70B)", "sentence-transformers", "FAISS"],
    repo: "https://github.com/kanankotwani28/sentinel-ai",
    points: [
      "Combines an LLM classifier, regex heuristics and semantic search into a weighted risk score with override rules.",
      "In the committed test run, 12 of 22 sample prompts were blocked and all five plainly benign ones passed. LLM output parsing is a known failure mode.",
    ],
  },
  {
    id: "eeg",
    name: "Private EEG classification",
    tagline: "What federated learning and differential privacy cost in accuracy.",
    status: "Research benchmark, not a diagnostic tool",
    stack: ["PyTorch", "Flower", "scikit-learn", "Streamlit"],
    repo: "https://github.com/kanankotwani28/eeg-detection",
    points: [
      "Participant-level evaluation and differential privacy on the TDBRAIN dataset, with a membership-inference audit.",
      "Federated AUC matched central (0.77). Strong privacy lowered it to 0.64.",
    ],
  },
  {
    id: "nids",
    name: "Intrusion detector robustness",
    tagline: "Can pacing attack traffic slip past a flow-based detector?",
    status: "Evasion result inconclusive because of dataset flaws",
    stack: ["LightGBM", "SHAP", "NetFlow"],
    repo: "https://github.com/kanankotwani28/network-intrusion-detector",
    points: [
      "Hardening cut the model's weight on fragile timing features from 16.8% to 3.8%.",
      "B.Tech minor project at BIT Mesra, guided by Dr. Subhash Chandra Pandey.",
    ],
  },
  {
    id: "fundamentals",
    name: "Transformer fundamentals",
    tagline: "Tokenization through multi-head attention, step by step.",
    status: "Learning project",
    stack: ["Python"],
    repo: "https://github.com/kanankotwani28/llm-fundamentals",
    points: [],
  },
];

export const allProjects = [...featuredProjects, ...softwareProjects, ...aiProjects];

export type Role = {
  period: string;
  title: string;
  org: string;
  place?: string;
  points: string[];
};

export const experience: Role[] = [
  {
    period: "Summer 2027 (incoming)",
    title: "Application Engineer Intern",
    org: "Google",
    place: "Bengaluru, India",
    points: [],
  },
  {
    period: "Aug 2026 – Present",
    title: "Mobile Developer Intern",
    org: "PanScience AI",
    place: "Remote · React Native, JavaScript, AWS S3",
    points: [
      "Designed and implemented gameplay logic for 2D and 3D titles at Adverb Games, from design requirements to Google Play releases through code review.",
      "Co-built an in-game asset engine that fetches advertiser creatives from AWS S3 and swaps them into in-game assets at runtime, so brand advertising needs no new app release.",
      "Extended state handling across gameplay flows and resolved defects surfaced in QA and peer review.",
    ],
  },
];

export const research: Role[] = [
  {
    period: "Dec 2025 – Present",
    title: "Research Assistant, Knowledge Graph & Data Pipeline Lead",
    org: "The Legal Lens Project",
    place: "With Dr. Gyanendra Tiwari and Dr. Rachit Garg, BIT Mesra",
    points: [
      "Built a hybrid retrieval engine over 500+ Indian statutes with Qdrant vector search and Neo4j graph traversal, enabling sub-second factual verification of legal queries.",
      "Designed and evaluated document-chunking strategies, cutting context loss by 25%.",
    ],
  },
];

export const education = {
  school: "Birla Institute of Technology, Mesra (Patna campus)",
  degree: "B.Tech in AI & ML, 2024 – 2028",
  result: "GPA 9.37/10 · Ranked 1st in batch",
};

export const skills: Record<string, string[]> = {
  Languages: ["Java", "Python", "C", "JavaScript", "SQL"],
  "Backend & systems": [
    "Spring Boot",
    "FastAPI",
    "REST APIs",
    "Event-driven design",
    "Concurrency control",
    "System design",
    "DSA",
    "OOD",
    "JUnit 5",
    "PyTest",
  ],
  "Cloud & DevOps": [
    "AWS (S3, DynamoDB, SQS, Lambda, EC2, Elastic Beanstalk)",
    "Docker",
    "Terraform",
    "Git",
    "Linux",
  ],
  Databases: ["PostgreSQL", "DynamoDB", "SQLite", "Neo4j", "Qdrant", "FAISS"],
  "Mobile & web": ["React Native", "React"],
  "AI / ML": [
    "PyTorch",
    "NumPy",
    "pandas",
    "scikit-learn",
    "Transformers",
    "RAG",
    "Knowledge graphs",
    "Information retrieval",
  ],
};

export const achievements = [
  { label: "Programs", text: "Amazon ML School 2026." },
  {
    label: "Semi-finalist",
    text: "Flipkart GRiD 8.0, Flipkart Gridlock and Salesforce FutureForce AI Challenge.",
  },
  {
    label: "Hackathons",
    text: "Finalist at XORDIUM, Smart India Hackathon 2025 and CyberPeace Cybersecurity Hackathon.",
  },
  {
    label: "Competitive programming",
    text: "Top 1,500 in Google Big Code. Rank 581 in a LeetCode Biweekly Contest.",
  },
];
