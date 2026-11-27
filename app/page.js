import { ArrowRight, Github, Linkedin, FileText } from "lucide-react";
import Button from "@/components/Button";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-role reveal" style={{ "--d": "0ms" }}>
            {profile.role}, {profile.year}
          </p>
          <h1 className="reveal" style={{ "--d": "90ms" }}>
            {profile.name}
          </h1>
          <p className="hero-tagline reveal" style={{ "--d": "180ms" }}>
            {profile.tagline}
          </p>
          <div className="hero-actions reveal" style={{ "--d": "270ms" }}>
            <Button href="/projects" icon={ArrowRight}>
              View projects
            </Button>
            <Button href="/contact" variant="ghost">
              Contact me
            </Button>
          </div>
          <ul className="hero-links reveal" style={{ "--d": "360ms" }}>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <Github size={18} aria-hidden="true" /> GitHub
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin size={18} aria-hidden="true" /> LinkedIn
              </a>
            </li>
            {profile.resumeUrl ? (
              <li>
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                  <FileText size={18} aria-hidden="true" /> Resume
                </a>
              </li>
            ) : null}
          </ul>
        </div>

        <aside className="code-card reveal" style={{ "--d": "300ms" }} aria-label="Profile summary">
          <div className="code-bar" aria-hidden="true">
            <span />
            <span />
            <span />
            <b>profile.js</b>
          </div>
          <pre>
            <code>
              <span className="k">const</span> asin = {"{"}
              {"\n"}  course: <span className="s">&quot;B.E CSE&quot;</span>,
              {"\n"}  year: <span className="n">2</span>,
              {"\n"}  building: [<span className="s">&quot;Next.js&quot;</span>, <span className="s">&quot;React&quot;</span>],
              {"\n"}  lookingFor: <span className="s">&quot;internships, hackathons&quot;</span>,
              {"\n"}  openToWork: <span className="n">true</span>,
              {"\n"}
              {"}"};
            </code>
          </pre>
        </aside>
      </div>
    </section>
  );
}
