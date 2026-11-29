// Single source of truth: used by pages AND terminal. Facts follow resume; conflicts flagged in README.
export const profile = {
  name: "Anirudh Arrepu", title: "Software Engineer",
  blurb: "Software engineer interested in backend systems, distributed computing, infrastructure, and the engineering behind reliable software.",
  line: "IIT Tirupati · Class of 2027 · India",
  email: "anirudharrepu@gmail.com",
  github: "https://github.com/AnirudhArrepu",
  linkedin: "", // TODO: VERIFY — add LinkedIn URL
  resume: "/resume.pdf",
};
export type Project = { slug: string; title: string; category: string; type: string; summary: string; status: "completed"|"discontinued"; period?: string; tech: string[]; points: string[]; metrics?: {label:string;value:string;context?:string}[]; limits?: string[]; repo?: string; featured: boolean };
export const projects: Project[] = [
 { slug:"pattern", title:"Pattern", category:"Data infrastructure", type:"Internship (Pune)", period:"May–Jul 2026", status:"completed", featured:true,
   summary:"Real-time PostgreSQL change data capture and data tooling, built during a software engineering internship.",
   tech:["PostgreSQL","Debezium","Kafka","Airflow","Fivetran","Python","MCP","Superset"],
   points:["Replaced batch PostgreSQL syncs with a streaming service using Debezium CDC and Kafka across 80+ tables; validated streamed data against existing pipelines.","Built Claude Code validation skills that moved repetitive checks into Python.","Wrote an Airflow DAG detecting unused Fivetran tables.","Designed a canonical schema unifying 4 marketplace data sources.","Shipped an MCP server integrating Apache Superset with internal tooling; delivered 8 orchestration services powering client dashboards."],
   metrics:[{label:"Tables on CDC",value:"80+"},{label:"Marketplace sources unified",value:"4"},{label:"LLM token usage",value:"−60%",context:"per resume"},{label:"Sync cost",value:"−35%"},{label:"Orchestration services",value:"8"}],
   limits:["Internship contribution to a larger platform; not the whole system.","Architecture shown at concept level only; internal details omitted."] },
 { slug:"aetherledger", title:"AetherLedger", category:"Backend / financial infrastructure", type:"Personal project", period:"Jul–Aug 2026", status:"completed", featured:true,
   summary:"Core financial backend built around an immutable double-entry ledger, idempotency and reliable event delivery.",
   tech:["Python","Redis","PostgreSQL","Lua","Docker"],
   points:["Immutable double-entry ledger; balances computed as time-based event-stream projections.","Multi-currency FX router using a modified Bellman-Ford over 10 liquidity pools, blocking arbitrage loops.","Idempotency middleware and a Redis Lua distributed rate limiter.","Transactional outbox webhooks with HMAC signing and retries."],
   metrics:[{label:"Throughput",value:"397 req/s",context:"0% errors over 23,000+ requests (load test)"},{label:"At 100 clients",value:"379 req/s",context:"p99 256 ms"}],
   limits:["Benchmarks are load-test results, not production throughput.","No replication, consensus or failover claimed."] },
 { slug:"liteforge", title:"LiteForge", category:"AI infrastructure", type:"Inter IIT Tech Meet 14.0 (Adobe Challenge)", period:"Nov–Dec 2025", status:"completed", featured:true,
   summary:"Mobile-first AI image editing platform; 10th position in the Adobe Challenge.",
   tech:["PyTorch","Diffusion","SAM 2","YOLO","LaMa","Docker","GCP"],
   points:["Font-aware scene text editing with SAM 2, YOLO and GaMuSa diffusion.","Object removal and relighting via LaMa inpainting, depth estimation and normal reconstruction.","Emotion-driven color grading with retrieval-augmented search and neural 3D LUT optimization.","GPU-enabled, Dockerized microservices."],
   limits:["Competition project; no user or latency figures claimed.","Judged by Adobe executives; no Adobe endorsement implied."], repo:"https://github.com/AnirudhArrepu/Adobe-InterIIT-TechMeet-14.0" },
 { slug:"riscv-simulator", title:"RISC-V Simulator", category:"Computer architecture", type:"Personal project", period:"Mar–Apr 2025", status:"completed", featured:true,
   summary:"Cycle-accurate 5-stage RISC-V simulator with L1/L2 caches and scratchpad memory.",
   tech:["Python"], points:["Shared fetch and pipelined execute stages modelling stalls, hazards and synchronization.","Configurable L1/L2 cache hierarchy plus programmer-managed scratchpad, enabling cache vs software-managed comparison."] },
 { slug:"nachos", title:"NachOS", category:"Operating systems", type:"Coursework", status:"completed", featured:true,
   summary:"C++ OS kernel work: priority scheduling, timer sleep/wakeup, demand paging and IPC pipes.", tech:["C++"],
   points:["Priority-queue-based scheduling.","Timer sleep/wakeup.","Demand paging with page-fault handling.","IPC pipes."] },
 { slug:"almanest", title:"Almanest", category:"Entrepreneurship", type:"Co-founded venture", status:"discontinued", featured:false,
   summary:"Started in second year with three co-founders; launched a first product and received ₹1 lakh from TiH Tirupati. The venture was later discontinued.", tech:[], points:["Co-founded with three others and launched the first product.","Received ₹1 lakh investment from TiH Tirupati.","Discontinued."] },
 { slug:"truth-ahoy", title:"Truth-Ahoy", category:"AI agents", type:"Gen AI Exchange Hackathon", period:"Oct 2025", status:"completed", featured:false,
   summary:"Multimodal agent-based misinformation verification with manipulated-media detection and a browser extension.", tech:["FastAPI","Google ADK","GCP","ViT","Grad-CAM"],
   points:["Cross-references trusted sources and emits structured verification reports.","ViT-based manipulation detection with Grad-CAM explanations.","Browser extension with bounding-box analysis."], limits:["No accuracy or deployment claims."] },
];
export const experience = [
 { org:"Pattern", role:"Software Engineer Intern", dates:"May 2026 – Jul 2026", where:"Pune", points:projects[0].points },
 { org:"BambooBox AI", role:"Gen AI Intern", dates:"May 2025 – Jul 2025", where:"Remote", points:["Built an LLM persona engine for account-based marketing; outreach relevance +30%.","Built a Node.js/Express API automating llms.txt generation; template creation time −80%.","LLM-powered monitoring and query generation for Answer Engine Optimization."] },
 { org:"IIT Tirupati", role:"Teaching Assistant, Object-Oriented Programming", dates:"Jan 2025 – Apr 2025", where:"Tirupati", points:[] as string[] },
 { org:"RISHA Labs", role:"Research Assistant (Advisor: Dr. Sridhar Ch)", dates:"Nov 2024 – Present", where:"IIT Tirupati", points:[] as string[] },
];
export const leadership = [
 { title:"Digital Wizards Coding Club — Club Head", dates:"Jul 2025 – Jul 2026", text:"Led a student product-building club that shipped websites and apps for college use (team effort; member and product counts to be verified)." },
 { title:"Almanest — Co-founder", dates:"", text:"Co-founded with three others, launched a product, received ₹1 lakh from TiH Tirupati. Discontinued." },
 { title:"LiteForge — Inter IIT Tech Meet 14.0", dates:"Dec 2025", text:"10th position in the Adobe Challenge; presented to a judging panel." },
];
export const skills = { Languages:["C++","C","Java","Python","JavaScript","SQL"], Backend:["Node.js","Express","FastAPI","Kafka","Redis","REST","Microservices"], "Data & Infra":["Spark","Airflow","Debezium","AWS Glue","ETL","CDC","Docker","Linux"], "Databases & Cloud":["PostgreSQL","MySQL","Snowflake","AWS","Nginx"], ML:["PyTorch","Hugging Face","LangChain","RAG"] };
