import { Github, ExternalLink } from "lucide-react";
import Button from "./Button";

// Props: title, description, tech (array), github (url), live (url, optional)
export default function ProjectCard({ title, description, tech = [], github, live }) {
  return (
    <article className="card project-card">
      <h2>{title}</h2>
      <p>{description}</p>
      <ul className="chips" aria-label="Technologies used">
        {tech.map((t) => (
          <li key={t} className="chip">
            {t}
          </li>
        ))}
      </ul>
      <div className="card-actions">
        {github ? (
          <Button href={github} variant="ghost" icon={Github}>
            GitHub
          </Button>
        ) : null}
        {live ? (
          <Button href={live} variant="primary" icon={ExternalLink}>
            Live demo
          </Button>
        ) : null}
      </div>
    </article>
  );
}
