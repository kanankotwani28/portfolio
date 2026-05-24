import type { Project, TimelineItem, DSAProblem, BlogPost, Testimonial } from '../types';

export const projectsData: Project[] = [
  {
    id: 'sarvam-kame-engine',
    title: 'Sarvam-KAME: Real-time Audio Translation & Speech-to-Speech Engine',
    description: 'High-performance tandem conversational AI engine reducing perceived voice latency/TTFA by over 60%.',
    category: 'ai-ml',
    tags: ['Python', 'FastAPI', 'Websockets', 'TTS Streaming', 'LLM Filler Injection', 'Sarvam AI'],
    githubUrl: 'https://github.com/kanankotwani28/sarvam-kame',
    details: 'Sarvam-KAME was engineered to solve the perceived latency bottleneck in traditional conversational voice agents. Traditional "cascaded" systems execute Speech-to-Text (ASR), Text-to-Text (LLM), and Text-to-Speech (TTS) sequentially, accumulating latency before response starts. The KAME tandem engine introduces a dynamic bilingual filler phrase injection system (Hindi/English). When a user finishes speaking, a voice-activity classifier instantly triggers a context-aware natural verbal filler ("hmmm...", "suniye...", "let me see...") while the LLM generates the main response and streams the TTS chunks. This reduces Time-to-First-Audio (TTFA) to under 800ms, creating a highly natural, responsive conversation.',
    architectureDiagram: `
CASCADED BASELINE (Sequential Bottleneck):
[User Audio] -> [ASR (Speech-to-Text)] -> [LLM (Text Generation)] -> [TTS (Text-to-Speech)] -> [User hears Audio]
Latency: ─────────────────────────────────────────────────────────────────────────> ~2.4s (High Perceived Latency)

KAME TANDEM ENGINE (Optimized Async Pipeline):
[User Audio] ──> [Voice Activity Detection]
                     │
                     ├──> (Instant Trigger) ──> [Bilingual Fillers] ──> [Audio Playback (PCM)] (~0.6s)
                     │
                     └──> (Async Background) ─> [LLM Generation] ──> [Streamed TTS Chunks] ──> [Seamless Continuation]
`
  },
  {
    id: 'technika-fest-portal',
    title: 'Technika 2K26: Official Fest Web Portal',
    description: 'Scalable national-level technical festival registration and management portal serving 10,000+ users.',
    category: 'systems',
    tags: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'TailwindCSS'],
    githubUrl: 'https://github.com/kanankotwani28/technika-fest',
    details: 'Technika 2K26 was the central web portal for BIT Mesra\'s annual national-level technical festival. Built to handle massive concurrent traffic spikes during event launches and payment checks, it features an optimized Next.js frontend with SSR for fast page loads and SEO. The backend utilizes Node.js and Express with a cluster-based architecture, distributing requests via NGINX. Data storage consists of a highly indexed MongoDB cluster. A secure ticketing system with Razorpay payment gateway integration, automatic QR-code generator for student check-ins, and a real-time leaderboard for competitive programming events were engineered into the portal.',
    architectureDiagram: `
+------------------+     +--------------------+     +---------------------+
|  Client Requests | --> | NGINX Load Balancer| --> | Express Cluster     |
| (10k+ peak users)|     | (Reverse Proxy)    |     | (PM2 Process Mgr)   |
+------------------+     +--------------------+     +---------------------+
                                                               |
                                           +-------------------+-------------------+
                                           |                                       |
                                           v                                       v
                                +--------------------+                  +--------------------+
                                |  MongoDB Cluster   |                  | Integrations       |
                                | (Indexed Collections)                 | (Razorpay, QR Code)|
                                +--------------------+                  +--------------------+
`
  },
  {
    id: 'stream-flow-pipeline',
    title: 'StreamFlow: Real-time IoT Anomaly Detector',
    description: 'High-throughput real-time ingestion and anomaly detection engine processing 100,000 events/second.',
    category: 'data-engineering',
    tags: ['Kafka', 'Spark Streaming', 'Redis', 'dbt', 'Docker', 'Scala'],
    githubUrl: 'https://github.com/kanankotwani28/streamflow-anomaly-detector',
    details: 'StreamFlow was engineered to handle high-velocity IoT sensor data streams. It leverages Apache Kafka as a persistent distributed commit log, feeding micro-batches into Apache Spark Streaming. Spark performs windowed aggregations and compares metric states against sliding threshold limits stored in Redis. When an anomaly is detected, an alert event is published to a secondary Kafka topic for downstream microservices, while clean aggregated metrics are saved into Delta Lake for BI querying.',
    architectureDiagram: `
+------------------+     +------------------+     +--------------------+
|  IoT Sensors     | --> |   Apache Kafka   | --> |  Spark Streaming   |
| (100k events/s)  |     |  (Ingestion Log) |     | (Window Aggs)      |
+------------------+     +------------------+     +--------------------+
                                                            |
                                        +-------------------+-------------------+
                                        | (Query State)                         | (Write Clean Data)
                                        v                                       v
                             +--------------------+                  +---------------------+
                             |   Redis Cache      |                  |   Delta Lake Storage|
                             | (Threshold States) |                  | (Data Lakehouse)    |
                             +--------------------+                  +---------------------+
`
  },
  {
    id: 'rag-lakehouse-ai',
    title: 'LakehouseRAG: Multi-Agent Knowledge Engine',
    description: 'Enterprise RAG system integrated directly into a Delta Lake lakehouse to query structured data via LangGraph agents.',
    category: 'ai-ml',
    tags: ['PyTorch', 'LangChain', 'Databricks', 'Delta Lake', 'ChromaDB', 'Python'],
    githubUrl: 'https://github.com/kanankotwani28/lakehouse-rag-engine',
    details: 'LakehouseRAG bridges the gap between Big Data architecture and Generative AI. Traditional RAG systems pull from static document folders. LakehouseRAG instead indexes massive live tables directly out of Databricks Unity Catalog. A background metadata engine chunkifies and vectors delta tables using PyTorch, storing them in ChromaDB. When a user asks a technical database question, a LangGraph agent retrieves relevant metadata chunks, constructs an optimal SQL query, runs it, and feeds the resulting JSON dataset back to an LLM to generate a natural, context-aware answer.',
    architectureDiagram: `
+---------------------+     +--------------------+     +---------------------+
| Databricks Unity    | --> | Chunking Pipeline  | --> | Chroma Vector DB    |
| (Delta Tables Gold) |     |  (PyTorch Embed)   |     | (Metadata Embeds)   |
+---------------------+     +--------------------+     +---------------------+
                                                                  |
                                       +--------------------------+ (Semantic Retrieve)
                                       v
+---------------------+     +--------------------+     +---------------------+
| User Question       | --> | LangGraph Agent    | --> | Gemini / LLM        |
| (e.g. "Revenue Dev")|     | (SQL Generator)    |     | (Final Synthesis)   |
+---------------------+     +--------------------+     +---------------------+
`
  },
  {
    id: 'hyper-scheduler-orchestrator',
    title: 'HyperOrchestra: Distributed Task Scheduler',
    description: 'Lightweight distributed cron and DAG orchestrator with Raft consensus and gRPC heartbeats written in Go.',
    category: 'systems',
    tags: ['Go', 'gRPC', 'Protobuf', 'Raft Consensus', 'BoltDB', 'React'],
    githubUrl: 'https://github.com/kanankotwani28/hyperorchestra-scheduler',
    details: 'HyperOrchestra is a low-latency scheduler engineered to replace complex Airflow setups for high-frequency infrastructure tasks. Built entirely in Go, it features a master-worker topology where the masters run a HashiCorp Raft consensus cluster to guarantee high availability and prevent split-brain conditions. Workers communicate back to the active leader via low-overhead gRPC streams, pulling task payloads and executing them locally. The scheduler handles directed acyclic graphs (DAGs) of tasks with milli-second execution precision.',
    architectureDiagram: `
          +-----------------------------------------+
          |         Raft Master Cluster             |
          |  [Leader (Active)] <---> [Follower]     |
          +-----------------------------------------+
                    |                      |
                    | (gRPC Bidirectional) | (gRPC Bidirectional)
                    v                      v
          +------------------+   +------------------+
          |  Worker Node 01  |   |  Worker Node 02  |
          |  (Executes DAGs) |   |  (Executes DAGs) |
          +------------------+   +------------------+
`
  },
  {
    id: 'eco-trace-blockchain',
    title: 'EcoTrace: Supply Chain Transparency',
    description: 'Blockchain-based immutable tracking for sustainable material sourcing.',
    category: 'systems',
    tags: ['Solidity', 'Hardhat', 'React', 'TypeScript'],
    githubUrl: 'https://github.com/kanankotwani28/ecotrace-blockchain',
    details: 'A supply chain dApp that ensures verifiable provenance for ethical sourcing of raw materials.',
  },
  {
    id: 'med-insight-vision',
    title: 'MedInsight: Medical Imaging AI',
    description: 'Automated diagnostic tool for anomaly detection in X-ray images using CNNs.',
    category: 'ai-ml',
    tags: ['TensorFlow', 'Keras', 'OpenCV', 'React'],
    githubUrl: 'https://github.com/kanankotwani28/med-insight-vision',
    details: 'A diagnostic aid utilizing transfer learning to detect pneumonia and other abnormalities.',
  }
];

export const timelineData: TimelineItem[] = [
  {
    id: 'timeline-christkula',
    type: 'school',
    period: '2001 - 2021',
    title: 'Christkula Mission Higher Secondary School, Satna',
    subtitle: 'Secondary Education',
    details: 'Completed higher secondary schooling with focus on science and mathematics.',
    tags: ['Mathematics', 'Physics', 'Chemistry']
  },
  {
    id: 'timeline-lovedale',
    type: 'school',
    period: '2021 - 2023',
    title: 'The Lovedale Senior Secondary School, Satna',
    subtitle: 'Senior Secondary',
    details: 'Studied advanced topics and participated in coding clubs.',
    tags: ['Computer Science', 'Coding Club']
  },
  {
    id: 'timeline-bit-mesra',
    type: 'school',
    period: '2023 - 2028',
    title: 'Birla Institute of Technology, Mesra',
    subtitle: 'B.Tech in AI & ML',
    details: 'Specialized in AI, ML, Data Engineering, and Distributed Systems. GPA: 9.37.',
    tags: ['AI', 'Machine Learning', 'Data Engineering']
  },
  {
    id: 'timeline-research',
    type: 'work',
    period: 'Dec 2025 - Present',
    title: 'Research Assistant (Knowledge Graph & Data Pipeline Lead)',
    subtitle: 'Legal Lens Project',
    details: 'Built a high-precision hybrid retrieval engine by architecting a dual-sync pipeline between Qdrant (Vector) and Neo4j (Graph). Optimized cross-lingual embeddings and document chunking.',
    tags: ['Qdrant', 'Neo4j', 'Vector Search', 'Graph DB', 'AI']
  },
];

export const dsaProblemsData: DSAProblem[] = [
  {
    id: 'dsa-lru-cache',
    platform: 'LeetCode',
    title: '146. LRU Cache',
    difficulty: 'Medium',
    problemUrl: 'https://leetcode.com/problems/lru-cache/',
    timeComplexity: 'O(1) for both get and put',
    spaceComplexity: 'O(Capacity) auxiliary space',
    statement: 'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. Implement the LRUCache class with get(key) and put(key, value) operations in constant O(1) time complexity.',
    approach: [
      'To achieve constant O(1) time complexity for lookup, we must use a Hash Map.',
      'To achieve constant O(1) time complexity for eviction and insertion of items in LRU order, we must use a Doubly Linked List (DLL).',
      'The Hash Map will map a key to its corresponding node in the Doubly Linked List.',
      'When an item is accessed (get) or updated (put), we detach the node from its current position in the DLL and move it to the head (most recently used).',
      'If the cache size exceeds capacity during a put, we evict the node at the tail of the DLL (least recently used) and delete its entry from the Hash Map.'
    ],
    codeSolution: `<span class="code-keyword">class</span> <span class="code-type">Node</span> {
<span class="code-keyword">public</span>:
    <span class="code-type">int</span> key, val;
    <span class="code-type">Node</span>* prev;
    <span class="code-type">Node</span>* next;
    <span class="code-function">Node</span>(<span class="code-type">int</span> k, <span class="code-type">int</span> v) : key(k), val(v), prev(<span class="code-keyword">nullptr</span>), next(<span class="code-keyword">nullptr</span>) {}
};

<span class="code-keyword">class</span> <span class="code-type">LRUCache</span> {
<span class="code-keyword">private</span>:
    <span class="code-type">int</span> capacity;
    <span class="code-type">unordered_map</span>&lt;<span class="code-type">int</span>, <span class="code-type">Node</span>*&gt; cacheMap;
    <span class="code-type">Node</span>* head;
    <span class="code-type">Node</span>* tail;

    <span class="code-type">void</span> <span class="code-function">removeNode</span>(<span class="code-type">Node</span>* node) {
        node->prev->next = node->next;
        node->next->prev = node->prev;
    }

    <span class="code-type">void</span> <span class="code-function">addAtHead</span>(<span class="code-type">Node</span>* node) {
        node->next = head->next;
        node->next->prev = node;
        head->next = node;
        node->prev = head;
    }

<span class="code-keyword">public</span>:
    <span class="code-function">LRUCache</span>(<span class="code-type">int</span> cap) : capacity(cap) {
        head = <span class="code-keyword">new</span> <span class="code-function">Node</span>(-1, -1);
        tail = <span class="code-keyword">new</span> <span class="code-function">Node</span>(-1, -1);
        head->next = tail;
        tail->prev = head;
    }
    
    <span class="code-type">int</span> <span class="code-function">get</span>(<span class="code-type">int</span> key) {
        <span class="code-keyword">if</span> (cacheMap.find(key) == cacheMap.end()) <span class="code-keyword">return</span> -1;
        <span class="code-type">Node</span>* node = cacheMap[key];
        <span class="code-function">removeNode</span>(node);
        <span class="code-function">addAtHead</span>(node);
        <span class="code-keyword">return</span> node->val;
    }
    
    <span class="code-type">void</span> <span class="code-function">put</span>(<span class="code-type">int</span> key, <span class="code-type">int</span> value) {
        <span class="code-keyword">if</span> (cacheMap.find(key) != cacheMap.end()) {
            <span class="code-type">Node</span>* existing = cacheMap[key];
            existing->val = value;
            <span class="code-function">removeNode</span>(existing);
            <span class="code-function">addAtHead</span>(existing);
        } <span class="code-keyword">else</span> {
            <span class="code-keyword">if</span> (cacheMap.size() >= capacity) {
                <span class="code-type">Node</span>* lru = tail->prev;
                <span class="code-function">removeNode</span>(lru);
                cacheMap.erase(lru->key);
                <span class="code-keyword">delete</span> lru;
            }
            <span class="code-type">Node</span>* new_node = <span class="code-keyword">new</span> <span class="code-function">Node</span>(key, value);
            cacheMap[key] = new_node;
            <span class="code-function">addAtHead</span>(new_node);
        }
    }
};`,
    language: 'cpp'
  },
  {
    id: 'dsa-max-white-subtree',
    platform: 'Codeforces',
    title: '1324F. Maximum White Subtree',
    difficulty: 'Hard',
    problemUrl: 'https://codeforces.com/problemset/problem/1324/F',
    timeComplexity: 'O(N) - Two DFS passes',
    spaceComplexity: 'O(N) auxiliary recursion and arrays',
    statement: 'Given an undirected tree of N vertices where each vertex is colored either black (0) or white (1). For each vertex v, find the maximum possible difference between the number of white vertices and black vertices in a subtree containing v.',
    approach: [
      'This is a classic Tree Dynamic Programming problem solved using the Rerooting DP technique.',
      'In DFS 1: We root the tree arbitrarily (e.g., at vertex 1). We compute DP[u], representing the maximum difference we can get from the subtree of u (in the rooted tree) if we start at u. DP[u] = color[u] + sum(max(0, DP[child])).',
      'In DFS 2: We calculate the answer for all nodes by passing DP results down from parents. Let Ans[u] be the global optimal answer for node u.',
      'When traversing from u to its child v, the maximum weight of the component outside v is: out_v = max(0, Ans[u] - max(0, DP[v])).',
      'We update: Ans[v] = DP[v] + out_v, and recursively solve for all other nodes.'
    ],
    codeSolution: `<span class="code-keyword">import</span> sys
sys.setrecursionlimit(<span class="code-number">300000</span>)

<span class="code-type">int</span> <span class="code-function">solve_tree_dp</span>():
    n = <span class="code-type">int</span>(input())
    colors = [<span class="code-number">1</span> <span class="code-keyword">if</span> x == <span class="code-string">'1'</span> <span class="code-keyword">else</span> -<span class="code-number">1</span> <span class="code-keyword">for</span> x <span class="code-keyword">in</span> input().split()]
    adj = [[] <span class="code-keyword">for</span> _ <span class="code-keyword">in</span> range(n)]
    <span class="code-keyword">for</span> _ <span class="code-keyword">in</span> range(n - <span class="code-number">1</span>):
        u, v = <span class="code-type">map</span>(<span class="code-type">int</span>, input().split())
        adj[u - <span class="code-number">1</span>].append(v - <span class="code-number">1</span>)
        adj[v - 1].append(u - 1)

    dp = [<span class="code-number">0</span>] * n
    ans = [0] * n

    <span class="code-comment"># DFS 1: Bottom-up DP</span>
    <span class="code-keyword">def</span> <span class="code-function">dfs1</span>(u, parent):
        dp[u] = colors[u]
        <span class="code-keyword">for</span> child <span class="code-keyword">in</span> adj[u]:
            <span class="code-keyword">if</span> child != parent:
                dfs1(child, u)
                dp[u] += <span class="code-type">max</span>(<span class="code-number">0</span>, dp[child])

    <span class="code-comment"># DFS 2: Rerooting top-down pass</span>
    <span class="code-keyword">def</span> <span class="code-function">dfs2</span>(u, parent, parent_contrib):
        ans[u] = dp[u] + parent_contrib
        <span class="code-keyword">for</span> child <span class="code-keyword">in</span> adj[u]:
            <span class="code-keyword">if</span> child != parent:
                <span class="code-comment"># contribution of u to child is the full ans[u] excluding child's contribution itself</span>
                child_contrib = <span class="code-type">max</span>(<span class="code-number">0</span>, ans[u] - <span class="code-type">max</span>(<span class="code-number">0</span>, dp[child]))
                dfs2(child, u, child_contrib)

    dfs1(<span class="code-number">0</span>, -<span class="code-number">1</span>)
    dfs2(<span class="code-number">0</span>, -<span class="code-number">1</span>, <span class="code-number">0</span>)
    <span class="code-keyword">print</span>(<span class="code-string">" "</span>.join(<span class="code-type">map</span>(str, ans)))`,
    language: 'python'
  },
  {
    id: 'dsa-abc-cycle',
    platform: 'AtCoder',
    title: 'ABC 142F. Pure State Graph Cycle',
    difficulty: 'Hard',
    problemUrl: 'https://atcoder.jp/contests/abc142/tasks/abc142_f',
    timeComplexity: 'O(V * (V + E)) via BFS search',
    spaceComplexity: 'O(V + E) to store graphs',
    statement: 'Given a directed graph G. Find an induced subgraph G\' of G such that the in-degree and out-degree of every vertex in G\' is exactly 1 (which corresponds to finding a "pure" cycle with no internal shortcuts).',
    approach: [
      'An induced subgraph where every vertex has in-degree and out-degree 1 is exactly a simple directed cycle with no chords (shortcuts).',
      'Step 1: First find any simple cycle in the graph. We can do this using DFS/BFS. If no cycle is found, output -1.',
      'Step 2: If we have a cycle of vertices C = [v1, v2, ..., vk], we check if there are any shortcuts (i.e., directed edges between non-consecutive cycle nodes).',
      'Step 3: If there is a chord e.g., vi -> vj that is not the standard cycle edge, this edge splits our cycle into two smaller cycles: [vi, vj, ..., vi].',
      'Step 4: We iteratively select the smaller cycle and repeat until no chords remain. A fast way to do this is to run a BFS from each node to find the absolute shortest cycle in the graph, which guarantees no chords.'
    ],
    codeSolution: `<span class="code-comment"># BFS shortest-path based pure cycle locator</span>
<span class="code-keyword">from</span> collections <span class="code-keyword">import</span> deque

<span class="code-keyword">def</span> <span class="code-function">find_pure_cycle</span>(N, E, adj):
    shortest_cycle = <span class="code-keyword">None</span>
    min_len = float(<span class="code-string">'inf'</span>)

    <span class="code-keyword">for</span> start <span class="code-keyword">in</span> range(N):
        dist = [-<span class="code-number">1</span>] * N
        parent = [-<span class="code-number">1</span>] * N
        q = deque([start])
        dist[start] = <span class="code-number">0</span>
        
        cycle_found = <span class="code-keyword">False</span>
        <span class="code-keyword">while</span> q <span class="code-keyword">and</span> <span class="code-keyword">not</span> cycle_found:
            curr = q.popleft()
            <span class="code-keyword">for</span> nxt <span class="code-keyword">in</span> adj[curr]:
                <span class="code-keyword">if</span> nxt == start:
                    <span class="code-comment"># Found cycle back to start node!</span>
                    cycle_len = dist[curr] + <span class="code-number">1</span>
                    <span class="code-keyword">if</span> cycle_len &lt; min_len:
                        min_len = cycle_len
                        <span class="code-comment"># Reconstruct cycle path</span>
                        path = []
                        temp = curr
                        <span class="code-keyword">while</span> temp != -<span class="code-number">1</span>:
                            path.append(temp)
                            temp = parent[temp]
                        shortest_cycle = path[::-<span class="code-number">1</span>]
                    cycle_found = <span class="code-keyword">True</span>
                    <span class="code-keyword">break</span>
                <span class="code-keyword">if</span> dist[nxt] == -<span class="code-number">1</span>:
                    dist[nxt] = dist[curr] + <span class="code-number">1</span>
                    parent[nxt] = curr
                    q.append(nxt)
                    
    <span class="code-keyword">return</span> shortest_cycle`,
    language: 'python'
  }
];

export const blogPostsData: BlogPost[] = [
  {
    id: 'blog-kafka-throughput',
    title: 'Architecting Real-Time ETL: Spark Streaming & Kafka at 100k msg/sec',
    publishedDate: 'MAY 15, 2026',
    readTime: '6 min read',
    description: 'Deep dive into partitions, offset management, consumer groups, and optimizing JVM memory footprints for massive real-time streams.',
    tags: ['Kafka', 'Spark', 'Data Architecture', 'Big Data'],
    content: [
      'In high-throughput distributed data architectures, achieving low latency while keeping strict exactly-once ingestion semantics is the holy grail. Let\'s discuss how we optimized an Apache Kafka and Spark Streaming ingestion pipeline to process 100,000 IoT messages per second on a lean, budget-constrained cluster.',
      '**1. Designing Kafka Partitioning Alignment:** A common bottleneck is the partition mismatch. To maximize parallelization without thread thrashing, our Kafka topics are split into exactly N partitions, where N is a multiple of the active Spark executor cores. This guarantees that each Spark partition is mapped directly to a single Kafka topic partition, preventing costly shufflings.',
      '**2. Backpressure and Ingestion Limits:** In production, sudden traffic spikes can choke Spark JVM memory, resulting in Out Of Memory (OOM) fatal crashes. We activated Spark Backpressure (`spark.streaming.kafka.maxRatePerPartition` aligned dynamically). This tells the Spark driver to monitor receiver micro-batch scheduling times and restrict poll records if processing delays cross critical thresholds.',
      '**3. Managing Offsets with Zero Data Loss:** We bypass Spark\'s default checkpoint directories which are fragile during code upgrades. Instead, offsets are manually committed back to a relational metadata store or a low-latency Redis cluster only *after* downstream operations write to the Delta database succeeds. This prevents duplicate processing.'
    ]
  },
  {
    id: 'blog-parquet-to-delta',
    title: 'Deep Lakehouse: Migrating from Raw Parquet to Delta Lake for RAG Vector Search',
    publishedDate: 'APRIL 28, 2026',
    readTime: '8 min read',
    description: 'Why raw Parquet folder structures fall short when serving AI agents, and how transactional metadata changes vector ingestion pipelines.',
    tags: ['Delta Lake', 'Vector Search', 'AI Integration', 'Data Engineering'],
    content: [
      'When building Retrieval-Augmented Generation (RAG) systems on big enterprise databases, the first challenge is pipeline synchronization. For a long time, standard practice was storing parquet folders on AWS S3 and running daily PySpark vectorizing scripts. This blog details why we migrated to a Delta Lake Lakehouse architecture.',
      '**Why raw Parquet folder pipelines fail AI Agents:** Parquet files are excellent read-optimized columnar files, but they lack a Transaction Log. This leads to two critical flaws for live AI vector indices: (a) Readers (our LLM indexing script) see partial writes if PySpark is halfway through updating records. (b) Schema updates in data tables instantly break downstream embeddings.',
      '**Enter Delta Transaction Log:** Delta Lake overlays a JSON transaction log on S3 Parquet. This gives us ACID transactions. In our LakehouseRAG system, our vector embeddings pipeline reads the Delta table using a Streaming Read: `spark.readStream.format("delta").load("/data/gold")`.',
      'Because Delta maintains a historical commit history, the indexing agent *only* processes incremental additions/modifications using Delta Change Data Feed (CDF). This reduces Embeddings API costs by 90% since we no longer re-embed unchanged historic documents!'
    ]
  }
];

export const initialTestimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Sarah Chen',
    role: 'Developer',
    content: 'Wow! The portfolio aesthetics are incredible. The dynamic Kafka throughput simulation is highly original and extremely cool. Best neo-brutalist developer layout I have seen!',
    avatarColor: 'var(--accent-purple-light)',
    date: 'May 2026'
  },
  {
    id: 'test-2',
    name: 'Alexander Vogt',
    role: 'Recruiter',
    content: 'Kanan’s portfolio is a masterclass in clear technical communication. The DSA Hub and exact Big-O complexity badges proved his engineering capability in seconds. Direct bookmark!',
    avatarColor: 'var(--accent-orange-light)',
    date: 'May 2026'
  },
  {
    id: 'test-3',
    name: 'Auto-GPT V4.2',
    role: 'AI Agent',
    content: 'INSPECTING INGESTION PORTS: System structures optimally formatted. Monospace coding layouts comply with premium standards. Injection rating: 10/10.',
    avatarColor: 'var(--accent-green)',
    date: 'May 2026'
  }
];
