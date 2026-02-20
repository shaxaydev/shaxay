import { motion } from "framer-motion";
import { useMemo } from "react";
import type { CSSProperties } from "react";

import { LOADER_BLOCKS } from "../config";
import { getCopy } from "../i18n";
import type { Locale, ThemeName } from "../types";

type BootScreenProps = {
  theme: ThemeName;
  locale: Locale | null;
  bootProgress: number;
  bootStatus: string;
  onSelectLocale: (locale: Locale) => void;
};

type GhostLine = {
  text: string;
  top: string;
  left: string;
  size: string;
  delay: string;
  duration: string;
};

export function BootScreen({
  theme,
  locale,
  bootProgress,
  bootStatus,
  onSelectLocale,
}: BootScreenProps) {
  const copy = getCopy(locale);

  const ghostLines = useMemo<GhostLine[]>(
    () => [
      { text: "KERNEL_LINK", top: "12%", left: "8%", size: "1.05rem", delay: "0.1s", duration: "5.6s" },
      { text: "AUTH_LAYER", top: "20%", left: "74%", size: "0.95rem", delay: "0.4s", duration: "6.1s" },
      { text: "MEMORY_MAP", top: "33%", left: "16%", size: "1.2rem", delay: "0.2s", duration: "5.2s" },
      { text: "LOCALE_PACK", top: "38%", left: "80%", size: "0.9rem", delay: "0.7s", duration: "6.4s" },
      { text: "IO_BUS_READY", top: "56%", left: "9%", size: "1rem", delay: "0.3s", duration: "5.8s" },
      { text: "HANDSHAKE", top: "66%", left: "76%", size: "1.35rem", delay: "0.5s", duration: "6.8s" },
      { text: "SECURE_PIPE", top: "80%", left: "18%", size: "0.92rem", delay: "0.9s", duration: "6.2s" },
      { text: "TERMINAL_CORE", top: "84%", left: "70%", size: "1.08rem", delay: "0.15s", duration: "5.9s" },
    ],
    [],
  );

  return (
    <div className="terminal-shell flex min-h-screen items-center justify-center p-4" data-theme={theme}>
      <div className="boot-ghost-layer" aria-hidden>
        <span className="boot-ghost-brand glitch-text" data-text="SHAXAY">
          SHAXAY
        </span>
        {ghostLines.map((line) => (
          <span
            key={`${line.text}-${line.top}-${line.left}`}
            className="boot-ghost-line"
            data-text={line.text}
            style={
              {
                top: line.top,
                left: line.left,
                fontSize: line.size,
                animationDelay: line.delay,
                ["--ghost-duration" as string]: line.duration,
              } as CSSProperties
            }
          >
            {line.text}
          </span>
        ))}
      </div>
      <motion.div
        className="boot-screen-panel w-full max-w-[560px]"
        initial={{ opacity: 0, y: 14, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      >
        {locale === null ? (
          <>
            <p className="boot-kicker">{copy.boot.access}</p>
            <p className="boot-line glitch-text" data-text={copy.boot.selectLocale}>
              {copy.boot.selectLocale}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                className="terminal-chip text-left text-2xl sm:text-3xl"
                onClick={() => onSelectLocale("ru")}
              >
                [1] RU
              </button>
              <button
                type="button"
                className="terminal-chip text-left text-2xl sm:text-3xl"
                onClick={() => onSelectLocale("en")}
              >
                [2] EN
              </button>
            </div>
            <p className="boot-hint">{copy.boot.press}</p>
          </>
        ) : (
          <>
            <p className="boot-kicker">{copy.boot.sequence}</p>
            <p className="boot-line glitch-text" data-text={copy.boot.loadingModule}>
              {copy.boot.loadingModule}
            </p>
            <p className="mt-1 text-[color:var(--terminal-dim)] text-xl sm:text-2xl">{bootStatus}</p>
            <p className="mb-2 text-[color:var(--omz-yellow)] text-xl sm:text-2xl">
              {copy.boot.systemLabel} [{bootProgress}%]
            </p>
            <div className="terminal-loader">
              {Array.from({ length: LOADER_BLOCKS }).map((_, index) => (
                <span
                  key={`boot-loader-${index}`}
                  className={
                    index < Math.round((bootProgress / 100) * LOADER_BLOCKS)
                      ? "loader-cell is-filled"
                      : "loader-cell"
                  }
                />
              ))}
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
