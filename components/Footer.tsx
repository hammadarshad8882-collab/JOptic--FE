import Link from "next/link";
import { FiMapPin, FiPhone, FiMail, FiClock, FiArrowUpRight } from "react-icons/fi";
import { siteInfo } from "@/data/siteInfo";

const infoLinks = [
  { href: "/about", label: "About Us" },
  { href: "/info", label: "Service Info" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
];

const shopLinks = [
  { href: "/", label: "Collection" },
  { href: "/wishlist", label: "Wishlist" },
  { href: "/cart", label: "Cart" },
  { href: "/order", label: "My Orders" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#080808] text-white border-t border-[#1c1c1c] mt-10">
      <div className="max-w-lg mx-auto px-4 py-8">
        {/* Brand Logo & Tagline */}
        <div className="pb-6 border-b border-[#1c1c1c]">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 group"
            aria-label="JOptics Home"
          >
            <span className="w-8 h-8 rounded-lg bg-[#161616] border border-[#2a2a2a] flex items-center justify-center">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-white"
              >
                <circle cx="6.5" cy="12" r="4" />
                <circle cx="17.5" cy="12" r="4" />
                <path d="M10.5 12h3" />
                <path d="M2.5 12H1" />
                <path d="M23 12h-1.5" />
              </svg>
            </span>
            <span className="font-['Fraunces'] text-xl font-semibold tracking-tight leading-none text-white">
              J<span className="text-[#888]">Optics</span>
            </span>
          </Link>
          <p className="text-[#9ca3af] text-xs mt-2.5 leading-relaxed max-w-sm">
            {siteInfo.tagline} Curated eyewear crafted for clarity, comfort,
            and everyday protection.
          </p>
        </div>

        {/* Contact Details: Address & Phone */}
        <div className="py-6 border-b border-[#1c1c1c] space-y-3">
          <p className="text-[#888] text-[10px] tracking-[0.25em] uppercase font-medium">
            Store &amp; Contact
          </p>

          <div className="flex items-start gap-2.5 text-xs text-[#d1d5db]">
            <FiMapPin size={15} className="text-[#888] shrink-0 mt-0.5" />
            <span className="leading-relaxed">{siteInfo.address}</span>
          </div>

          <div className="flex items-center gap-2.5 text-xs">
            <FiPhone size={15} className="text-[#888] shrink-0" />
            <a
              href={siteInfo.phoneHref}
              className="text-[#e5e7eb] hover:text-white transition-colors font-medium"
            >
              {siteInfo.phoneDisplay}
            </a>
          </div>

          <div className="flex items-center gap-2.5 text-xs">
            <FiMail size={15} className="text-[#888] shrink-0" />
            <a
              href={`mailto:${siteInfo.email}`}
              className="text-[#d1d5db] hover:text-white transition-colors"
            >
              {siteInfo.email}
            </a>
          </div>

          <div className="flex items-center gap-2.5 text-xs text-[#9ca3af]">
            <FiClock size={15} className="text-[#888] shrink-0" />
            <span>{siteInfo.hours}</span>
          </div>
        </div>

        {/* Navigation & Legal Links */}
        <div className="py-6 border-b border-[#1c1c1c] grid grid-cols-2 gap-6">
          <div>
            <p className="text-[#888] text-[10px] tracking-[0.25em] uppercase font-medium mb-3">
              Information
            </p>
            <ul className="space-y-2.5">
              {infoLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 text-xs text-[#d1d5db] hover:text-white transition-colors"
                  >
                    <span>{link.label}</span>
                    <FiArrowUpRight size={11} className="text-[#6b7280]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[#888] text-[10px] tracking-[0.25em] uppercase font-medium mb-3">
              Shop
            </p>
            <ul className="space-y-2.5">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 text-xs text-[#d1d5db] hover:text-white transition-colors"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px] text-[#6b7280]">
          <p>
            &copy; {year} {siteInfo.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <Link
              href="/privacy-policy"
              className="hover:text-[#d1d5db] transition-colors"
            >
              Privacy
            </Link>
            <span>&middot;</span>
            <Link
              href="/terms-and-conditions"
              className="hover:text-[#d1d5db] transition-colors"
            >
              Terms
            </Link>
            <span>&middot;</span>
            <Link
              href="/info"
              className="hover:text-[#d1d5db] transition-colors"
            >
              Service Info
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

