import { profile } from "@/data/site";
export const metadata = { title: "contact — anirudh arrepu" };
export default function C() { return (<main><h1>contact</h1><p><a href={"mailto:"+profile.email}>{profile.email}</a></p><p><a href={profile.github}>github</a> · <a href={profile.linkedin}>linkedin</a> · <a href={profile.resume}>resume (pdf)</a></p></main>); }
