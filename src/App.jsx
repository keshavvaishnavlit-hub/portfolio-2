import { useState } from "react";

// ---- EDIT YOUR CONTENT HERE ----
const ME = {
  name: "Your Name",
  role: "Full Stack AI Developer",
  intro: "I turn LLMs, real-time systems and clean interfaces into software people actually use.",
  book: "#", // Calendly / Cal.com link
  playlist: { title: "Deep Work Mix", url: "#" },
  reading: { title: "Designing Data-Intensive Applications", author: "Martin Kleppmann" },
};
const EXPERIENCE = [
  { role: "Senior AI Engineer · Company", meta: "2025 – Now · Remote" },
  { role: "Full Stack Developer · Company", meta: "2023 – 2025 · Hybrid" },
  { role: "Software Engineer · Company", meta: "2021 – 2023 · On site" },
];
const PROJECTS = [
  { type: "REAL-TIME", title: "Collab Whiteboard", text: "Canvas + Yjs CRDT sync, presence, rooms, Redis scaling." },
  { type: "SAAS / BACKEND", title: "Multi-tenant Platform", text: "Node API, cron pipelines and sales-communication workflows." },
  { type: "AI", title: "RAG & Agents", text: "Replace with your best LLM project: retrieval, tools, evals." },
];
const SKILLS = [
  { hot: ["TypeScript", "Python", "React", "Node.js"], rest: ["Next.js", "Vite", "FastAPI", "Express"] },
  { hot: ["LLMs & prompts"], rest: ["RAG", "Vector DBs", "Agents & tool use", "Evals", "Fine-tuning"] },
  { hot: [], rest: ["PostgreSQL", "Prisma", "Redis", "WebSockets", "Docker", "CI/CD", "AWS", "Learning: Rust"] },
];
const STEPS = [
  ["Discover", "We align on goals, users and constraints before any code."],
  ["Design", "Architecture, data model and a UI that makes the AI legible."],
  ["Build", "Typed, tested full stack: API, models, interface."],
  ["Ship", "Containers, CI/CD and observability from day one."],
  ["Iterate", "Evals and real usage drive every next release."],
];
const SOCIALS = [
  ["GitHub", "#"], ["LinkedIn", "#"], ["X", "#"], ["Email", "mailto:hey@yourname.dev"],
];
// --------------------------------

const Card = ({ tag, i, className = "", children, id }) => (
  <article id={id} className={`card rv ${className}`} style={{ "--i": i }}>
    {tag && <span className="tag">{tag}</span>}
    {children}
  </article>
);

export default function App() {
  const [step, setStep] = useState(0);
  return (
    <main>
      <nav className="rv">
        <div className="logo">yourname<i>.</i>dev</div>
        <ul>
          {["work", "stack", "about", "contact"].map((l) => (
            <li key={l}><a href={`#${l}`}>{l[0].toUpperCase() + l.slice(1)}</a></li>
          ))}
        </ul>
      </nav>

      <header>
        <h1 className="rv" style={{ "--i": 1 }}>
          Hi, I’m <span className="av" role="img" aria-label="Your photo" /> {ME.name}.<br />
          <span className="l">I build</span> AI products<br />
          <span className="l">end to</span> <span className="a">end.</span>
        </h1>
        <div className="row rv" style={{ "--i": 2 }}>
          <a className="btn" href={ME.book}>Book a call →</a>
          <p className="lede">{ME.role}. {ME.intro}</p>
          <span className="pill"><span className="dot" />Open to work</span>
        </div>
      </header>

      <section className="grid" id="about">
        <Card tag="Selected work" i={3} className="w6" id="work">
          <h2>Types of projects I ship</h2>
          <div className="pg">
            {PROJECTS.map((p) => (
              <div className="proj" key={p.title}>
                <small>{p.type}</small><b>{p.title}</b><p>{p.text}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card tag="What I do" i={4} className="w6">
          <h2>From idea to production</h2>
          <p>0{step + 1} {STEPS[step][0]} — {STEPS[step][1]}</p>
          <div className="steps" role="tablist">
            {STEPS.map((s, n) => (
              <button key={s[0]} role="tab" aria-selected={n === step} onClick={() => setStep(n)}>
                Step 0{n + 1}
              </button>
            ))}
          </div>
        </Card>

        <Card tag="Experience" i={5}>
          <ul className="tl">
            {EXPERIENCE.map((e) => (
              <li key={e.role}><b>{e.role}</b><span>{e.meta}</span></li>
            ))}
          </ul>
        </Card>

        <Card tag="Skillset" i={6} className="w8" id="stack">
          <h2>The toolbox</h2>
          {SKILLS.map((g, n) => (
            <div className="chips" key={n}>
              {g.hot.map((s) => <span className="hot" key={s}>{s}</span>)}
              {g.rest.map((s) => <span key={s}>{s}</span>)}
            </div>
          ))}
        </Card>

        <Card tag="Playlist" i={7}>
          <div className="art"><i /><i /><i /></div>
          <div>
            <b>{ME.playlist.title}</b>
            <p className="mono sm"><a href={ME.playlist.url}>Play on Spotify ↗</a></p>
          </div>
          <div className="eq" aria-hidden="true"><s /><s /><s /><s /></div>
        </Card>

        <Card tag="Currently reading" i={8}>
          <div className="book">
            <div className="cover">Book<br />Cover</div>
            <div><b>{ME.reading.title}</b><p className="mono sm">{ME.reading.author}</p></div>
          </div>
        </Card>

        <Card tag="Elsewhere" i={9}>
          <div className="soc">
            {SOCIALS.map(([n, u]) => <a key={n} href={u}>{n} <span>↗</span></a>)}
          </div>
        </Card>

        <Card tag="Let’s talk" i={10} className="call" id="contact">
          <h2>Got an AI idea?</h2>
          <p>30 minutes, no pitch deck needed.</p>
          <a className="btn" href={ME.book}>Book a call →</a>
        </Card>
      </section>

      <footer><span>© 2026 {ME.name}</span><span>Built with care, not templates.</span></footer>
    </main>
  );
}
