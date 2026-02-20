import { motion } from "framer-motion";

import type { ThemeName } from "../types";

type Locale = "ru" | "en";

type LanguageGateProps = {
  isOpen: boolean;
  theme: ThemeName;
  onSelect: (locale: Locale) => void;
};

export function LanguageGate({ isOpen, theme, onSelect }: LanguageGateProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <motion.div
      className="language-gate fixed inset-0 z-50 flex items-center justify-center px-4"
      data-theme={theme}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
    >
      <motion.div
        className="language-gate-panel w-full max-w-[520px]"
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="language-gate-kicker">BOOT ACCESS</p>
        <p className="language-gate-line">select locale:</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button type="button" className="terminal-chip text-left text-2xl sm:text-3xl" onClick={() => onSelect("ru")}>
            [1] RU
          </button>
          <button type="button" className="terminal-chip text-left text-2xl sm:text-3xl" onClick={() => onSelect("en")}>
            [2] EN
          </button>
        </div>
        <p className="language-gate-hint">press 1 or 2</p>
      </motion.div>
    </motion.div>
  );
}
