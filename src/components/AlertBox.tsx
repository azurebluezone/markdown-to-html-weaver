import React from "react";

type AlertType = "info" | "warning" | "success" | "highlight";

interface AlertBoxProps {
  type: AlertType;
  title?: string;
  children: React.ReactNode;
}

const alertStyles: Record<AlertType, { bg: string; border: string }> = {
  info: {
    bg: "var(--gradient-info)",
    border: "hsl(var(--zc-cyan))",
  },
  warning: {
    bg: "var(--gradient-warning)",
    border: "hsl(var(--zc-red))",
  },
  success: {
    bg: "var(--gradient-success)",
    border: "hsl(var(--zc-emerald))",
  },
  highlight: {
    bg: "var(--gradient-highlight)",
    border: "hsl(var(--zc-rose))",
  },
};

const AlertBox: React.FC<AlertBoxProps> = ({ type, title, children }) => {
  const style = alertStyles[type];
  return (
    <div
      className="p-5 rounded-lg my-5 border-l-[5px]"
      style={{ background: style.bg, borderLeftColor: style.border }}
    >
      {title && <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>}
      <div className="text-foreground/90">{children}</div>
    </div>
  );
};

export default AlertBox;
