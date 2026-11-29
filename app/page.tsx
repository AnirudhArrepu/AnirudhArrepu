import Link from "next/link"; import { profile, projects, experience } from "@/data/site"; import Terminal from "@/components/terminal";
export default function Home() { return (<main>
  <p className="meta">{profile.role}</p><h1>{profile.headline}</h1><p style={{maxWidth:560,color:"var(--muted)"}}>{profile.blurb}</p><p className="meta">{profile.line}</p>
  <p className="mono"><Link href="/projects">view projects</Link> · <a href={profile.resume}>resume</a> · <a href={profile.github}>github</a> · <a href={profile.linkedin}>linkedin</a> · <a href={"mailto:"+profile.email}>email</a></p>
  <h2>selected work</h2><div className="row2">{projects.filter(p=>p.featured).map(p=>(<div className="item" key={p.slug}><h3><Link href={"/projects/"+p.slug}>{p.title}</Link></h3><span className="meta">{p.category} · {p.kind} · {p.status}</span><p>{p.summary}</p>{p.stack.slice(0,5).map(t=><span className="tag" key={t}>{t}</span>)}</div>))}</div>
  <h2>experience</h2><div className="row2">{experience.slice(0,2).map(e=>(<div className="item" key={e.org}><h3>{e.org} — {e.role}</h3><span className="meta">{e.when} · {e.where}</span><p>{e.summary}</p></div>))}</div>
  <h2>prefer the command line?</h2><p>explore the same portfolio through a terminal. <Link href="/terminal">expand →</Link></p><Terminal />
  <h2>have an interesting engineering problem?</h2><p><a href={"mailto:"+profile.email}>{profile.email}</a></p></main>); }
