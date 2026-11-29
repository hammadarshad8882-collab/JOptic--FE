import type { Metadata } from "next";
import Link from "next/link";
import InfoPageShell, { type InfoSection } from "@/components/InfoPageShell";
import { siteInfo } from "@/data/siteInfo";

export const metadata: Metadata = {
  title: `About Us — ${siteInfo.brandName}`,
  description:
    "Learn about JOptics — curated optical frames and sunwear crafted for clarity, comfort, and everyday style.",
};

const highlights = [
  { label: "Categories", value: "Optical & Sunwear" },
  { label: "Frame Styles", value: "15+ Shapes" },
  { label: "Quality Check", value: "Pre-Dispatch" },
];

const sections: InfoSection[] = [
  {
    title: "Our Story",
    paragraphs: [
      `${siteInfo.brandName} was built around a simple belief: eyewear should sharpen how you see the world while feeling effortless from morning to night.`,
      "We curate contemporary Sun Glasses and Eye Glasses across classic and modern silhouettes — from Aviator, Wayfarer, and Clubmaster to Round, Cat-Eye, Rimless, and Geometric frames.",
    ],
  },
  {
    title: "Craftsmanship & Service Standards",
    paragraphs: [
      "Every pair listed on JOptics goes through structured quality inspection before dispatch so your frames arrive aligned, clean, and ready to wear.",
    ],
    bullets: [
      "Durable frame materials selected for balanced weight and all-day bridge comfort.",
      "Protective lens clarity and sunwear finishes checked prior to packaging.",
      "Transparent PKR pricing with clear order confirmation and status tracking.",
      "Direct human support via phone and WhatsApp for sizing, frame shape, and order assistance.",
    ],
  },
  {
    title: "Why Customers Choose JOptics",
    bullets: [
      "Curated multi-variant frames with real color previews before you order.",
      "Secure Google Sign-In checkout with live order progress from Pending to Delivered.",
      "Dedicated customer care desk operating Monday to Saturday.",
    ],
  },
];

export default function AboutPage() {
  return (
    <InfoPageShell
      eyebrow="Our Brand"
      title="See the world in focus."
      subtitle="JOptics brings together thoughtfully designed optical frames, protective sunwear, and dependable customer service across Pakistan."
      sections={sections}
    >
      <div className="grid grid-cols-3 gap-2.5 mb-4">
        {highlights.map((item) => (
          <div
            key={item.label}
            className="bg-[#ffffff] border border-[#e5e7eb] rounded-2xl p-3.5 text-center shadow-sm"
          >
            <p className="text-[#111827] font-semibold text-xs">{item.value}</p>
            <p className="text-[#6b7280] text-[10px] mt-1 uppercase tracking-wider">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-[#080808] text-white rounded-2xl p-5 mb-4 border border-[#1c1c1c]">
        <p className="text-[#9ca3af] text-[10px] tracking-[0.25em] uppercase font-medium">
          Explore JOptics
        </p>
        <p className="text-sm font-medium mt-1.5 leading-relaxed">
          Looking for frames tailored to your face shape or daily routine?
        </p>
        <Link
          href="/"
          className="inline-block mt-3 px-4 py-2 bg-white text-[#111827] text-xs font-semibold rounded-xl hover:bg-[#e5e7eb] transition-colors"
        >
          Browse Collection
        </Link>
      </div>
    </InfoPageShell>
  );
}

