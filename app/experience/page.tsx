import Link from "next/link"; import { experience } from "@/data/site";
export const metadata = { title: "experience — anirudh arrepu" };
export default function E() { return (<main><h1>experience</h1><div className="row2">{experience.map(e=>(<div className="item" key={e.org}><h3>{e.org} — {e.role}</h3><span className="meta">{e.when} · {e.where}</span>{e.summary&&<p>{e.summary}</p>}{e.slug&&<Link href={"/projects/"+e.slug}>details →</Link>}</div>))}</div></main>); }
