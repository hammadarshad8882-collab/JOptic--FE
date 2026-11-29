import type { Metadata } from "next";
import Link from "next/link";
import { FiShield, FiTruck, FiRefreshCw, FiHeadphones } from "react-icons/fi";
import InfoPageShell, { type InfoSection } from "@/components/InfoPageShell";
import { siteInfo } from "@/data/siteInfo";

export const metadata: Metadata = {
  title: `Service & Store Info — ${siteInfo.brandName}`,
  description:
    "JOptics customer service standards: shipping & delivery, returns & exchanges, eyewear care, and store contact information.",
};

const servicePillars = [
  {
    icon: FiShield,
    title: "Quality Inspected",
    detail: "Every frame & hinge checked before dispatch.",
  },
  {
    icon: FiTruck,
    title: "Tracked Dispatch",
    detail: "Live status updates from Pending to Delivered.",
  },
  {
    icon: FiRefreshCw,
    title: "7-Day Exchange",
    detail: "Easy exchange for unused frames in original condition.",
  },
  {
    icon: FiHeadphones,
    title: "Direct Support",
    detail: "Call or WhatsApp during store support hours.",
  },
];

const sections: InfoSection[] = [
  {
    title: "Service Quality Standard",
    paragraphs: [
      `${siteInfo.brandName} adheres to clear customer service standards across every order — from product transparency to post-delivery care.`,
    ],
    bullets: [
      "Accurate product specifications including category, frame shape, color variants, and stock status.",
      "Multi-point pre-dispatch inspection of hinges, nose pads, and lens surfaces.",
      "Protective packaging designed to safeguard frames during nationwide transit.",
    ],
  },
  {
    title: "Ordering & Shipping Timeline",
    bullets: [
      "Order Confirmation: Orders placed online are reviewed and confirmed during business hours.",
      "Dispatch Window: Confirmed orders are typically dispatched within 1–2 business days.",
      "Delivery Estimate: Standard nationwide delivery arrives within 2–5 business days depending on your city.",
      "Live Tracking: Sign in and visit My Orders anytime to view your current status (Pending, Confirmed, Shipped, or Delivered).",
    ],
  },
  {
    title: "Returns, Exchanges & Defect Support",
    bullets: [
      "7-Day Return/Exchange Window: Unworn eyewear in original packaging may be exchanged or returned within 7 days of delivery.",
      "Wrong or Damaged Item: Report transit damage or an incorrect item within 48 hours of delivery with your order number for priority replacement.",
      "Verification: Our support team reviews requests promptly and guides you through pickup or return instructions.",
    ],
  },
  {
    title: "Eyewear Care Standard",
    bullets: [
      "Clean lenses using a soft microfiber cloth; avoid paper towels or abrasive fabrics.",
      "Store your glasses in a protective case when not in use to prevent frame misalignment.",
      "Avoid leaving sunwear or optical frames on car dashboards or in high-heat environments.",
    ],
  },
  {
    title: "Customer Support Hours & Response",
    paragraphs: [
      `Our store desk operates ${siteInfo.hours}. You can reach us directly by calling ${siteInfo.phoneDisplay}, messaging on WhatsApp, or emailing ${siteInfo.email}.`,
    ],
  },
];

export default function InfoPage() {
  return (
    <InfoPageShell
      eyebrow="Customer Care"
      title="Service & Store Information"
      subtitle="Everything you need to know about our optical service standards, shipping, 7-day exchanges, eyewear care, and store support."
      lastUpdated={siteInfo.lastUpdated}
      sections={sections}
    >
      {/* Service Standards Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {servicePillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="bg-[#ffffff] border border-[#e5e7eb] rounded-2xl p-4 shadow-sm"
            >
              <div className="w-8 h-8 rounded-xl bg-[#f3f4f6] flex items-center justify-center text-[#111827] mb-2.5">
                <Icon size={16} />
              </div>
              <h2 className="text-xs font-semibold text-[#111827]">
                {pillar.title}
              </h2>
              <p className="text-[11px] text-[#4b5563] mt-1 leading-relaxed">
                {pillar.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* Quick Order Status Link */}
      <div className="bg-[#ffffff] border border-[#e5e7eb] rounded-2xl p-4 mb-4 flex items-center justify-between gap-3 shadow-sm">
        <div>
          <p className="text-xs font-semibold text-[#111827]">
            Already placed an order?
          </p>
          <p className="text-[11px] text-[#4b5563] mt-0.5">
            Track your order progress in real time.
          </p>
        </div>
        <Link
          href="/order"
          className="shrink-0 px-3.5 py-2 bg-[#111827] text-white text-xs font-semibold rounded-xl hover:bg-[#374151] transition-colors"
        >
          My Orders
        </Link>
      </div>
    </InfoPageShell>
  );
}

