"use client";

import React from "react";
import { motion, useDragControls } from "framer-motion";
import { X } from "lucide-react";
import type { WindowId } from "@/data/portfolio";

interface RetroWindowProps {
  id: WindowId;
  title: string;
  zIndex: number;
  offsetIndex: number;
  onFocus: (id: WindowId) => void;
  onClose: (id: WindowId) => void;
  children: React.ReactNode;
}

export function RetroWindow({
  id,
  title,
  zIndex,
  offsetIndex,
  onFocus,
  onClose,
  children,
}: RetroWindowProps) {
  const dragControls = useDragControls();

  // Slight cascade offset on desktop when multiple windows are open simultaneously
  const cascade = (offsetIndex % 4) * 14;

  return (
    <motion.div
      drag
      dragControls={dragControls}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0.05}
      initial={{ opacity: 0, scale: 0.92, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: 12 }}
      transition={{ type: "spring", stiffness: 360, damping: 28 }}
      onPointerDown={() => onFocus(id)}
      style={{
        zIndex,
        "--window-cascade": `${cascade}px`,
      } as React.CSSProperties}
      className="pointer-events-auto w-[92vw] max-w-[660px] sm:translate-x-[var(--window-cascade)] sm:translate-y-[var(--window-cascade)] rounded-xl border-2 border-[#2D2D2A] bg-[#FAF7EC] shadow-[6px_6px_0px_rgba(45,45,42,0.18)] overflow-hidden flex flex-col max-h-[70vh] sm:max-h-[72vh]"
      role="dialog"
      aria-label={title}
    >
      {/* Window Title Bar (Draggable on desktop) */}
      <div
        onPointerDown={(e) => {
          onFocus(id);
          dragControls.start(e);
        }}
        className="bg-[#6D734E] border-b-2 border-[#2D2D2A] px-4 py-2.5 flex items-center justify-between cursor-grab active:cursor-grabbing select-none shrink-0"
      >
        <span className="font-mono text-sm sm:text-base font-medium text-[#FAF7EC] tracking-wide truncate pr-3">
          {title}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose(id);
          }}
          aria-label={`Close ${title}`}
          className="w-7 h-7 rounded-md bg-[#E86D6D] hover:bg-[#dc5b5b] border-[1.8px] border-[#2D2D2A] flex items-center justify-center text-[#FAF7EC] transition-transform active:scale-95 shadow-[1px_1px_0px_#2D2D2A] cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" strokeWidth={2.8} />
        </button>
      </div>

      {/* Scrollable Window Body */}
      <div className="retro-scroll overflow-y-auto px-5 py-6 sm:px-8 sm:py-7 flex-1">
        {children}
      </div>
    </motion.div>
  );
}
