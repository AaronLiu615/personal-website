interface ExperienceItemProps {
  company: string;
  role: string;
  period: string;
  description: string;
}

export default function ExperienceItem({
  company,
  role,
  period,
  description,
}: ExperienceItemProps) {
  return (
    <div className="py-5" style={{ borderBottom: "1px solid var(--border)" }}>
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
        <div>
          <span className="text-sm font-medium" style={{ color: "var(--fg)" }}>
            {role}
          </span>
          <span className="text-sm" style={{ color: "var(--fg-muted)" }}>
            {" "}at {company}
          </span>
        </div>
        <span className="text-xs shrink-0" style={{ color: "var(--fg-muted)" }}>
          {period}
        </span>
      </div>
      <p className="text-sm" style={{ color: "var(--fg-muted)", lineHeight: "1.6" }}>
        {description}
      </p>
    </div>
  );
}
