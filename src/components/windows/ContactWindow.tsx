"use client";

import React, { useState } from "react";
import { MapPin, Copy, Check, ExternalLink } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/RetroIcons";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function ContactWindow() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const { personal, links } = PORTFOLIO_DATA;

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div className="py-3 sm:py-5 px-2 sm:px-6 space-y-6">
      <div className="space-y-1.5">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#E8842C]">
          let&apos;s get in touch
        </h2>
        <p className="text-sm text-[#5A5A52]">
          Let&apos;s connect, collaborate, and build something amazing!
        </p>
      </div>

      {/* Contact & Social Rows matching Image 6/8 minimal style */}
      <div className="space-y-3.5 text-sm sm:text-base text-[#3A3A36]">
        <div className="flex items-center gap-3">
          <MapPin className="w-5 h-5 text-[#6D734E] shrink-0" />
          <span className="font-medium">{personal.location}</span>
        </div>

        {/* GitHub */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border-[1.5px] border-[#2D2D2A]/35 bg-[#F4F0E1] px-4 py-2.5">
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 font-medium hover:text-[#E8842C] transition-colors"
          >
            <GitHubIcon className="w-5 h-5 text-[#3F434A]" />
            <span>{links.githubHandle}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-65" />
          </a>
          <button
            type="button"
            onClick={() => handleCopy("github", links.github)}
            className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md border border-[#2D2D2A]/40 bg-[#FAF7EC] hover:bg-[#E8E2CF] cursor-pointer"
          >
            {copiedKey === "github" ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#6D734E]" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy
              </>
            )}
          </button>
        </div>

        {/* LinkedIn */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border-[1.5px] border-[#2D2D2A]/35 bg-[#F4F0E1] px-4 py-2.5">
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 font-medium hover:text-[#E8842C] transition-colors"
          >
            <LinkedInIcon className="w-5 h-5 text-[#4E90C4]" />
            <span>{links.linkedinHandle}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-65" />
          </a>
          <button
            type="button"
            onClick={() => handleCopy("linkedin", links.linkedin)}
            className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md border border-[#2D2D2A]/40 bg-[#FAF7EC] hover:bg-[#E8E2CF] cursor-pointer"
          >
            {copiedKey === "linkedin" ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#6D734E]" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy
              </>
            )}
          </button>
        </div>
      </div>

      {/* Quick Connect CTA */}
      <div className="pt-1 flex flex-wrap gap-3">
        <a
          href={links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#4E90C4] hover:bg-[#417fae] text-[#FAF7EC] text-xs font-bold border-[1.6px] border-[#2D2D2A] shadow-[2px_2px_0px_#2D2D2A]"
        >
          <LinkedInIcon className="w-3.5 h-3.5" />
          Connect on LinkedIn
        </a>
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#3F434A] hover:bg-[#32363c] text-[#FAF7EC] text-xs font-bold border-[1.6px] border-[#2D2D2A] shadow-[2px_2px_0px_#2D2D2A]"
        >
          <GitHubIcon className="w-3.5 h-3.5" />
          Follow on GitHub
        </a>
      </div>
    </div>
  );
}
