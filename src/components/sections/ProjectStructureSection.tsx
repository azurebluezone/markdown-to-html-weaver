import React from "react";
import SectionCard from "../SectionCard";
import CodeBlock from "../CodeBlock";

const projectTree = `zombiecoder-hub/
├── src/
│   ├── app/                          # Next.js app router pages
│   │   ├── admin/                    # Admin dashboard pages
│   │   │   ├── page.tsx              # Main admin dashboard
│   │   │   ├── agents/page.tsx       # Agent management
│   │   │   ├── tools/page.tsx        # Tool registry
│   │   │   ├── memory/page.tsx       # Memory vector view
│   │   │   ├── logs/page.tsx         # System logs
│   │   │   ├── mcp/page.tsx          # MCP monitoring
│   │   │   └── servers/page.tsx      # Server health
│   │   ├── api/                      # API routes
│   │   │   ├── auth/                 # Authentication endpoints
│   │   │   ├── agent/                # Agent control APIs
│   │   │   ├── tools/                # Tool execution APIs
│   │   │   └── mcp/                  # MCP protocol APIs
│   │   ├── documentation/            # Documentation portal
│   │   ├── projects/                 # Project management
│   │   ├── users/                    # User management
│   │   ├── settings/                 # System settings
│   │   ├── layout.tsx                # Root layout
│   │   └── page.tsx                  # Landing page
│   │
│   ├── agents/                       # AI Agent system
│   │   ├── core/                     # Core agent logic
│   │   ├── governance/               # Ethics & compliance
│   │   ├── memory/                   # Vector memory storage
│   │   ├── persona/                  # Agent personas
│   │   ├── providers/                # AI model providers
│   │   ├── server/                   # Agent server
│   │   └── tools/                    # Tool providers
│   │
│   ├── components/                   # React components
│   │   ├── ui/                       # Base UI components
│   │   └── dashboard/                # Dashboard widgets
│   │
│   ├── lib/                          # Utility libraries
│   │   ├── ai/                       # AI utilities
│   │   ├── auth/                     # Authentication
│   │   └── config/                   # Configuration
│   │
│   └── middleware.ts                 # Global middleware (X-Powered-By)
│
├── scripts/                          # Startup & utility scripts
├── dap-server/                       # Debug Adapter Protocol server
├── lsp-server/                       # Language Server Protocol server
├── file-indexer/                     # File indexing service
├── mini-services/                    # Microservices
│   └── core-engine/                  # MCP core engine
├── prisma/                           # Database schema & migrations
├── examples/                         # Demo & example code
├── work/                             # Generated documentation
├── .env                              # Environment variables [LOCK]
├── .env.local                        # Local environment [LOCK]
├── package.json                      # Dependencies
├── tsconfig.json                     # TypeScript config
├── tailwind.config.ts                # Tailwind CSS config
├── next.config.ts                    # Next.js config
└── README.md                         # Project documentation`;

const ProjectStructureSection: React.FC = () => {
  return (
    <SectionCard icon="📁" title="প্রজেক্ট স্ট্রাকচার" borderColor="hsl(var(--zc-amber))">
      <CodeBlock title="zombiecoder-hub/">{projectTree}</CodeBlock>
    </SectionCard>
  );
};

export default ProjectStructureSection;
