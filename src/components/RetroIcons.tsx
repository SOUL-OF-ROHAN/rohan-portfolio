"use client";

import React from "react";
import {
  GitBranch,
  FlaskConical,
  Globe,
  ShieldCheck,
  Terminal,
  Sparkles,
  Database,
  Mail,
  FileText,
} from "lucide-react";

export function GitHubIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.337 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.024 2.75-1.024.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function ProfileAppIcon({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="4"
        y="4"
        width="64"
        height="64"
        rx="14"
        fill="#6D734E"
        stroke="#2D2D2A"
        strokeWidth="2.5"
      />
      <rect
        x="8.5"
        y="8.5"
        width="55"
        height="55"
        rx="10.5"
        stroke="#2D2D2A"
        strokeWidth="1.5"
        strokeOpacity="0.65"
      />
      <text
        x="36"
        y="50"
        textAnchor="middle"
        fill="#FAF7EC"
        fontSize="44"
        fontWeight="800"
        fontFamily="var(--font-sans), sans-serif"
      >
        r
      </text>
    </svg>
  );
}

export function FolderIcon({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 76 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Back folder tab */}
      <path
        d="M8 10C8 7.79086 9.79086 6 12 6H29.5C31.1 6 32.5 6.8 33.3 8.1L36 12H64C66.2091 12 68 13.7909 68 16V52C68 54.2091 66.2091 56 64 56H12C9.79086 56 8 54.2091 8 52V10Z"
        fill="#F5E56B"
        stroke="#2D2D2A"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Front tilted flap */}
      <path
        d="M6.5 22C6.5 19.7909 8.29086 18 10.5 18H69.5C71.7091 18 73.3 19.9 72.9 22.1L67.6 53.1C67.3 54.8 65.8 56 64.1 56H11.5C9.29086 56 7.5 54.2091 7.5 52L6.5 22Z"
        fill="#FAF193"
        stroke="#2D2D2A"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Blue label sticker on folder */}
      <rect
        x="14"
        y="25"
        width="20"
        height="9"
        rx="1.5"
        fill="#7EB7E8"
        stroke="#2D2D2A"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function LinkedInDockSvg() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="13"
        fill="#4E90C4"
        stroke="#2D2D2A"
        strokeWidth="2.5"
      />
      <rect
        x="7.5"
        y="7.5"
        width="49"
        height="49"
        rx="9.5"
        stroke="#2D2D2A"
        strokeWidth="1.4"
        strokeOpacity="0.65"
      />
      <text
        x="32"
        y="43"
        textAnchor="middle"
        fill="#FAF7EC"
        fontSize="31"
        fontWeight="800"
        fontFamily="var(--font-sans), sans-serif"
      >
        in
      </text>
    </svg>
  );
}

export function GitHubDockSvg() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="13"
        fill="#3F434A"
        stroke="#2D2D2A"
        strokeWidth="2.5"
      />
      <rect
        x="7.5"
        y="7.5"
        width="49"
        height="49"
        rx="9.5"
        stroke="#2D2D2A"
        strokeWidth="1.4"
        strokeOpacity="0.7"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M32 14C21.5 14 13 22.5 13 33C13 41.4 18.45 48.52 26 51.03C26.95 51.2 27.3 50.62 27.3 50.12C27.3 49.67 27.28 48.18 27.28 46.6C22 47.74 20.88 44.36 20.88 44.36C20.02 42.17 18.77 41.58 18.77 41.58C17.05 40.4 18.9 40.43 18.9 40.43C20.8 40.56 21.81 42.39 21.81 42.39C23.5 45.28 26.24 44.45 27.33 43.96C27.5 42.73 27.99 41.9 28.53 41.43C24.3 40.95 19.86 39.32 19.86 32.03C19.86 29.95 20.6 28.25 21.82 26.92C21.62 26.44 20.97 24.5 22.01 21.87C22.01 21.87 23.61 21.36 27.25 23.82C28.77 23.4 30.4 23.19 32.02 23.18C33.64 23.19 35.27 23.4 36.79 23.82C40.43 21.36 42.02 21.87 42.02 21.87C43.07 24.5 42.41 26.44 42.22 26.92C43.44 28.25 44.18 29.95 44.18 32.03C44.18 39.34 39.72 40.94 35.48 41.41C36.16 42 36.76 43.16 36.76 44.94C36.76 47.49 36.74 49.55 36.74 50.12C36.74 50.63 37.08 51.22 38.05 51.03C45.55 48.51 51 41.4 51 33C51 22.5 42.5 14 32 14Z"
        fill="#FAF7EC"
      />
    </svg>
  );
}

export function WorksDockSvg() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="13"
        fill="#1E62D0"
        stroke="#2D2D2A"
        strokeWidth="2.5"
      />
      <rect
        x="7.5"
        y="7.5"
        width="49"
        height="49"
        rx="9.5"
        stroke="#2D2D2A"
        strokeWidth="1.4"
        strokeOpacity="0.65"
      />
      <text
        x="32"
        y="40"
        textAnchor="middle"
        fill="#FAF7EC"
        fontSize="22"
        fontWeight="800"
        fontFamily="var(--font-mono), monospace"
      >
        {"</>"}
      </text>
    </svg>
  );
}

export function ContactDockSvg() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="13"
        fill="#F083B3"
        stroke="#2D2D2A"
        strokeWidth="2.5"
      />
      <rect
        x="7.5"
        y="7.5"
        width="49"
        height="49"
        rx="9.5"
        stroke="#2D2D2A"
        strokeWidth="1.4"
        strokeOpacity="0.65"
      />
      <circle cx="32" cy="32" r="14" stroke="#2D2D2A" strokeWidth="2.2" />
      <path d="M18 32H46" stroke="#2D2D2A" strokeWidth="1.8" />
      <ellipse cx="32" cy="32" rx="7" ry="14" stroke="#2D2D2A" strokeWidth="1.8" />
    </svg>
  );
}

export function ToolTileIcon({ name }: { name: string }) {
  const iconProps = { className: "w-6 h-6 text-[#FAF7EC]", strokeWidth: 2 };
  const map: Record<string, { bg: string; icon: React.ReactNode }> = {
    Git: { bg: "#DF5B3C", icon: <GitBranch {...iconProps} /> },
    GitHub: { bg: "#3F434A", icon: <GitHubIcon className="w-6 h-6 text-[#FAF7EC]" /> },
    Vitest: { bg: "#6F9B24", icon: <FlaskConical {...iconProps} /> },
    Playwright: { bg: "#2E9E47", icon: <Globe {...iconProps} /> },
    Zod: { bg: "#3B62D6", icon: <ShieldCheck {...iconProps} /> },
    "Next.js": { bg: "#2D2D2A", icon: <Terminal {...iconProps} /> },
    "Gemini API": { bg: "#4C8BE8", icon: <Sparkles {...iconProps} /> },
    Supabase: { bg: "#35A978", icon: <Database {...iconProps} /> },
    Mail: { bg: "#E8842C", icon: <Mail {...iconProps} /> },
    Resume: { bg: "#6D734E", icon: <FileText {...iconProps} /> },
  };
  const item = map[name] || { bg: "#6D734E", icon: <Terminal {...iconProps} /> };

  return (
    <div
      className="w-12 h-12 rounded-xl border-2 border-[#2D2D2A] flex items-center justify-center shadow-[2px_2px_0px_#2D2D2A] transition-transform group-hover:-translate-y-0.5"
      style={{ backgroundColor: item.bg }}
    >
      {item.icon}
    </div>
  );
}
