import React from "react";

const DocFooter: React.FC = () => {
  const now = new Date();
  const timestamp = now.toLocaleString("bn-BD", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <footer
      className="text-center py-10 px-6 rounded-xl mt-10 shadow-lg"
      style={{ background: "linear-gradient(135deg, hsl(var(--zc-navy)), hsl(var(--zc-navy-light)))" }}
    >
      <h3 className="text-2xl font-bold text-primary-foreground mb-2">🧟 ZombieCoder Hub v2.0</h3>
      <p className="text-primary-foreground/90 mb-4">যেখানে কোড ও কথা বলে</p>
      <p className="text-sm text-primary-foreground/80">
        © 2026 সাহন স্রবন / Developer Zone
        <br />
        Built with ❤️ by ZombieCoder AI System
      </p>
      <p className="text-xs text-primary-foreground/70 mt-4">
        <strong>Architecture Principle:</strong> Keep it Simple, Make it Strong
        <br />
        <strong>Generated:</strong> {timestamp}
      </p>
    </footer>
  );
};

export default DocFooter;
