import ExperienceItem from "@/components/ExperienceItem";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience — Aaron Liu",
  description: "Work history and previous roles",
};

const jobs = [
  {
    company: "Uber",
    role: "Software Engineering Intern",
    period: "Mar 2026 – Present",
    description: "SF",
  },
  {
    company: "Apollo Global Management",
    role: "Software Engineering Intern",
    period: "Jun 2025 – Aug 2025",
    description: "Placeholder",
  },
  {
    company: "Queens College",
    role: "AI & ML Research Assistant",
    period: "Jun 2024 – Sep 2024",
    description: "Placeholder",
  },
];

export default function ExperiencePage() {
  return (
    <div className="pt-8">
      <h1 className="text-xl font-semibold mb-8" style={{ color: "var(--fg)" }}>
        Experience
      </h1>
      <div>
        {jobs.map((job, i) => (
          <ExperienceItem key={i} {...job} />
        ))}
      </div>
    </div>
  );
}
