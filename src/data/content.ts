// Every number here comes from that repository's README or REPORT. Update both together.

export interface Figure {
  caption: string;
  max: number;
  rows: { label: string; value: number; shown: string }[];
}

export interface Featured {
  repo: string;
  title: string;
  problem: string;
  built: string;
  result: string;
  status: string;
  figure?: Figure;
}

export const featured: Featured[] = [
  {
    repo: 'constrained-llm-extraction',
    title: 'Schema-constrained attribute extraction',
    problem: 'A small language model often returns product attributes in a shape that code cannot read.',
    built: 'Grammar-constrained decoding for a 4-bit Qwen2.5-1.5B, plus a from-scratch decoder checked against Hugging Face.',
    result: 'Every output matched its schema. Field accuracy is still low at 26.6%, which fine-tuning is meant to address.',
    status: 'In progress: validation results, fine-tuning unfinished.',
    figure: {
      caption: 'Strict schema validity on 3,000 validation listings',
      max: 100,
      rows: [
        { label: 'Free-form output', value: 20.1, shown: '20.1%' },
        { label: 'Grammar-constrained', value: 100, shown: '100%' },
      ],
    },
  },
  {
    repo: 'llm-roofline-benchmark',
    title: 'Roofline model for LLM inference',
    problem: 'How fast a GPU can decode, and what a smaller KV cache costs in quality, are usually guessed.',
    built: 'An analytical throughput model, executable INT8 and INT4 KV caches, and a benchmarking harness.',
    result: 'INT8 saved 46.9% of KV memory for 1.98% higher perplexity. Plain INT4 failed (perplexity up 239%).',
    status: 'CPU results only. GPU throughput is not yet measured.',
    figure: {
      caption: 'KV memory saved on Qwen2.5-0.5B, long-context estimate',
      max: 100,
      rows: [
        { label: 'INT8 (perplexity +1.98%)', value: 46.9, shown: '46.9%' },
        { label: 'kc8v4 (perplexity +0.37%)', value: 59.4, shown: '59.4%' },
        { label: 'kc4v4 (perplexity +8.19%)', value: 71.9, shown: '71.9%' },
      ],
    },
  },
  {
    repo: 'eeg-detection',
    title: 'Private, federated EEG classification',
    problem: 'How much accuracy does an EEG depression classifier lose when patient data must stay private?',
    built: 'Federated training with participant-level differential privacy and a membership-inference audit. A research benchmark, not a diagnostic tool.',
    result: 'Federated training matched central training on AUC. Strong privacy (ε = 1) cost much of it.',
    status: 'Results reported on the TDBRAIN dataset.',
    figure: {
      caption: 'AUC, logistic regression (0.5 is chance)',
      max: 1,
      rows: [
        { label: 'Central', value: 0.768, shown: '0.77' },
        { label: 'Federated', value: 0.766, shown: '0.77' },
        { label: 'Federated, ε = 1', value: 0.641, shown: '0.64' },
      ],
    },
  },
  {
    repo: 'network-intrusion-detector',
    title: 'Robustness of a network intrusion detector',
    problem: 'An attacker might slow their traffic down to slip past a detector that relies on timing.',
    built: 'LightGBM detectors on NetFlow data, a traffic-pacing perturbation engine and a SHAP audit.',
    result: 'Hardening moved weight off fragile timing features. The 0% evasion rate is inconclusive, because flaws in the dataset limited the attack.',
    status: 'Five-seed evaluation complete. Minor project at BIT Mesra.',
    figure: {
      caption: 'Share of prediction weight on fragile timing features',
      max: 20,
      rows: [
        { label: 'Baseline', value: 16.8, shown: '16.8%' },
        { label: 'Adversarially hardened', value: 3.8, shown: '3.8%' },
      ],
    },
  },
  {
    repo: 'concord',
    title: 'Concord, payment state consistency',
    problem: 'Payment webhooks arrive twice, late, out of order or never.',
    built: 'An engine that turns them into one exactly-once stream of final payment state, with a resolver for stuck payments and a mismatch dashboard.',
    result: 'Ingestion, state machine, resolver, delivery and divergence detection are built, against simulated gateways.',
    status: 'Phases 0 to 4 done. The AI layer is next.',
  },
];

export const more = [
  { repo: 'sentinel-ai', title: 'Sentinel AI', about: 'Screens prompts for jailbreaks using an LLM classifier, patterns and embedding distance.' },
  { repo: 'llm-fundamentals', title: 'Transformer fundamentals', about: 'Tokenization and self-attention through multi-head attention, built step by step.' },
  { repo: 'mini-search-engine', title: 'Mini search engine', about: 'TF-IDF ranking over an inverted index, written from scratch.' },
  { repo: 'atomity-multicloud', title: 'Atomity multi-cloud view', about: 'Animated cloud-cost interface in React and TypeScript.', live: 'https://atomity-multicloud-9stv.vercel.app/' },
];

export const journey = [
  {
    period: 'Dec 2025 to present',
    title: 'Research Assistant, Legal Lens',
    detail: 'Leads the knowledge graph and data pipeline: hybrid retrieval that keeps Qdrant (vector) and Neo4j (graph) in step, with cross-lingual embeddings.',
  },
  { period: '2023 to 2028', title: 'Birla Institute of Technology, Mesra', detail: 'B.Tech in AI and ML. GPA 9.37.' },
  { period: '2021 to 2023', title: 'The Lovedale Senior Secondary School, Satna', detail: 'Senior secondary. Coding club.' },
  { period: '2001 to 2021', title: 'Christkula Mission Higher Secondary School, Satna', detail: 'Secondary education, science and mathematics.' },
];

export const links = [
  { label: 'Email', href: 'mailto:kanankotwani28@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/kanankotwani28' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kanankotwani' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/kanankotwani28/' },
];
