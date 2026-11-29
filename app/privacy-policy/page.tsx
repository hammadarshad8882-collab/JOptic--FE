import type { Metadata } from "next";
import InfoPageShell, { type InfoSection } from "@/components/InfoPageShell";
import { siteInfo } from "@/data/siteInfo";

export const metadata: Metadata = {
  title: `Privacy Policy — ${siteInfo.brandName}`,
  description:
    "How JOptics collects, uses, protects, and manages your personal information when you browse and shop with us.",
};

const sections: InfoSection[] = [
  {
    title: "Information We Collect",
    paragraphs: [
      `When you visit or place an order with ${siteInfo.brandName}, we collect only the information required to authenticate your account, fulfill orders, and provide support.`,
    ],
    bullets: [
      "Account details from Google Sign-In, including your name and email address.",
      "Checkout and delivery details you submit: full name, email address, phone number, street address, and city.",
      "Order history and selected product variants (frame style, color, and quantity).",
      "Browser storage data used to preserve your shopping cart, wishlist, and active session.",
      "Basic storefront analytics (such as Meta Pixel page view, add-to-cart, and checkout events) to measure store performance.",
    ],
  },
  {
    title: "How We Use Your Information",
    bullets: [
      "To confirm, process, pack, and deliver your eyewear orders accurately.",
      "To contact you by phone, WhatsApp, or email regarding order confirmation, dispatch updates, or delivery coordination.",
      "To keep your cart, wishlist, and order history available across visits.",
      "To prevent fraudulent activity and maintain platform reliability.",
    ],
  },
  {
    title: "Cookies, Local Storage & Sessions",
    paragraphs: [
      "We use secure authentication cookies to verify logged-in sessions and local browser storage so your cart and wishlist items remain saved between page refreshes. You may clear browser cookies or local storage at any time through your browser settings.",
    ],
  },
  {
    title: "Data Sharing & Third Parties",
    paragraphs: [
      "JOptics never sells or rents your personal information to third parties. Information is shared strictly when necessary to operate the service:",
    ],
    bullets: [
      "Courier and logistics partners to deliver your order to your provided address and contact number.",
      "Google Authentication services for secure account sign-in.",
      "Analytics providers (such as Meta Pixel) strictly in accordance with standard web measurement practices.",
    ],
  },
  {
    title: "Data Security & Retention",
    paragraphs: [
      "We apply industry-standard safeguards, encrypted HTTPS transport, and restricted administrative access to protect your personal details. Order records are retained only as long as necessary to fulfill deliveries, resolve warranty or exchange requests, and meet legal obligations.",
    ],
  },
  {
    title: "Your Rights & Choices",
    bullets: [
      "Request access to or a copy of the personal data associated with your account or orders.",
      "Request correction of inaccurate contact or delivery details.",
      "Request deletion of your account data where retention is no longer legally required.",
      `Contact us at ${siteInfo.email} or ${siteInfo.phoneDisplay} for any privacy-related request.`,
    ],
  },
  {
    title: "Updates to This Policy",
    paragraphs: [
      "We may update this Privacy Policy periodically to reflect operational, legal, or service improvements. Any updates take effect when published on this page with a revised update date.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <InfoPageShell
      eyebrow="Legal & Privacy"
      title="Privacy Policy"
      subtitle="Your trust matters to us. This policy explains what data JOptics collects, why we collect it, and how we protect your privacy."
      lastUpdated={siteInfo.lastUpdated}
      sections={sections}
    />
  );
}

