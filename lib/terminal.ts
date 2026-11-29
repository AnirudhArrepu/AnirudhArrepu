import { profile, projects, experience, leadership, skills, now } from "@/data/site";
export type Out = { lines: string[]; nav?: string; clear?: boolean };
const slugs = projects.map(p => p.slug);
const routes = ["projects","experience","leadership","about","now","contact","terminal"];
export const base = ["help","whoami","about","ls","cd","cat","open","projects","experience","leadership","skills","search","resume","contact","now","history","clear"];
export const ctxCmds = ["overview","metrics","stack","related","back"];
export const slugOf = (path: string) => path.startsWith("/projects/") ? path.split("/")[2] : null;
export const prompt = (path: string) => "anirudh@portfolio:~" + (path === "/" ? "" : path) + "$";
const card = (p: typeof projects[number]) => [`${p.title} — ${p.category} (${p.kind}, ${p.status})`, p.summary, "stack: " + p.stack.join(", ")];
function detail(slug: string): Out {
  const p = projects.find(x => x.slug === slug); if (!p) return { lines: [`no project '${slug}'. try: ${slugs.join(", ")}`] };
  return { lines: [...card(p), "", ...p.points.map(x => "- " + x), ...(p.limits ?? []).map(x => "note: " + x), "", `full page: open projects/${p.slug}`] };
}
export function run(raw: string, path: string, hist: string[]): Out {
  const [cmd, ...a] = raw.trim().split(/\s+/); const arg = a.join(" "); const cur = slugOf(path);
  if (!cmd) return { lines: [] };
  const p = cur ? projects.find(x => x.slug === cur) : undefined;
  if (p) {
    if (cmd === "overview") return detail(p.slug);
    if (cmd === "metrics") return { lines: p.metrics ? p.metrics.map(m => `${m.value.padEnd(12)} ${m.label}`) : ["no measured metrics recorded for this project."] };
    if (cmd === "stack") return { lines: [p.stack.join(", ")] };
    if (cmd === "related") return { lines: p.related?.length ? p.related.map(r => "- " + r) : ["none"] };
    if (cmd === "back") return { lines: ["→ /projects"], nav: "/projects" };
  }
  switch (cmd) {
    case "help": return { lines: ["commands:", "  whoami · about · ls · projects [slug] · cat <slug> · cd <route> · open <route>", "  experience · leadership · skills · search <term> · resume · contact · now · history · clear",
      "inside a project page also: " + ctxCmds.join(" · "), "tab completes, ↑/↓ browses history."] };
    case "whoami": return { lines: [profile.name, profile.role, profile.line] };
    case "about": return { lines: [profile.blurb, "", "→ /about"], nav: "/about" };
    case "ls": return { lines: path === "/projects" ? slugs : routes };
    case "projects": return arg ? detail(arg) : { lines: projects.flatMap(q => [...card(q).slice(0, 2), ""]) };
    case "cat": return detail(arg.replace("projects/", ""));
    case "cd": case "open": {
      const t = arg.replace(/^~?\/?/, "").replace(/\/$/, "");
      if (cmd === "cd" && t === "") return { lines: [], nav: "/" };
      const [r, s] = t.split("/");
      if (!routes.includes(r) || (s && !(r === "projects" && slugs.includes(s)))) return { lines: [`not found: ${arg}. routes: ${routes.join(", ")}`] };
      return { lines: [`→ /${t}`], nav: "/" + t };
    }
    case "experience": return { lines: experience.flatMap(e => [`${e.org} — ${e.role} (${e.when}, ${e.where})`, ...(e.summary ? [e.summary] : []), ""]) };
    case "leadership": return { lines: leadership.flatMap(l => [`${l.title} — ${l.role}`, l.text, ""]) };
    case "skills": return { lines: Object.entries(skills).map(([k, v]) => `${k.padEnd(10)} ${v.join(", ")}`) };
    case "now": return { lines: now.map(x => "- " + x) };
    case "resume": return { lines: ["opening resume…"], nav: profile.resume };
    case "contact": return { lines: [profile.email, profile.github, profile.linkedin] };
    case "history": return { lines: hist.map((h, i) => `${i + 1}  ${h}`) };
    case "clear": return { lines: [], clear: true };
    case "search": {
      if (!arg) return { lines: ["usage: search <term>"] }; const q = arg.toLowerCase();
      const hits = projects.filter(x => JSON.stringify(x).toLowerCase().includes(q)).map(x => `project: ${x.slug}`);
      const ex = experience.filter(e => JSON.stringify(e).toLowerCase().includes(q)).map(e => `experience: ${e.org}`);
      const all = [...hits, ...ex]; return { lines: all.length ? all : [`nothing found for '${arg}'`] };
    }
    default: return { lines: [`command not found: ${cmd}. type 'help'.`] };
  }
}
export function complete(input: string, path: string): string {
  const parts = input.split(/\s+/); const last = parts[parts.length - 1];
  const pool = parts.length === 1 ? [...base, ...(slugOf(path) ? ctxCmds : [])] : ["cd","open","cat","projects"].includes(parts[0]) ? [...routes, ...slugs, ...slugs.map(s => "projects/" + s)] : [];
  const m = pool.filter(x => x.startsWith(last)); return m.length === 1 ? [...parts.slice(0, -1), m[0]].join(" ") : input;
}
