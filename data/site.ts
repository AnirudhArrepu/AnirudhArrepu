// single source of truth. site and terminal both read this. all copy lowercase.
export const profile = {
  name: "anirudh arrepu", role: "software engineer · systems enthusiast",
  headline: "i build systems. i'm curious about everything beneath them.",
  blurb: "software engineer interested in backend systems, distributed computing, infrastructure, and the engineering behind reliable software.",
  line: "iit tirupati · class of 2027 · india",
  email: "anirudharrepu@gmail.com", github: "https://github.com/AnirudhArrepu",
  linkedin: "https://www.linkedin.com/in/AnirudhArrepu/", resume: "/resume.pdf",
};
export type Project = { slug:string; title:string; category:string; kind:string; status:string; summary:string;
  stack:string[]; period?:string; featured:boolean; flow?:string[]; points:string[]; metrics?:{label:string;value:string}[];
  limits?:string[]; repo?:string; related?:string[] };
export const projects: Project[] = [
 { slug:"pattern", title:"pattern", category:"data infrastructure", kind:"internship", status:"completed", period:"may 2026 – jul 2026",
  summary:"software engineering internship (pune) on real-time data infrastructure. my contributions, within a larger team and platform.",
  stack:["postgresql","debezium","kafka","airflow","fivetran","superset","python"], featured:true,
  flow:["postgresql","debezium cdc","kafka","orchestration","canonical models","consumers"],
  points:["replaced batch postgresql syncs with a streaming service using debezium cdc and kafka across 80+ tables; validated streamed data against existing pipelines",
   "built claude code validation skills that moved repetitive checks into python, cutting llm token usage by 60%",
   "built an airflow dag to detect unused fivetran tables, cutting sync costs by 35%",
   "designed a canonical schema unifying 4 marketplace data sources",
   "shipped an mcp server integrating apache superset with internal tooling; delivered 8 orchestration services powering dashboards that met client slas"],
  metrics:[{label:"tables in cdc scope",value:"80+"},{label:"marketplace sources unified",value:"4"},{label:"llm token usage",value:"-60%"},{label:"fivetran sync cost",value:"-35%"},{label:"orchestration services",value:"8"}],
  limits:["flow above is conceptual, not the full production architecture","internal details are intentionally omitted"], related:["aetherledger"] },
 { slug:"aetherledger", title:"aetherledger", category:"financial infrastructure", kind:"personal project", status:"completed", period:"jul 2026 – aug 2026",
  summary:"a high-throughput, multi-currency double-entry accounting engine: immutable ledger, idempotency, rate limiting, outbox webhooks, fx routing.",
  stack:["python","redis","postgresql","lua","docker"], featured:true,
  flow:["client","api","idempotency middleware","transaction processing","postgresql ledger","transactional outbox","hmac webhooks"],
  points:["immutable double-entry ledger; balances computed as time-based event-stream projections",
   "modified bellman-ford fx router over 10 liquidity pools that blocks arbitrage loops",
   "idempotency middleware, redis lua distributed rate limiter, transactional outbox with hmac signing and retries"],
  metrics:[{label:"load test throughput",value:"397 req/s"},{label:"errors over 23,000+ requests",value:"0%"},{label:"at 100 concurrent clients",value:"379 req/s"},{label:"p99 latency (100 clients)",value:"256ms"}],
  limits:["numbers are measured benchmarks from my own load tests, not production guarantees","no consensus, replication or failover claims"],
  repo:"https://github.com/AnirudhArrepu/aetherledger", related:["pattern","riscv-simulator"] },
 { slug:"riscv-simulator", title:"risc-v simulator", category:"computer architecture", kind:"personal project", status:"completed", period:"mar 2025 – apr 2025",
  summary:"cycle-accurate 5-stage risc-v simulator with shared fetch, l1/l2 caches and programmer-managed scratchpad memory.",
  stack:["python","cache modeling"], featured:true, flow:["fetch (shared)","decode","execute","memory (l1 → l2)","writeback"],
  points:["pipelined execute stages modeling stalls, hazards and synchronization","configurable l1/l2 cache hierarchy and scratchpad memory for comparing cache vs software-managed memory"],
  repo:"https://github.com/AnirudhArrepu/RISC-V-Simulator", related:["aetherledger"] },
 { slug:"liteforge", title:"liteforge", category:"ai infrastructure", kind:"inter iit tech meet 14.0", status:"completed", period:"nov 2025 – dec 2025",
  summary:"mobile-first ai image editing platform built for the adobe challenge at inter iit tech meet 14.0 (finished 10th). adobe was the problem-statement sponsor; this is not an adobe product.",
  stack:["pytorch","diffusion","docker","gcp","sam 2","yolo","lama"], featured:true,
  points:["font-aware scene text editing using sam 2, yolo and gamusa diffusion","object removal and relighting with lama inpainting, depth estimation and normal reconstruction","emotion-driven color grading via retrieval-augmented image search and neural 3d lut optimization","gpu-enabled, dockerized microservices with profiling"],
  repo:"https://github.com/AnirudhArrepu/Adobe-InterIIT-TechMeet-14.0", related:[] },
];
export const experience = [
 { org:"pattern", role:"software engineer intern", when:"may 2026 – jul 2026", where:"pune", slug:"pattern", summary:"real-time cdc pipelines, canonical schemas, cost reduction and internal tooling." },
 { org:"bamboobox ai", role:"gen ai intern", when:"may 2025 – jul 2025", where:"remote", summary:"built an llm persona engine for account-based marketing (+30% outreach relevance) and a node/express api automating llms.txt generation (-80% template time); worked on llm-powered monitoring and query generation for answer engine optimization." },
 { org:"iit tirupati", role:"teaching assistant, object-oriented programming", when:"jan 2025 – apr 2025", where:"tirupati", summary:"" },
 { org:"risha labs", role:"research assistant (advisor: dr. sridhar ch)", when:"nov 2024 – present", where:"iit tirupati", summary:"" },
];
export const leadership = [
 { title:"digital wizards coding club", role:"club head, jul 2025 – jul 2026", text:"led a college coding club; the organization is around 40 members in 9 teams and shipped five college-related websites and apps. a team effort, not individual work." },
 { title:"almanest", role:"co-founder", text:"started in second year with three co-founders, launched a first product and received ₹1 lakh from tih tirupati. the venture was later discontinued." },
 { title:"publication", role:"ieee/acm icpc, apr 2026", text:"published crosslink: a tool for cross-language code comprehension." },
];
export const skills: Record<string,string[]> = {
 languages:["c++","c","java","python","javascript","sql"], backend:["node.js","express.js","fastapi","kafka","redis","rest apis","microservices"],
 data:["spark","airflow","debezium","aws glue","etl","cdc","docker","linux"], databases:["postgresql","mysql","snowflake","aws","nginx"], ml:["pytorch","hugging face","langchain","rag"] };
export const now = ["distributed and scalable systems (from github profile)","mlops and continual learning (from github profile)","btp on continual learning for single-object tracking"];
export const nav = [["projects","/projects"],["experience","/experience"],["leadership","/leadership"],["about","/about"],["now","/now"],["contact","/contact"],["terminal","/terminal"]];
