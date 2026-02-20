import { AnimatePresence, motion } from "framer-motion";
import type { FormEvent, KeyboardEvent, RefObject } from "react";

import { LOADER_BLOCKS, RENDER_TERMINAL_WINDOW, TAB_ACTIONS } from "../config";
import { getCopy } from "../i18n";
import type { CommandLoad, Locale, TerminalLine, ThemeName } from "../types";
import { TerminalPrompt } from "./TerminalPrompt";

type TerminalConsoleProps = {
  locale: Locale | null;
  theme: ThemeName;
  modalSyncEnabled: boolean;
  bootDone: boolean;
  bootProgress: number;
  isCommandLoading: boolean;
  commandLoad: CommandLoad | null;
  lines: TerminalLine[];
  input: string;
  outputRef: RefObject<HTMLDivElement | null>;
  inputRef: RefObject<HTMLInputElement | null>;
  runCommand: (command: string) => Promise<void>;
  setInput: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onInputKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
};

export function TerminalConsole({
  locale,
  theme,
  modalSyncEnabled,
  bootDone,
  bootProgress,
  isCommandLoading,
  commandLoad,
  lines,
  input,
  outputRef,
  inputRef,
  runCommand,
  setInput,
  onSubmit,
  onInputKeyDown,
}: TerminalConsoleProps) {
  const copy = getCopy(locale);
  const isOverlayVisible = !bootDone || Boolean(commandLoad);
  const progress = commandLoad ? commandLoad.progress : bootProgress;
  const label = commandLoad ? commandLoad.label : copy.console.systemLabel;
  const hiddenLinesCount = Math.max(0, lines.length - RENDER_TERMINAL_WINDOW);
  const visibleLines =
    hiddenLinesCount > 0 ? lines.slice(lines.length - RENDER_TERMINAL_WINDOW) : lines;

  return (
    <motion.main
      className="terminal-frame h-full min-h-0"
      initial={{ opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45 }}
      onClick={() => inputRef.current?.focus()}
    >
      <header className="terminal-header px-4 py-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xl sm:text-2xl">{copy.console.title}</span>
          <span className="text-base sm:text-xl">
            {copy.console.themeLabel}={theme} | {copy.console.modalLabel}=
            {modalSyncEnabled ? copy.console.modalOn : copy.console.modalOff}
          </span>
        </div>
        <nav className="mt-2 flex flex-wrap gap-2">
          {TAB_ACTIONS.map((tab, index) => (
            <button
              key={tab.label}
              type="button"
              className="terminal-chip text-xl sm:text-2xl"
              onClick={() => void runCommand(tab.command)}
              disabled={!bootDone || isCommandLoading}
            >
              {copy.tabs[index] ?? tab.label}
            </button>
          ))}
        </nav>
      </header>

      <div className="relative flex-1 min-h-0">
        <section
          ref={outputRef}
          className={`terminal-output h-full min-h-0 overflow-y-auto overflow-x-hidden p-4 text-2xl transition-opacity sm:text-3xl ${
            isOverlayVisible ? "is-muted" : "opacity-100"
          }`}
        >
          <AnimatePresence initial={false}>
            {hiddenLinesCount > 0 ? (
              <motion.p
                key="trim-notice"
                className="whitespace-pre-wrap break-words leading-7 text-[color:var(--terminal-dim)] sm:leading-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.17 }}
              >
                {copy.console.trimNotice(hiddenLinesCount)}
              </motion.p>
            ) : null}
            {visibleLines.map((line) => (
              <motion.p
                key={line.id}
                className={`whitespace-pre-wrap break-words leading-7 sm:leading-8 ${
                  line.type === "system"
                    ? "text-[color:var(--terminal-accent)]"
                    : line.type === "error"
                      ? "text-red-400"
                      : "text-[color:var(--terminal-fg)]"
                }`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.17 }}
              >
                {line.type === "prompt" ? <TerminalPrompt command={line.text} /> : line.text}
              </motion.p>
            ))}
          </AnimatePresence>
        </section>

        {isOverlayVisible && (
          <div className="loading-overlay pointer-events-none absolute inset-0 flex items-center justify-center px-4">
            <div className="loading-panel w-full max-w-[460px]">
              <p className="loading-kicker">{copy.console.loadingModule}</p>
              <p className="mb-2 text-[color:var(--omz-yellow)]">
                {label} [{progress}%]
              </p>
              <div className="terminal-loader">
                {Array.from({ length: LOADER_BLOCKS }).map((_, index) => (
                  <span
                    key={`loader-${index}`}
                    className={
                      index < Math.round((progress / 100) * LOADER_BLOCKS)
                        ? "loader-cell is-filled"
                        : "loader-cell"
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <form
        className="border-t border-[color:color-mix(in_srgb,var(--terminal-fg)_40%,black)] px-4 py-3"
        onSubmit={onSubmit}
      >
        <label className="flex items-center gap-2 text-2xl sm:text-3xl">
          <span>
            <TerminalPrompt />
          </span>
          <input
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={onInputKeyDown}
            disabled={!bootDone || isCommandLoading}
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent text-[color:var(--terminal-fg)] outline-none disabled:opacity-50"
          />
        </label>
      </form>
    </motion.main>
  );
}
