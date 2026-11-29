import { leadership } from "@/data/site";
export const metadata = { title: "leadership — anirudh arrepu" };
export default function L() { return (<main><h1>leadership</h1><div className="row2">{leadership.map(l=>(<div className="item" key={l.title}><h3>{l.title}</h3><span className="meta">{l.role}</span><p>{l.text}</p></div>))}</div></main>); }
