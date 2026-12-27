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
    tagline:
      "Predict LLM decode throughput from a model's config and a GPU's ceilings, then check it.",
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
      "A GQA-aware roofline model of FLOPs and memory traffic per decode step, built to be calibrated against measured GPU ceilings.",
      "Compressed KV caches (INT8, INT4 and per-channel key schemes) plugged into Hugging Face attention, with perplexity measured through them.",
      "A controlled benchmarking protocol with NVML telemetry, throttling detection and seeded bootstrap confidence intervals.",
      "81 CPU tests pass. No GPU throughput, calibration or batch-size numbers exist yet, and the llama.cpp and vLLM adapters have not been run.",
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
      "Gateway-agnostic payment state consistency: every system agrees on what happened to the money.",
    status: "Phases 0–4 done on simulated gateways; AI layer next",
    stack: ["Java 21", "Spring Boot", "DynamoDB", "SQS FIFO", "PostgreSQL", "Docker", "JUnit 5"],
    repo: "https://github.com/kanankotwani28/concord",
    flow: ["Webhooks", "Verify and dedupe", "SQS FIFO", "State machine", "Outbox to merchant"],
    points: [
      "Turns duplicate, late, out-of-order and missing payment webhooks into one verified, exactly-once stream of final payment state. It never moves money.",
      "Verifies HMAC signatures, archives and deduplicates, orders by payment with SQS FIFO, and applies a canonical state machine with DynamoDB conditional writes.",
      "Resolves stuck payments through the gateway's status API, delivers through a transactional outbox, and flags orders that disagree with payment truth.",
      "Includes three fake gateways with seeded fault injection, a dashboard, end-to-end tests and Terraform for the AWS resources.",
    ],
  },
  {
    id: "booking",
    name: "Event booking backend",
    tagline: "An event and seat booking API with token-bucket rate limiting.",
    status: "Load tested locally",
    stack: ["FastAPI", "Python", "SQLAlchemy", "SQLite", "AWS EC2"],
    repo: "https://github.com/kanankotwani28/event-management",
    points: [
      "FastAPI endpoints to create events with a fixed number of seats, book them and list bookings, with validation against overbooking.",
      "Token-bucket middleware on the booking endpoint: a burst of 5, refilled at 1 request per second, answering HTTP 429 beyond that.",
      "Row locks and strict transaction isolation: zero oversells across five load-test scenarios, up to 1,000 requests from 100 concurrent workers.",
    ],
    flow: ["Client", "Rate limiter", "FastAPI routes", "SQLite"],
  },
  {
    id: "atomity",
    name: "Atomity multi-cloud view",
    tagline:
      "A scroll-triggered view of cloud costs across AWS, Azure, Google Cloud and on-premise.",
    status: "Frontend challenge with a live demo",
    stack: ["React", "TypeScript", "Vite", "Framer Motion", "TanStack Query"],
    repo: "https://github.com/kanankotwani28/atomity-multicloud",
    demo: "https://atomity-multicloud-9stv.vercel.app/",
    points: [
      "An interactive topology where selecting a provider changes the cost panel and reveals contextual cards.",
      "Framer Motion for scroll reveals and staggered entry, with reduced-motion support; TanStack Query for fetching and caching.",
      "Design tokens in CSS variables, light and dark themes, and layouts for desktop, tablet and mobile.",
    ],
  },
  {
    id: "search",
    name: "Mini search engine",
    tagline: "Text search from scratch: inverted index, TF-IDF and cosine similarity.",
    status: "Learning project",
    stack: ["Python"],
    repo: "https://github.com/kanankotwani28/mini-search-engine",
    points: [
      "Cleans and tokenizes documents and builds an inverted index from terms to documents.",
      "Weighs documents and queries with TF-IDF and ranks results by cosine similarity.",
      "Built to show the core ideas, not as a production search system.",
    ],
    flow: ["Documents", "Preprocessing", "Inverted index", "TF-IDF vectors", "Ranked results"],
  },
];

export const aiProjects: Project[] = [
  {
    id: "extraction",
    name: "Schema-constrained extraction",
    tagline: "A product listing and a JSON schema in, attributes that always match the schema out.",
    status: "In progress: QLoRA fine-tuning not finished",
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
      "XGrammar compiles each category's schema into a grammar, and tokens that would break it are masked at every decoding step.",
      "Wrote a Qwen2 decoder from scratch (grouped-query attention, RoPE, KV cache). Max logit difference against Hugging Face on real weights: 9.97e-5 (SDPA), 0.0 (eager).",
      "Data pipeline re-aligns MAVE labels to Amazon Reviews 2023 text: 126,550 products and 975 category schemas, with near-duplicates kept in one split.",
      "QLoRA training has started. The ablation, constrained beam search, error analysis and final test run are still to come.",
    ],
  },
  {
    id: "sentinel",
    name: "LLM Prompt Sentinel",
    tagline: "A multi-layer guardrail against jailbreaks and prompt injection.",
    status: "Small sample evaluation",
    stack: ["Python", "Groq (Llama 3.3-70B)", "sentence-transformers", "FAISS"],
    repo: "https://github.com/kanankotwani28/sentinel-ai",
    points: [
      "An LLM classifier (Llama 3.3-70B on Groq), regex heuristics and sentence-embedding search in FAISS feed one risk score from 0 to 1.",
      "The risk engine sorts each prompt into allowed, suspicious or blocked.",
      "In the committed test run, 12 of 22 sample prompts were blocked and all five plainly benign ones passed. LLM output parsing is a known failure mode.",
    ],
    flow: ["Prompt", "Classifier, patterns, similarity", "Risk engine", "Allow, flag or block"],
  },
  {
    id: "eeg",
    name: "Private EEG classification",
    tagline:
      "What federated learning and differential privacy cost an EEG classifier of depression.",
    status: "Research benchmark, not a diagnostic tool",
    stack: ["PyTorch", "Flower", "scikit-learn", "Streamlit"],
    repo: "https://github.com/kanankotwani28/eeg-detection",
    points: [
      "Log band power with logistic regression, and EEGNet, trained centrally, per client, federated (Flower) and federated with participant-level differential privacy.",
      "Participant-level cross-validation on TDBRAIN, bootstrap confidence intervals, a LiRA membership-inference audit and one external test on the Mumtaz dataset.",
      "Federated AUC matched central (0.77). Strong privacy lowered it to 0.64.",
      "Clients are simulated partitions of one archive, not hospitals. It is not a clinical test.",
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
      "A LightGBM detector on NF-CSE-CIC-IDS2018-v2 NetFlow data, and a perturbation engine that paces attack flows while keeping what the attack does unchanged.",
      "Compares deleting timing features, adding noise, adversarial hardening and a SHAP-guided two-layer defence.",
      "Hardening cut the model's weight on fragile timing features from 16.8% to 3.8%.",
      "B.Tech minor project at BIT Mesra, guided by Dr. Subhash Chandra Pandey.",
    ],
  },
  {
    id: "fundamentals",
    name: "Transformer fundamentals",
    tagline: "The core parts of transformers, built step by step in notebooks.",
    status: "Learning project",
    stack: ["Python"],
    repo: "https://github.com/kanankotwani28/llm-fundamentals",
    points: [
      "Tokenization and embeddings, self-attention, causal masking and multi-head attention, each in its own notebook.",
      "Written without high-level transformer libraries, to understand the mechanics.",
      "Based on Sebastian Raschka's LLMs from Scratch material.",
    ],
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
