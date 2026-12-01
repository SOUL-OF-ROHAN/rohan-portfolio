"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download } from "lucide-react";
import { PORTFOLIO_DATA, type WindowId } from "@/data/portfolio";
import {
  ProfileAppIcon,
  FolderIcon,
  LinkedInDockSvg,
  GitHubDockSvg,
  WorksDockSvg,
  ContactDockSvg,
} from "@/components/RetroIcons";
import { RetroWindow } from "@/components/RetroWindow";
import { ProfileWindow } from "@/components/windows/ProfileWindow";
import { WorksWindow } from "@/components/windows/WorksWindow";
import { ResumeWindow } from "@/components/windows/ResumeWindow";
import { ContactWindow } from "@/components/windows/ContactWindow";

const WINDOW_TITLES: Record<WindowId, string> = {
  profile: "C:\\ROHAN\\profile",
  works: "C:\\ROHAN\\works",
  contact: "C:\\ROHAN\\contact",
  resume: "C:\\ROHAN\\resume",
};

export function PortfolioDesktop() {
  const [openWindows, setOpenWindows] = useState<WindowId[]>(["profile"]);

  const focusOrOpenWindow = (id: WindowId) => {
    setOpenWindows((prev) => {
      const filtered = prev.filter((item) => item !== id);
      return [...filtered, id];
    });
  };

  const closeWindow = (id: WindowId) => {
    setOpenWindows((prev) => prev.filter((item) => item !== id));
  };

  const activeWindow = openWindows[openWindows.length - 1] ?? null;

  return (
    <div className="relative min-h-screen w-full bg-graph-paper flex flex-col justify-between overflow-hidden select-none">
      {/* Subtle Top OS Navigation Bar */}
      <header className="relative z-40 min-h-10 bg-[#F6F3E7]/90 backdrop-blur-sm border-b border-[#CFC9B2] px-3 sm:px-6 py-1.5 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setOpenWindows([])}
          className="hidden sm:inline-block font-mono text-xs sm:text-sm font-bold text-[#6D734E] hover:text-[#E8842C] transition-colors cursor-pointer shrink-0"
          title="Show clean desktop"
        >
          ROHAN_OS.v1
        </button>

        <nav
          aria-label="Portfolio sections"
          className="w-full sm:w-auto flex items-center justify-center sm:justify-start gap-1 sm:gap-2 overflow-x-auto no-scrollbar"
        >
          {(
            [
              { label: "Home", action: () => setOpenWindows([]), active: openWindows.length === 0 },
              { label: "About", action: () => focusOrOpenWindow("profile"), active: activeWindow === "profile" },
              { label: "Works", action: () => focusOrOpenWindow("works"), active: activeWindow === "works" },
              { label: "Education", action: () => focusOrOpenWindow("resume"), active: activeWindow === "resume" },
              { label: "Contact", action: () => focusOrOpenWindow("contact"), active: activeWindow === "contact" },
            ] as const
          ).map((nav) => (
            <button
              key={nav.label}
              type="button"
              onClick={nav.action}
              className={`px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                nav.active
                  ? "bg-[#6D734E] text-[#FAF7EC]"
                  : "text-[#4A4A44] hover:bg-[#E7E2CE]"
              }`}
            >
              {nav.label}
            </button>
          ))}
        </nav>

        <a
          href="/Rohan_Yadav_Resume.pdf"
          download="Rohan_Yadav_Resume.pdf"
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8842C] hover:bg-[#d67521] text-[#FAF7EC] text-[11px] font-bold border border-[#2D2D2A] shadow-[1px_1px_0px_#2D2D2A] shrink-0"
        >
          <Download className="w-3 h-3" />
          Resume
        </a>
      </header>

      {/* Main Desktop Workspace */}
      <main className="relative flex-1 flex flex-col md:flex-row items-center justify-center px-4 py-4 sm:px-10">
        {/* Giant Background PORTFOLIO Wordmark matching Image 1 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center"
        >
          <span
            className="font-light tracking-[0.14em] text-[#747A53] text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] leading-none"
            style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: 200 }}
          >
            PORTFOLIO
          </span>
          <p className="mt-4 font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#747A53]/85">
            {PORTFOLIO_DATA.personal.fullName} • {PORTFOLIO_DATA.personal.profession}
          </p>
        </div>

        {/* Mobile Desktop Icons Bar */}
        <div className="relative z-20 flex md:hidden items-center justify-center gap-5 mb-4 flex-wrap">
          <DesktopIconButton
            label="profile"
            active={activeWindow === "profile"}
            onClick={() => focusOrOpenWindow("profile")}
            icon={<ProfileAppIcon className="w-12 h-12" />}
          />
          <DesktopIconButton
            label="works"
            active={activeWindow === "works"}
            onClick={() => focusOrOpenWindow("works")}
            icon={<FolderIcon className="w-12 h-12" />}
          />
          <DesktopIconButton
            label="contact"
            active={activeWindow === "contact"}
            onClick={() => focusOrOpenWindow("contact")}
            icon={<FolderIcon className="w-12 h-12" />}
          />
          <DesktopIconButton
            label="resume"
            active={activeWindow === "resume"}
            onClick={() => focusOrOpenWindow("resume")}
            icon={<FolderIcon className="w-12 h-12" />}
          />
        </div>

        {/* Left Desktop Icons Column (Desktop view matching Image 1) */}
        <div className="hidden md:flex flex-col gap-10 absolute left-8 lg:left-14 top-12 z-20">
          <DesktopIconButton
            label="profile"
            active={activeWindow === "profile"}
            onClick={() => focusOrOpenWindow("profile")}
            icon={<ProfileAppIcon className="w-16 h-16" />}
          />
          <DesktopIconButton
            label="works"
            active={activeWindow === "works"}
            onClick={() => focusOrOpenWindow("works")}
            icon={<FolderIcon className="w-16 h-16" />}
          />
        </div>

        {/* Right Desktop Icons Column (Desktop view matching Image 1) */}
        <div className="hidden md:flex flex-col gap-10 absolute right-8 lg:right-14 bottom-16 z-20">
          <DesktopIconButton
            label="contact"
            active={activeWindow === "contact"}
            onClick={() => focusOrOpenWindow("contact")}
            icon={<FolderIcon className="w-16 h-16" />}
          />
          <DesktopIconButton
            label="resume"
            active={activeWindow === "resume"}
            onClick={() => focusOrOpenWindow("resume")}
            icon={<FolderIcon className="w-16 h-16" />}
          />
        </div>

        {/* Floating Retro OS Windows */}
        <div className="pointer-events-none relative z-30 flex items-center justify-center w-full">
          <AnimatePresence>
            {openWindows.map((winId, idx) => (
              <div
                key={winId}
                className={idx === openWindows.length - 1 ? "relative" : "absolute"}
                style={{ zIndex: 30 + idx }}
              >
                <RetroWindow
                  id={winId}
                  title={WINDOW_TITLES[winId]}
                  zIndex={30 + idx}
                  offsetIndex={idx}
                  onFocus={focusOrOpenWindow}
                  onClose={closeWindow}
                >
                  {winId === "profile" && (
                    <ProfileWindow onOpenWindow={focusOrOpenWindow} />
                  )}
                  {winId === "works" && <WorksWindow />}
                  {winId === "resume" && <ResumeWindow />}
                  {winId === "contact" && <ContactWindow />}
                </RetroWindow>
              </div>
            ))}
          </AnimatePresence>
        </div>
      </main>

      {/* Bottom Olive Dock Bar matching Image 1 */}
      <footer className="relative z-40 h-20 sm:h-22 bg-[#727853] border-t-2 border-[#2D2D2A] flex items-center justify-center px-4">
        <div className="flex items-center gap-5 sm:gap-7">
          <motion.a
            whileHover={{ y: -4, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={PORTFOLIO_DATA.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            title="LinkedIn — Rohan Yadav"
            className="w-13 h-13 sm:w-14 sm:h-14 block cursor-pointer"
          >
            <LinkedInDockSvg />
          </motion.a>

          <motion.a
            whileHover={{ y: -4, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={PORTFOLIO_DATA.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            title="GitHub — rohanyadav0309-ctrl"
            className="w-13 h-13 sm:w-14 sm:h-14 block cursor-pointer"
          >
            <GitHubDockSvg />
          </motion.a>

          <motion.button
            type="button"
            whileHover={{ y: -4, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => focusOrOpenWindow("works")}
            aria-label="Open Works and CareerVector AI"
            title="Works & CareerVector AI"
            className="w-13 h-13 sm:w-14 sm:h-14 block cursor-pointer"
          >
            <WorksDockSvg />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -4, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => focusOrOpenWindow("contact")}
            aria-label="Open Contact Window"
            title="Contact Rohan Yadav"
            className="w-13 h-13 sm:w-14 sm:h-14 block cursor-pointer"
          >
            <ContactDockSvg />
          </motion.button>
        </div>
      </footer>
    </div>
  );
}

function DesktopIconButton({
  label,
  icon,
  active,
  onClick,
}: {
  label: string;
  icon: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -2, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`group flex flex-col items-center gap-1.5 px-2.5 py-2 rounded-xl transition-colors cursor-pointer ${
        active ? "bg-[#6D734E]/15 ring-1 ring-[#6D734E]/40" : "hover:bg-[#6D734E]/10"
      }`}
    >
      {icon}
      <span className="text-xs sm:text-sm font-bold text-[#2D2D2A] tracking-tight">
        {label}
      </span>
    </motion.button>
  );
}
