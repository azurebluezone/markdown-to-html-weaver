import React from "react";
import SectionCard from "../SectionCard";
import AlertBox from "../AlertBox";
import DataTable from "../DataTable";
import CodeBlock from "../CodeBlock";

const IdentitySection: React.FC = () => {
  return (
    <SectionCard icon="🔐" title="Identity এবং Watermarking সিস্টেম" borderColor="hsl(var(--zc-rose))">
      <AlertBox type="highlight" title='🎯 "X-Powered-By: ZombieCoder"'>
        <p>
          আমাদের সিস্টেমের স্বত্ব এবং ব্র্যান্ডিং নিশ্চিত করতে প্রতিটি রেসপন্সে ওয়াটার মার্ক যুক্ত থাকে। এটি শুধু ব্র্যান্ডিং নয়, বরং একটি security feature যা unauthorized modification detection এ সাহায্য করে।
        </p>
      </AlertBox>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3 pl-3 border-l-4 border-zc-rose">
        ওয়াটার মার্ক লেয়ারসমূহ
      </h3>
      <DataTable
        headers={["লেয়ার", "অবস্থান", "ফরম্যাট", "উদ্দেশ্য"]}
        rows={[
          ["HTTP Header", "src/middleware.ts", "X-Powered-By: ZombieCoder", "সব HTTP রেসপন্সে ব্র্যান্ডিং"],
          ["API Metadata", "src/lib/api-client.ts", 'JSON "zombiecoder" object', "API রেসপন্স আইডেন্টিটি"],
          ["Governance", "src/agents/governance/", "Compliance metadata", "AI output validation"],
          ["MCP Protocol", "mini-services/core-engine/", "Tool execution signature", "Tool chain integrity"],
          ["DAP/LSP", "dap-server/, lsp-server/", "Protocol message embedding", "Debug session tracking"],
        ]}
      />

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3 pl-3 border-l-4 border-zc-rose">
        মেটাডেটা স্ট্রাকচার (The Immutable Core)
      </h3>
      <DataTable
        headers={["JSON Key", "মান", "উদ্দেশ্য"]}
        rows={[
          ["system_identity", "মূল অবজেক্ট", "সিস্টেমের পরিচয়ের ভিত্তি"],
          ["name", "ZombieCoder", "প্রজেক্টের অফিসিয়াল নাম"],
          ["version", "2.0.0", "বর্তমান স্থিতিশীল ভার্সন"],
          ["tagline", "যেখানে কোড ও কথা বলে", "ব্র্যান্ডের মূল স্লোগান"],
          ["owner", "Sahon Srabon", "নির্মাতা ও স্বত্বাধিকারী"],
          ["organization", "Developer Zone", "অফিসিয়াল সংস্থা"],
          ["address", "235 South Pirarbag, Amtala Bazar, Mirpur - 60 feet", "ফিজিক্যাল অবস্থান"],
          ["location", "Dhaka, Bangladesh", "দেশ"],
          ["phone", "+880 1323-626282", "যোগাযোগের ফোন নম্বর"],
          ["email", "infi@zombiecoder.my.id", "অফিসিয়াল ইমেইল"],
          ["website", "https://zombiecoder.my.id/", "পোর্টফোলিও ওয়েবসাইট"],
          ["license", "Proprietary - Local Freedom Protocol", "লাইসেন্সিং স্ট্যাটাস"],
        ]}
      />

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3 pl-3 border-l-4 border-zc-rose">
        Implementation উদাহরণ
      </h3>
      <CodeBlock title="middleware.ts - Global HTTP watermark">{`// middleware.ts - Global HTTP watermark
import { NextResponse } from 'next/server'

export function middleware(request: Request) {
    const response = NextResponse.next()
    
    // ✅ Add ZombieCoder identity to EVERY response
    response.headers.set('X-Powered-By', 'ZombieCoder')
    response.headers.set('X-ZombieCoder-Version', '2.0.0')
    response.headers.set('X-ZombieCoder-Signature', crypto.randomUUID())
    
    return response
}`}</CodeBlock>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3 pl-3 border-l-4 border-zc-rose">
        System Sovereignty Protocol
      </h3>
      <AlertBox type="warning" title="⚠️ Identity Protocol">
        <p className="text-sm leading-relaxed">
          ZombieCoder কোনো অজ্ঞাত বা অমূলক সত্ত্বা নয়। এর প্রতিটি রিকোয়েস্ট, প্রসেস এবং ডেটা হ্যান্ডলিং এর মালিকের সুস্পষ্ট পরিচয় বহন করে। সিস্টেমের যেকোনো মডিউল বা এজেন্টকে জিজ্ঞাস করা হলে সে অবশ্যই মেটাডেটা প্রদান করবে। এই মেটাডেটা পরিবর্তনের যেকোনো চেষ্টা সিস্টেম সিকিউরিটি ভায়োলেশন হিসেবে গণ্য হবে।
        </p>
      </AlertBox>
    </SectionCard>
  );
};

export default IdentitySection;
