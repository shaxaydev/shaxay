import { QUICK_ACTIONS, THEMES } from "../config";
import { getCopy } from "../i18n";
import type { Locale, ThemeName } from "../types";

type GuidedPanelProps = {
  locale: Locale | null;
  bootDone: boolean;
  isCommandLoading: boolean;
  modalSyncEnabled: boolean;
  runCommand: (command: string) => Promise<void>;
};

export function GuidedPanel({
  locale,
  bootDone,
  isCommandLoading,
  modalSyncEnabled,
  runCommand,
}: GuidedPanelProps) {
  const copy = getCopy(locale);

  return (
    <aside className="guided-panel">
      <p className="guided-kicker">{copy.guided.kicker}</p>
      <h1 className="text-[clamp(2.8rem,10vw,5.2rem)] leading-[0.86]">
        <span className="guided-name-secondary">{copy.guided.title}</span>
      </h1>
      <div className="mt-3 text-3xl leading-[0.92] text-[color:var(--terminal-fg)] sm:text-2xl">
        <p>{copy.guided.subtitleA}</p>
        <p className="text-[color:var(--terminal-dim)]">{copy.guided.subtitleB}</p>
      </div>

      <div className="guided-meta mt-3">
        <span className="guided-badge">{copy.guided.response}</span>
        <span className="guided-badge">{copy.guided.timezone}</span>
        <span className="guided-badge">{copy.guided.mode}</span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {QUICK_ACTIONS.map((action, index) => (
          <button
            key={action.label}
            type="button"
            className="terminal-chip whitespace-normal break-words text-left text-2xl leading-[1.04] sm:text-xl"
            onClick={() => void runCommand(action.command)}
            disabled={!bootDone || isCommandLoading}
          >
            {copy.quickActions[index] ?? action.label}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-md border border-[color:color-mix(in_srgb,var(--terminal-fg)_35%,black)] p-3">
        <p className="text-3xl leading-[0.9] text-[color:var(--terminal-accent)] sm:text-2xl">
          {copy.guided.controlDeck}
        </p>
        <div className="mt-2">
          <button
            type="button"
            className="terminal-chip text-3xl leading-[1.04] sm:text-2xl"
            onClick={() => void runCommand(`modal ${modalSyncEnabled ? "off" : "on"}`)}
            disabled={!bootDone || isCommandLoading}
          >
            {copy.guided.modalSync}: {modalSyncEnabled ? copy.guided.modalOn : copy.guided.modalOff}
          </button>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {THEMES.map((item: ThemeName) => (
            <button
              key={item}
              type="button"
              className="terminal-chip text-3xl leading-[1.04] sm:text-2xl"
              onClick={() => void runCommand(`theme ${item}`)}
              disabled={!bootDone || isCommandLoading}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
