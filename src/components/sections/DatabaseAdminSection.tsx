import React from "react";
import SectionCard from "../SectionCard";
import ModuleCard from "../ModuleCard";
import AlertBox from "../AlertBox";
import CodeBlock from "../CodeBlock";

const dbSchema = `// prisma/schema.prisma - মূল ডাটাবেস স্কিমা

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

// ইউজার ম্যানেজমেন্ট
model User {
  id            String    @id @default(uuid())
  name          String
  email         String    @unique
  passwordHash  String
  role          Role      @default(CLIENT)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  sessions      Session[]
  auditLogs     AuditLog[]
}

enum Role {
  ADMIN
  CLIENT
}

// এজেন্ট সেসন ট্র্যাকিং
model Session {
  id            String    @id @default(uuid())
  userId        String
  user          User      @relation(fields: [userId], references: [id])
  agentId       String
  agentName     String
  startTime     DateTime  @default(now())
  endTime       DateTime?
  status        String    @default("active")
  messages      Message[]
}

// কনভার্সেশন মেসেজ
model Message {
  id            String    @id @default(uuid())
  sessionId     String
  session       Session   @relation(fields: [sessionId], references: [id])
  role          String    // user, assistant, system
  content       String
  createdAt     DateTime  @default(now())
}

// গভর্নেন্স অডিট লগ
model AuditLog {
  id            String    @id @default(uuid())
  userId        String?
  user          User?     @relation(fields: [userId], references: [id])
  action        String
  resource      String
  riskScore     Int
  ethicsPassed  Boolean
  timestamp     DateTime  @default(now())
}

// প্রজেক্ট ম্যানেজমেন্ট
model Project {
  id            String    @id @default(uuid())
  name          String
  directoryPath String    @unique
  techStack     String?
  status        String    @default("active")
  createdAt     DateTime  @default(now())
}`;

const DatabaseAdminSection: React.FC = () => {
  return (
    <SectionCard icon="🗄️" title="ডাটাবেস এবং Admin নিয়ন্ত্রণ" borderColor="hsl(var(--zc-violet))">
      <h3 className="text-xl font-semibold text-foreground mb-3 pl-3 border-l-4 border-zc-violet">
        ডাটাবেস স্কিমা
      </h3>
      <CodeBlock title="prisma/schema.prisma">{dbSchema}</CodeBlock>

      <h3 className="text-xl font-semibold text-foreground mt-8 mb-4 pl-3 border-l-4 border-zc-violet">
        Admin থেকে নিয়ন্ত্রণযোগ্য রিকোয়েস্টসমূহ
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <ModuleCard
          icon="👥"
          title="User Management"
          gradient="linear-gradient(135deg, hsl(340,80%,60%), hsl(50,90%,55%))"
          items={["Create/Delete users", "Role assignment (Admin/Client)", "Password reset", "Session termination", "Access log viewing"]}
        />
        <ModuleCard
          icon="🤖"
          title="Agent Control"
          gradient="linear-gradient(135deg, hsl(180,80%,45%), hsl(260,60%,30%))"
          items={["Enable/Disable agents", "Configure agent parameters", "Set provider priorities", "Monitor agent performance", "Clear agent memory"]}
        />
        <ModuleCard
          icon="🛠️"
          title="Tool Management"
          gradient="linear-gradient(135deg, hsl(170,60%,75%), hsl(340,60%,85%))"
          items={["Register new tools", "Set tool permissions", "Configure risk levels", "View tool usage logs", "Emergency tool disable"]}
        />
        <ModuleCard
          icon="⚙️"
          title="System Configuration"
          gradient="linear-gradient(135deg, hsl(0,70%,70%), hsl(320,70%,85%))"
          items={["Environment variables", "Provider API keys", "Rate limiting settings", "Governance policies", "Watermark settings"]}
        />
        <ModuleCard
          icon="📊"
          title="Monitoring & Analytics"
          gradient="linear-gradient(135deg, hsl(30,100%,85%), hsl(15,95%,75%))"
          items={["Real-time metrics", "Performance dashboards", "Error rate tracking", "Usage statistics", "Audit log analysis"]}
        />
        <ModuleCard
          icon="📁"
          title="Project Management"
          gradient="linear-gradient(135deg, hsl(300,40%,70%), hsl(55,80%,90%))"
          items={["Add/Remove projects", "Scan project directories", "Trigger doc generation", "Sync Docsify portal", "View project analytics"]}
        />
      </div>

      <AlertBox type="warning" title="⚠️ Admin Access সতর্কতা">
        <ul className="list-disc pl-5 space-y-1.5 text-sm">
          <li>শুধুমাত্র <strong>ADMIN</strong> রোল ব্যবহারকারীরা এই সুবিধাগুলো পাবেন</li>
          <li>প্রতিটি admin action <strong>AuditLog</strong> এ রেকর্ড হয়</li>
          <li>Critical operations-এর জন্য <strong>2FA verification</strong> প্রয়োজন</li>
          <li>Session timeout: <strong>৩০ মিনিট</strong> নিষ্ক্রিয় থাকলে</li>
        </ul>
      </AlertBox>
    </SectionCard>
  );
};

export default DatabaseAdminSection;
