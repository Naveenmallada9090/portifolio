export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    skills: ["Java", "Python", "SQL", "JavaScript"],
  },
  {
    category: "Frontend",
    skills: ["React.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js"],
  },
  {
    category: "Database",
    skills: ["MongoDB", "Firebase"],
  },
  {
    category: "Blockchain",
    skills: ["Solana Basics"],
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Android Studio"],
  },
];
