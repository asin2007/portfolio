import { Code2, Globe, Wrench, BookOpen } from "lucide-react";

const icons = { code: Code2, globe: Globe, wrench: Wrench, book: BookOpen };

export default function SkillIcon({ name, size = 22 }) {
  const Icon = icons[name] || Code2;
  return <Icon size={size} aria-hidden="true" />;
}
