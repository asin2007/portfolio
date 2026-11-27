import { GraduationCap, Target, Heart } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { profile } from "@/data/profile";

export const metadata = { title: "About" };

// EDIT ME: rewrite these in your own words.
const interests = ["Web development", "Problem solving", "Open source", "Hackathons", "Learning new tools"];

export default function About() {
  return (
    <div className="container page">
      <SectionTitle title="About me">
        A short introduction, what I care about and where I want to go.
      </SectionTitle>

      <div className="about-grid">
        <div className="prose">
          <p>
            I am {profile.name}, a {profile.year} student pursuing B.E in Computer Science and Engineering.
            I enjoy turning ideas into working software and I learn best by building small projects and
            fixing what breaks.
          </p>
          <p>
            Right now I am focused on web development with React and Next.js, while strengthening my
            fundamentals in programming and data structures. I want to work with people who build useful
            things and are happy to teach.
          </p>
        </div>

        <div className="stack">
          <section className="card">
            <h2 className="card-title">
              <GraduationCap size={20} aria-hidden="true" /> Education
            </h2>
            <p className="strong">B.E Computer Science &amp; Engineering</p>
            <p className="muted">
              {profile.college}, {profile.year}
            </p>
          </section>

          <section className="card">
            <h2 className="card-title">
              <Heart size={20} aria-hidden="true" /> Interests
            </h2>
            <ul className="chips">
              {interests.map((i) => (
                <li className="chip" key={i}>
                  {i}
                </li>
              ))}
            </ul>
          </section>

          <section className="card">
            <h2 className="card-title">
              <Target size={20} aria-hidden="true" /> Career goals
            </h2>
            <p>
              Land a software internship, ship projects that real people use, and grow into a full stack
              developer.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
