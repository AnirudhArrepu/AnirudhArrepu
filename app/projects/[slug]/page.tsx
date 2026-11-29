import { notFound } from "next/navigation"; import Link from "next/link"; import { projects } from "@/data/site"; import Terminal from "@/components/terminal";
export const generateStaticParams = () => projects.map(p => ({ slug: p.slug }));
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = projects.find(x => x.slug === slug); if (!p) notFound();
  return (<main><p className="meta">{p.category} · {p.kind} · {p.status} · {p.period}</p><h1>{p.title}</h1><p style={{color:"var(--muted)",maxWidth:620}}>{p.summary}</p>
    {p.metrics && <div className="metrics">{p.metrics.map(m=><div key={m.label}><b>{m.value}</b><span className="meta">{m.label}</span></div>)}</div>}
    {p.flow && <><h2>flow</h2><div className="flow">{p.flow.map((n,i)=><span key={n}>{n}{i<p.flow!.length-1 && <i> →</i>}</span>)}</div></>}
    <h2>what i built</h2><ul>{p.points.map(x=><li key={x}>{x}</li>)}</ul>
    {p.limits && <><h2>limits and notes</h2><ul>{p.limits.map(x=><li key={x}>{x}</li>)}</ul></>}
    <p>{p.stack.map(t=><span className="tag" key={t}>{t}</span>)}</p>
    {p.repo && <p><a href={p.repo}>repository →</a></p>}{p.related?.map(r=><span key={r}><Link href={"/projects/"+r}>related: {r}</Link> </span>)}
    <h2>inspect in terminal</h2><p className="meta">try: overview · metrics · stack · related · back</p><Terminal /></main>); }
