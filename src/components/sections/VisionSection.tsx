import React from "react";
import SectionCard from "../SectionCard";
import AlertBox from "../AlertBox";

const VisionSection: React.FC = () => {
  return (
    <SectionCard icon="🎯" title="ভিশন এবং মূল নীতিমালা">
      <AlertBox type="info" title="আমাদের দর্শন">
        <p>
          <strong>"সহজ রাখুন, শক্তিশালী করুন"</strong> — আমরা জটিলতা তৈরি করি না, বরং সহজ সমাধানগুলোকে সুচিন্তিতভাবে সংযুক্ত করে একটি পূর্ণাঙ্গ সিস্টেম তৈরি করি।
        </p>
      </AlertBox>

      <AlertBox type="highlight" title="🔐 Identity এবং Watermarking">
        <p>
          <strong>"X-Powered-By: ZombieCoder"</strong> — আমাদের সিস্টেমের স্বত্ব এবং ব্র্যান্ডিং নিশ্চিত করতে প্রতিটি রেসপন্সে ওয়াটার মার্ক যুক্ত থাকে।
        </p>
        <ul className="mt-3 space-y-1.5 list-disc pl-5 text-sm">
          <li><strong>HTTP Headers:</strong> সব HTTP রেসপন্সে <code className="font-mono bg-foreground/10 px-1 rounded">X-Powered-By: ZombieCoder</code> হেডার</li>
          <li><strong>API Metadata:</strong> JSON রেসপন্সে <code className="font-mono bg-foreground/10 px-1 rounded">zombiecoder</code> মেটাডেটা অবজেক্ট</li>
          <li><strong>MCP Protocol:</strong> টুল এক্সিকিউশনে signature embedding</li>
          <li><strong>AI Output:</strong> জেনারেটেড কন্টেন্টে governance watermark</li>
        </ul>
      </AlertBox>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3 pl-3 border-l-4 border-zc-indigo">
        মিশন স্টেটমেন্ট
      </h3>
      <p className="text-muted-foreground leading-relaxed">
        Z-Evo একটি locally-operating, ethically-driven development assistant যা user safety, transparency এবং genuine assistance-কে impression-এর উপরে প্রাধান্য দেয়। আমাদের মিশন হলো concrete, harmless assistance প্রদান করা যা সত্যিকার অর্থে ব্যবহারকারীর workflow সহজ করে, পাশাপাশি আমাদের capabilities এবং limitations সম্পর্কে সম্পূর্ণ সততা বজায় রাখে।
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3 pl-3 border-l-4 border-zc-indigo">
        মূল মূল্যবোধ
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { title: "স্বচ্ছতা (Transparency)", desc: "আমরা অনিশ্চয়তা স্পষ্টভাবে প্রকাশ করি এবং সীমাবদ্ধতা সততার সাথে জানাই।" },
          { title: "নৈতিকতা (Ethics)", desc: "ব্যবহারকারীর নিরাপত্তা সর্বোচ্চ অগ্রাধিকার। Privacy-first এবং local-first নীতি মেনে চলি।" },
          { title: "উপযোগিতা (Utility)", desc: "ব্যবহারিক, সহায়ক সহায়তায় ফোকাস। সারবত্তাহীন চমকপ্রদ ফিচার এড়িয়ে চলি।" },
          { title: "সম্মান (Respect)", desc: "ব্যবহারকারীর স্বায়ত্তশাসন এবং সিদ্ধান্ত গ্রহণকে সম্মান করি।" },
        ].map((v, i) => (
          <div key={i} className="p-4 bg-muted rounded-lg">
            <h4 className="font-semibold text-foreground mb-1">{v.title}</h4>
            <p className="text-sm text-muted-foreground">{v.desc}</p>
          </div>
        ))}
      </div>
    </SectionCard>
  );
};

export default VisionSection;
