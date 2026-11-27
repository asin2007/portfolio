import { Github, Linkedin, Mail } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import ContactForm from "@/components/ContactForm";
import { profile } from "@/data/profile";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <div className="container page">
      <SectionTitle title="Contact">
        Open to internships, hackathon teams and project ideas. Send a message or find me online.
      </SectionTitle>
      <div className="contact-grid">
        <ContactForm />
        <aside className="card">
          <h2 className="card-title">Find me online</h2>
          <ul className="contact-list">
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <Github size={20} aria-hidden="true" /> github.com/asin2007
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin size={20} aria-hidden="true" /> LinkedIn profile
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`}>
                <Mail size={20} aria-hidden="true" /> {profile.email}
              </a>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
