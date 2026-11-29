"use client";
import Link from "next/link"; import { usePathname } from "next/navigation"; import { nav, profile } from "@/data/site";
export default function Nav() { const p = usePathname();
  return (<header className="nav"><Link href="/" className="mark">anirudh arrepu</Link>
    <nav aria-label="primary">{nav.map(([l, h]) => <Link key={h} href={h} aria-current={p.startsWith(h) ? "page" : undefined}>{l}</Link>)}<a href={profile.resume} target="_blank">resume</a></nav></header>); }
