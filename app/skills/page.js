import SectionTitle from "@/components/SectionTitle";
import SkillIcon from "@/components/SkillIcon";
import { skillGroups } from "@/data/skills";

export const metadata = { title: "Skills" };

export default function Skills() {
  return (
    <div className="container page">
      <SectionTitle title="Skills">Languages, frameworks and tools I use.</SectionTitle>
      <div className="grid-cards">
        {skillGroups.map((group) => (
          <section className="card" key={group.title}>
            <h2 className="card-title">
              <SkillIcon name={group.icon} /> {group.title}
            </h2>
            <ul className="chips">
              {group.items.map((item) => (
                <li className="chip" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
