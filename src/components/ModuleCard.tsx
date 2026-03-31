import React from "react";

interface ModuleCardProps {
  icon: string;
  title: string;
  items: string[];
  gradient?: string;
}

const ModuleCard: React.FC<ModuleCardProps> = ({
  icon,
  title,
  items,
  gradient = "var(--gradient-brand)",
}) => {
  return (
    <div
      className="p-6 rounded-xl shadow-[var(--shadow-card)] border-2 border-primary-foreground/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-hover)]"
      style={{ background: gradient, color: "white" }}
    >
      <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
        <span className="text-xl">{icon}</span>
        {title}
      </h4>
      <ul className="space-y-1.5">
        {items.map((item, i) => (
          <li key={i} className="text-sm py-1 border-b border-white/15 last:border-b-0 flex items-start gap-2">
            <span className="text-emerald-300 font-bold mt-0.5">✓</span>
            <span className="text-white/90">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ModuleCard;
