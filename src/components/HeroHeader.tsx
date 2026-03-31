import React from "react";

const HeroHeader: React.FC = () => {
  return (
    <header className="relative text-center py-12 md:py-16 rounded-2xl mb-8 overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      {/* Animated pattern overlay */}
      <div
        className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] animate-slide-pattern pointer-events-none"
        style={{
          background: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 10px,
            rgba(255,255,255,0.03) 10px,
            rgba(255,255,255,0.03) 20px
          )`,
        }}
      />
      <div className="relative z-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground mb-3 drop-shadow-lg">
          🧟 ZombieCoder Hub v2.0
        </h1>
        <p className="text-lg md:text-xl text-primary-foreground/90 mb-4">
          মডিউলার আর্কিটেকচার, MCP Transport এবং Identity Watermarking
        </p>
        <div className="inline-block px-5 py-2 rounded-full font-mono text-sm text-primary-foreground/90 border-2 border-primary-foreground/30" style={{ background: "rgba(255,255,255,0.12)" }}>
          v2.0.0 - Complete Edition
        </div>
      </div>
    </header>
  );
};

export default HeroHeader;
