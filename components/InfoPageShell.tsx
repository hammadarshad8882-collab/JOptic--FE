import Link from "next/link";
import { FiArrowLeft, FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import { siteInfo } from "@/data/siteInfo";

export interface InfoSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

interface InfoPageShellProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  lastUpdated?: string;
  sections?: InfoSection[];
  children?: React.ReactNode;
}

const relatedLinks = [
  { href: "/about", label: "About Us" },
  { href: "/info", label: "Service Info" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
];

export default function InfoPageShell({
  eyebrow,
  title,
  subtitle,
  lastUpdated,
  sections,
  children,
}: InfoPageShellProps) {
  return (
    <div className="max-w-lg mx-auto px-4 pt-5 pb-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4b5563] hover:text-[#111827] transition-colors mb-4"
      >
        <FiArrowLeft size={14} />
        <span>Back to Collection</span>
      </Link>

      {/* Page Header */}
      <div className="bg-[#ffffff] border border-[#e5e7eb] rounded-2xl p-5 mb-4 shadow-sm">
        <p className="text-[#4b5563] text-[10px] tracking-[0.28em] uppercase font-medium">
          {eyebrow}
        </p>
        <h1 className="font-['Fraunces'] text-2xl font-semibold text-[#111827] mt-1.5 leading-snug">
          {title}
        </h1>
        <p className="text-[#374151] text-sm mt-2 leading-relaxed">{subtitle}</p>
        {lastUpdated && (
          <p className="text-[#6b7280] text-[11px] mt-3 pt-3 border-t border-[#e5e7eb]">
            Last updated: {lastUpdated}
          </p>
        )}
      </div>

      {/* Custom body (for About / Service Info highlight cards) */}
      {children}

      {/* Structured Service-Standard Sections */}
      {sections && sections.length > 0 && (
        <div className="space-y-3">
          {sections.map((section, idx) => (
            <section
              key={section.title}
              className="bg-[#ffffff] border border-[#e5e7eb] rounded-2xl p-5 shadow-sm"
            >
              <h2 className="text-sm font-semibold text-[#111827] mb-2">
                {idx + 1}. {section.title}
              </h2>

              {section.paragraphs?.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className="text-xs text-[#374151] leading-relaxed mt-2 first:mt-0"
                >
                  {para}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-2.5 space-y-1.5">
                  {section.bullets.map((item, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2 text-xs text-[#374151] leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#111827] mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      )}

      {/* Store Contact Card */}
      <div className="bg-[#ffffff] border border-[#e5e7eb] rounded-2xl p-5 mt-4 shadow-sm">
        <p className="text-[#374151] text-[10px] tracking-[0.25em] uppercase font-medium mb-3">
          Customer Care &amp; Store Desk
        </p>
        <div className="space-y-2.5 text-xs text-[#374151]">
          <div className="flex items-start gap-2.5">
            <FiMapPin size={15} className="text-[#111827] shrink-0 mt-0.5" />
            <span>{siteInfo.address}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <FiPhone size={15} className="text-[#111827] shrink-0" />
            <a
              href={siteInfo.phoneHref}
              className="text-[#111827] font-medium hover:underline"
            >
              {siteInfo.phoneDisplay}
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <FiMail size={15} className="text-[#111827] shrink-0" />
            <a
              href={`mailto:${siteInfo.email}`}
              className="text-[#111827] font-medium hover:underline"
            >
              {siteInfo.email}
            </a>
          </div>
        </div>

        {/* Cross-links to other info pages */}
        <div className="mt-4 pt-4 border-t border-[#e5e7eb] flex flex-wrap gap-2">
          {relatedLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-full text-[11px] font-medium border border-[#d1d5db] text-[#374151] hover:border-[#111827] hover:text-[#111827] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

