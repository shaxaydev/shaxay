"use client";

import { BootScreen } from "@/features/terminal/components/BootScreen";
import { GuidedPanel } from "@/features/terminal/components/GuidedPanel";
import { TerminalConsole } from "@/features/terminal/components/TerminalConsole";
import { TerminalModal } from "@/features/terminal/components/TerminalModal";
import { useTerminalEngine } from "@/features/terminal/hooks/useTerminalEngine";

export default function Home() {
  const {
    locale,
    theme,
    bootDone,
    bootProgress,
    bootStatus,
    commandLoad,
    isCommandLoading,
    modalSyncEnabled,
    activeModal,
    lines,
    input,
    outputRef,
    inputRef,
    modalRef,
    setInput,
    selectLocale,
    runCommand,
    onSubmit,
    onInputKeyDown,
    closeModal,
  } = useTerminalEngine();

  if (!bootDone) {
    return (
      <BootScreen
        theme={theme}
        locale={locale}
        bootProgress={bootProgress}
        bootStatus={bootStatus}
        onSelectLocale={selectLocale}
      />
    );
  }

  return (
    <div className="terminal-shell p-3 sm:p-6" data-theme={theme}>
      <div className="mx-auto grid w-full max-w-[1320px] items-stretch gap-4 lg:h-[calc(100vh-3rem)] lg:grid-cols-[360px_minmax(0,1fr)]">
        <GuidedPanel
          locale={locale}
          bootDone={bootDone}
          isCommandLoading={isCommandLoading}
          modalSyncEnabled={modalSyncEnabled}
          runCommand={runCommand}
        />

        <TerminalConsole
          locale={locale}
          theme={theme}
          modalSyncEnabled={modalSyncEnabled}
          bootDone={bootDone}
          bootProgress={bootProgress}
          isCommandLoading={isCommandLoading}
          commandLoad={commandLoad}
          lines={lines}
          input={input}
          outputRef={outputRef}
          inputRef={inputRef}
          runCommand={runCommand}
          setInput={setInput}
          onSubmit={onSubmit}
          onInputKeyDown={onInputKeyDown}
        />
      </div>

      <TerminalModal
        locale={locale}
        activeModal={activeModal}
        closeModal={closeModal}
        runCommand={runCommand}
        isCommandLoading={isCommandLoading}
        modalRef={modalRef}
      />
    </div>
  );
}
