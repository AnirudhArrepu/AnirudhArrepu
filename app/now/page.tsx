import { now } from "@/data/site";
export const metadata = { title: "now — anirudh arrepu" };
export default function N() { return (<main><h1>now</h1><ul>{now.map(x=><li key={x}>{x}</li>)}</ul><p className="meta">edit data/site.ts to update.</p></main>); }
