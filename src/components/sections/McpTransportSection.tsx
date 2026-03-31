import React from "react";
import SectionCard from "../SectionCard";
import ModuleCard from "../ModuleCard";
import DataTable from "../DataTable";
import AlertBox from "../AlertBox";
import CodeBlock from "../CodeBlock";

const mcpCode = `// mini-services/core-engine/index.ts - MCP Core Engine

import { McpServer } from '@modelcontextprotocol/sdk/server'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio'
import { SSEServerTransport } from '@modelcontextprotocol/sdk/server/sse'
import { HttpServerTransport } from '@modelcontextprotocol/sdk/server/http'

// ✅ Create MCP Server
const server = new McpServer({
  name: 'ZombieCoder Core Engine',
  version: '2.0.0',
  capabilities: {
    tools: {},
    resources: {},
    prompts: {}
  }
})

// ✅ Register Tools with Governance
server.tool(
  'read_file',
  'Read content from a file',
  { path: z.string() },
  async ({ path }) => {
    const content = fs.readFileSync(path, 'utf-8')
    return {
      content: [{ type: 'text', text: content }],
      zombiecoder: {
        tool: 'read_file',
        timestamp: Date.now(),
        watermarked: true
      }
    }
  }
)

// ✅ Multi-Transport Support
async function startServer(transportType = 'stdio') {
  switch(transportType) {
    case 'stdio':
      const stdioTransport = new StdioServerTransport()
      await server.connect(stdioTransport)
      break
    case 'sse':
      const sseTransport = new SSEServerTransport('/mcp/sse', response)
      await server.connect(sseTransport)
      break
    case 'http':
      const httpTransport = new HttpServerTransport({ port: 3003 })
      await server.connect(httpTransport)
      break
    case 'ws':
      const wsTransport = new WebSocketServerTransport({ port: 3002 })
      await server.connect(wsTransport)
      break
  }
}

startServer(process.env.MCP_TRANSPORT || 'stdio')`;

const McpTransportSection: React.FC = () => {
  return (
    <SectionCard icon="🚌" title="MCP Transport Protocol Support" borderColor="hsl(var(--zc-amber))">
      <AlertBox type="info" title="Model Context Protocol (MCP)">
        <p className="text-sm">
          MCP হল একটি industry-standard protocol যা AI মডেল এবং টুলসের মধ্যে যোগাযোগ স্থাপন করে। আমাদের সিস্টেম <strong>সকল প্রধান transport method</strong> সমর্থন করে।
        </p>
      </AlertBox>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-4 pl-3 border-l-4 border-zc-amber">
        Transport Methods
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
        <ModuleCard
          icon="🌐"
          title="HTTP/HTTPS"
          gradient="linear-gradient(135deg, hsl(210,90%,60%), hsl(185,95%,50%))"
          items={["RESTful API endpoints", "Standard request/response", "CORS enabled", "SSL/TLS encryption", "Rate limiting support"]}
        />
        <ModuleCard
          icon="⚡"
          title="SSE (Server-Sent Events)"
          gradient="linear-gradient(135deg, hsl(145,80%,45%), hsl(170,90%,55%))"
          items={["Real-time streaming", "Unidirectional (server→client)", "Auto-reconnection", "Progress updates", "Token-by-token streaming"]}
        />
        <ModuleCard
          icon="🔄"
          title="Stdio (Standard I/O)"
          gradient="linear-gradient(135deg, hsl(340,80%,60%), hsl(50,90%,55%))"
          items={["Process communication", "Local MCP servers", "Child process spawning", "stdin/stdout/stderr", "IPC for microservices"]}
        />
        <ModuleCard
          icon="🔌"
          title="WebSocket"
          gradient="linear-gradient(135deg, hsl(240,60%,55%), hsl(270,50%,50%))"
          items={["Full-duplex communication", "Real-time bidirectional", "Low latency streaming", "Connection persistence", "Heartbeat mechanism"]}
        />
      </div>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3 pl-3 border-l-4 border-zc-amber">
        MCP Tool Implementation
      </h3>
      <CodeBlock title="mini-services/core-engine/index.ts">{mcpCode}</CodeBlock>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3 pl-3 border-l-4 border-zc-amber">
        Transport Comparison
      </h3>
      <DataTable
        headers={["Transport", "Type", "Use Case", "Latency", "Best For"]}
        rows={[
          ["Stdio", "Local IPC", "Microservices", "~1ms", "Local processes"],
          ["SSE", "Stream (1-way)", "Live updates", "~10ms", "Progress tracking"],
          ["WebSocket", "Full-duplex", "Real-time apps", "~5ms", "Interactive chat"],
          ["HTTP/HTTPS", "Request/Response", "REST APIs", "~50ms", "Standard APIs"],
        ]}
      />
    </SectionCard>
  );
};

export default McpTransportSection;
