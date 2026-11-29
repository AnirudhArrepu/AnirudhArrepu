import { profile, skills } from "@/data/site";
export const metadata = { title: "about — anirudh arrepu" };
export default function A() { return (<main><h1>i like understanding what happens beneath the abstraction.</h1>
<p>b.tech in computer science and engineering at iit tirupati (aug 2023 – may 2027). my work spans data pipelines and cdc, financial transaction systems, computer architecture and ai infrastructure.</p><p>{profile.blurb}</p>
<h2>skills</h2>{Object.entries(skills).map(([k,v])=><p key={k}><span className="meta">{k}</span><br/>{v.map(t=><span className="tag" key={t}>{t}</span>)}</p>)}</main>); }
