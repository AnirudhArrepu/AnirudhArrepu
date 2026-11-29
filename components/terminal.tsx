"use client";
import { useRef, useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { run, complete, prompt } from "@/lib/terminal";
const intro = ["anirudh.arrepu — portfolio interface", "", "software engineer interested in systems, infrastructure, and the details beneath software.", "type 'help' to explore.", ""];
export default function Terminal({ tall = false }: { tall?: boolean }) {
  const path = usePathname(); const router = useRouter();
  const [log, setLog] = useState<string[]>(intro); const [hist, setHist] = useState<string[]>([]);
  const [val, setVal] = useState(""); const [pos, setPos] = useState(-1);
  const end = useRef<HTMLDivElement>(null); const input = useRef<HTMLInputElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [log]);
  function submit() {
    const h = val.trim() ? [...hist, val] : hist; const out = run(val, path, h);
    setLog(out.clear ? [] : [...log, prompt(path) + " " + val, ...out.lines]); setHist(h); setVal(""); setPos(-1);
    if (out.nav) out.nav.startsWith("/resume") ? window.open(out.nav, "_blank") : router.push(out.nav);
  }
  function key(e: React.KeyboardEvent) {
    if (e.key === "Enter") submit();
    else if (e.key === "Tab") { e.preventDefault(); setVal(complete(val, path)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); const i = pos < 0 ? hist.length - 1 : Math.max(0, pos - 1); if (hist[i] !== undefined) { setPos(i); setVal(hist[i]); } }
    else if (e.key === "ArrowDown") { e.preventDefault(); const i = pos + 1; if (pos >= 0 && i < hist.length) { setPos(i); setVal(hist[i]); } else { setPos(-1); setVal(""); } }
  }
  return (<div className={"term" + (tall ? " tall" : "")} onClick={() => input.current?.focus()} role="region" aria-label="portfolio terminal">
    <pre>{log.join("\n")}</pre>
    <div className="row"><span>{prompt(path)}</span><input ref={input} value={val} onChange={e => setVal(e.target.value)} onKeyDown={key} aria-label="command" autoCapitalize="none" autoCorrect="off" spellCheck={false} /></div>
    <div className="chips">{["help","projects","experience","resume","clear"].map(c => <button key={c} onClick={() => { setVal(c); input.current?.focus(); }}>{c}</button>)}</div>
    <div ref={end} /></div>);
}
