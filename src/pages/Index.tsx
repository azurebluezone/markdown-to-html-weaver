import React from "react";
import HeroHeader from "@/components/HeroHeader";
import VisionSection from "@/components/sections/VisionSection";
import ProjectStructureSection from "@/components/sections/ProjectStructureSection";
import IdentitySection from "@/components/sections/IdentitySection";
import AgentPersonaSection from "@/components/sections/AgentPersonaSection";
import EthicalFrameworkSection from "@/components/sections/EthicalFrameworkSection";
import DatabaseAdminSection from "@/components/sections/DatabaseAdminSection";
import McpTransportSection from "@/components/sections/McpTransportSection";
import DocFooter from "@/components/DocFooter";

const Index: React.FC = () => {
  return (
    <div className="min-h-screen" style={{ background: "var(--gradient-brand)" }}>
      <div className="max-w-[1400px] mx-auto p-4 md:p-6">
        <div className="bg-background/[0.98] rounded-2xl p-4 md:p-8 shadow-[var(--shadow-hero)]">
          <HeroHeader />
          <VisionSection />
          <ProjectStructureSection />
          <IdentitySection />
          <AgentPersonaSection />
          <EthicalFrameworkSection />
          <DatabaseAdminSection />
          <McpTransportSection />
          <DocFooter />
        </div>
      </div>
    </div>
  );
};

export default Index;
