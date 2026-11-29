import Link from "next/link"; import { projects } from "@/data/site";
export const metadata = { title: "projects — anirudh arrepu" };
export default function P() { return (<main><h1>projects</h1><div className="row2">{projects.map(p=>(<div className="item" key={p.slug}><h3><Link href={"/projects/"+p.slug}>{p.title}</Link></h3><span className="meta">{p.category} · {p.kind} · {p.period}</span><p>{p.summary}</p></div>))}</div></main>); }
