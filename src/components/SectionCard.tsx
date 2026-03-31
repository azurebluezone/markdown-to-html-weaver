import React from "react";

interface SectionCardProps {
  icon: string;
  title: string;
  children: React.ReactNode;
  borderColor?: string;
}

const SectionCard: React.FC<SectionCardProps> = ({ icon, title, children, borderColor = "hsl(var(--zc-indigo))" }) => {
  return (
    <section
      className="mb-8 p-6 md:p-8 bg-card rounded-xl shadow-[var(--shadow-card)] border-l-[6px]"
      style={{ borderLeftColor: borderColor }}
    >
      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-5 pb-3 border-b-[3px] flex items-center gap-3" style={{ borderBottomColor: borderColor }}>
        <span className="text-2xl">{icon}</span>
        {title}
      </h2>
      {children}
    </section>
  );
};

export default SectionCard;
