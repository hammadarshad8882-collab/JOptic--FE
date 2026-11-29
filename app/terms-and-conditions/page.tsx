import type { Metadata } from "next";
import InfoPageShell, { type InfoSection } from "@/components/InfoPageShell";
import { siteInfo } from "@/data/siteInfo";

export const metadata: Metadata = {
  title: `Terms & Conditions — ${siteInfo.brandName}`,
  description:
    "Service terms, ordering conditions, pricing, delivery, returns, and customer responsibilities at JOptics.",
};

const sections: InfoSection[] = [
  {
    title: "Acceptance of Terms",
    paragraphs: [
      `By accessing or placing an order through ${siteInfo.brandName}, you agree to be bound by these Terms & Conditions and our Privacy Policy. If you do not agree with any part of these terms, please refrain from using the storefront.`,
    ],
  },
  {
    title: "Products, Colors & Availability",
    paragraphs: [
      "We make every effort to display frame shapes, finishes, and color variants accurately. Slight variations in color tone may occur due to screen calibration or studio lighting.",
    ],
    bullets: [
      "All items are subject to stock availability at the time an order is confirmed.",
      "Items marked as Out of Stock cannot be purchased until restocked.",
      "We reserve the right to update product specifications, pricing, or availability without prior notice.",
    ],
  },
  {
    title: "Pricing & Currency",
    paragraphs: [
      "All listed prices are in Pakistani Rupees (PKR). Applicable shipping charges and the final order total are displayed clearly on the cart and checkout screens before you submit your order.",
    ],
  },
  {
    title: "Orders, Confirmation & Cancellations",
    bullets: [
      "Submitting an order at checkout creates a pending order request in your account.",
      "Orders progress through clear status stages: Pending, Confirmed, Shipped, Delivered, or Cancelled.",
      "We may verify delivery details by phone or WhatsApp before dispatching high-value or incomplete orders.",
      "Cancellation requests must be made promptly before the order status moves to Shipped.",
    ],
  },
  {
    title: "Shipping & Delivery",
    paragraphs: [
      "Orders are dispatched to the street address, city, and contact number provided during checkout. Customers are responsible for ensuring accurate delivery details and remaining reachable on the provided phone number during delivery attempts.",
    ],
  },
  {
    title: "Returns & Exchanges",
    bullets: [
      "Eligible items may be requested for return or exchange within 7 days of delivery if unworn, undamaged, and accompanied by original packaging.",
      "If you receive a damaged, defective, or incorrect frame, contact customer care within 48 hours of delivery with order details so we can arrange a prompt resolution.",
      "Items damaged due to misuse, improper storage, or unauthorized modifications are not eligible for return.",
    ],
  },
  {
    title: "Account & Acceptable Use",
    paragraphs: [
      "You agree to provide truthful contact and shipping information when signing in or placing orders, and not to misuse the platform, attempt unauthorized access to admin routes, or interfere with storefront operations.",
    ],
  },
  {
    title: "Intellectual Property & Liability",
    paragraphs: [
      `All branding, visual assets, product descriptions, and site content belong to ${siteInfo.brandName} or its licensors and may not be reproduced commercially without permission. To the fullest extent permitted by law, JOptics is not liable for indirect or incidental damages arising from delayed courier transit or misuse of eyewear.`,
    ],
  },
  {
    title: "Governing Law",
    paragraphs: [
      "These Terms & Conditions are governed by and construed in accordance with the laws of Pakistan. Any disputes shall be subject to the competent courts in Lahore, Pakistan.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <InfoPageShell
      eyebrow="Service Agreement"
      title="Terms & Conditions"
      subtitle="Clear, fair service terms covering orders, pricing, delivery, returns, and storefront usage at JOptics."
      lastUpdated={siteInfo.lastUpdated}
      sections={sections}
    />
  );
}

