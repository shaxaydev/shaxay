import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent as ReactKeyboardEvent } from "react";

import {
  COMMANDS,
  COMMAND_NAMES,
  MAX_TERMINAL_LINES,
  PROJECTS,
  SKILLS,
  THEMES,
} from "../config";
import { getCopy } from "../i18n";
import type { CommandLoad, Locale, ModalState, TerminalLine, ThemeName } from "../types";
import { avgDuration, buildSkillBar, makeLine, sleep } from "../utils";

export function useTerminalEngine() {
  const [locale, setLocale] = useState<Locale | null>(null);
  const [theme, setTheme] = useState<ThemeName>("mono");
  const [bootDone, setBootDone] = useState(false);
  const [bootProgress, setBootProgress] = useState(0);
  const [bootStatus, setBootStatus] = useState<string>(getCopy(locale).boot.waitingLocale);
  const [commandLoad, setCommandLoad] = useState<CommandLoad | null>(null);
  const [isCommandLoading, setIsCommandLoading] = useState(false);
  const [modalSyncEnabled, setModalSyncEnabled] = useState(true);
  const [activeModal, setActiveModal] = useState<ModalState>(null);
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);

  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const copy = getCopy(locale);

  const pushMany = useCallback((nextLines: TerminalLine[]) => {
    setLines((current) => {
      const merged = [...current, ...nextLines];
      if (merged.length <= MAX_TERMINAL_LINES) {
        return merged;
      }
      return merged.slice(merged.length - MAX_TERMINAL_LINES);
    });
  }, []);

  const pushLine = useCallback(
    (line: TerminalLine) => {
      pushMany([line]);
    },
    [pushMany],
  );

  const selectLocale = useCallback((nextLocale: Locale) => {
    setLocale(nextLocale);
  }, []);

  const simulateCommandLoad = useCallback(
    async (label: string, minMs = 320, maxMs = 900) => {
      const totalMs = avgDuration(minMs, maxMs);
      const steps = 10;
      setIsCommandLoading(true);
      setCommandLoad({ label, progress: 0 });

      for (let step = 1; step <= steps; step += 1) {
        await sleep(totalMs / steps);
        setCommandLoad({ label, progress: Math.round((step / steps) * 100) });
      }

      await sleep(80);
      setCommandLoad(null);
      setIsCommandLoading(false);
      pushMany([makeLine(copy.command.loadingOk(label), "system")]);
    },
    [copy.command, pushMany],
  );

  const simulateModalOpening = useCallback(
    async (
      label: string,
      minMs = 360,
      maxMs = 760,
      settleMinMs = 260,
      settleMaxMs = 520,
    ) => {
      const totalMs = avgDuration(minMs, maxMs);
      const settleMs = avgDuration(settleMinMs, settleMaxMs);
      setIsCommandLoading(true);
      setCommandLoad({ label: `opening ${label} modal`, progress: 100 });
      pushMany([makeLine(copy.command.openingModal(label), "system")]);
      await sleep(totalMs);
      pushMany([makeLine(copy.command.syncing, "system")]);
      await sleep(settleMs);
      setCommandLoad(null);
      setIsCommandLoading(false);
    },
    [copy.command, pushMany],
  );

  const openModal = useCallback((nextModal: Exclude<ModalState, null>, label: string) => {
    setActiveModal(nextModal);
    pushMany([makeLine(copy.command.modalOpened(label), "system")]);
  }, [copy.command, pushMany]);

  const closeModal = useCallback(() => {
    setActiveModal((current) => {
      if (!current) {
        pushMany([makeLine(copy.command.noModal, "error")]);
        return current;
      }
      pushMany([makeLine(copy.command.modalClosed, "system")]);
      return null;
    });
  }, [copy.command, pushMany]);

  const handleHelp = useCallback(() => {
    pushMany([
      makeLine(copy.command.availableCommands, "system"),
      ...COMMANDS.map((cmd) => makeLine(`  - ${cmd}`)),
    ]);
  }, [copy.command.availableCommands, pushMany]);

  const handleAbout = useCallback(async () => {
    pushMany([
      makeLine(copy.command.profile, "system"),
      makeLine(copy.command.about1),
      makeLine(copy.command.about2),
    ]);
    await simulateCommandLoad("about", 260, 560);
    if (modalSyncEnabled) {
      await simulateModalOpening("about", 320, 620, 240, 420);
      openModal({ type: "about" }, "about");
    }
  }, [copy.command, modalSyncEnabled, openModal, pushMany, simulateCommandLoad, simulateModalOpening]);

  const handleServices = useCallback(async () => {
    pushMany([makeLine(copy.command.services, "system"), ...copy.servicesList.map((service) => makeLine(`  - ${service}`))]);
    await simulateCommandLoad("services", 340, 760);
    if (modalSyncEnabled) {
      await simulateModalOpening("services", 380, 760, 260, 520);
      openModal({ type: "services" }, "services");
    }
  }, [copy.command.services, copy.servicesList, modalSyncEnabled, openModal, pushMany, simulateCommandLoad, simulateModalOpening]);

  const handleSkills = useCallback(() => {
    pushMany([
      makeLine(copy.command.skillMatrix, "system"),
      ...SKILLS.map((skill) => makeLine(`${skill.name.padEnd(14, " ")} ${buildSkillBar(skill.value)}`)),
    ]);
  }, [copy.command.skillMatrix, pushMany]);

  const handleProjects = useCallback(async () => {
    const rows = PROJECTS.map((project) =>
      makeLine(
        `${project.id} | ${project.name.padEnd(16, " ")} | ${project.status.padEnd(6, " ")} | ${project.stack}`,
      ),
    );
    pushMany([makeLine(copy.command.projectsHeader, "system"), ...rows]);
    await simulateCommandLoad("projects", 300, 680);
    if (modalSyncEnabled) {
      await simulateModalOpening("projects", 420, 820, 280, 560);
      openModal({ type: "projects" }, "projects");
    }
  }, [copy.command.projectsHeader, modalSyncEnabled, openModal, pushMany, simulateCommandLoad, simulateModalOpening]);

  const handleOpen = useCallback(
    async (id: string | undefined) => {
      if (!id) {
        pushMany([makeLine(copy.command.openUsage, "error")]);
        return;
      }

      const project = PROJECTS.find((item) => item.id === id.toLowerCase());
      if (!project) {
        pushMany([makeLine(copy.command.projectNotFound(id), "error")]);
        return;
      }

      await simulateCommandLoad(`project ${project.id}`, 460, 940);
      pushMany([
        makeLine(copy.command.openingProject(project.id, project.name), "system"),
        makeLine(`${copy.command.summary}: ${project.summary}`),
        makeLine(`${copy.command.stack}: ${project.stack}`),
        makeLine(`${copy.command.demo}: ${project.demo}`),
        makeLine(`${copy.command.github}: ${project.github}`),
      ]);
      if (modalSyncEnabled) {
        await simulateModalOpening("project", 460, 860, 300, 580);
        openModal({ type: "project", project }, "project");
      }
    },
    [copy.command, modalSyncEnabled, openModal, pushMany, simulateCommandLoad, simulateModalOpening],
  );

  const handleContact = useCallback(async () => {
    pushMany([
      makeLine(copy.command.networkEndpoints, "system"),
      makeLine(copy.command.telegramLink),
      makeLine(copy.command.telegramHandle),
    ]);
    await simulateCommandLoad("contact", 240, 520);
    if (modalSyncEnabled) {
      await simulateModalOpening("contact", 320, 620, 220, 440);
      openModal({ type: "contact" }, "contact");
    }
  }, [copy.command, modalSyncEnabled, openModal, pushMany, simulateCommandLoad, simulateModalOpening]);

  const handleHire = useCallback(async () => {
    pushMany([
      makeLine(copy.command.collaborationFlow, "system"),
      makeLine(copy.command.hire1),
      makeLine(copy.command.hire2),
      makeLine(copy.command.hire3),
      makeLine(copy.command.telegramHandle),
    ]);
    await simulateCommandLoad("hire flow", 320, 760);
    if (modalSyncEnabled) {
      await simulateModalOpening("hire", 380, 740, 260, 520);
      openModal({ type: "hire" }, "hire");
    }
  }, [copy.command, modalSyncEnabled, openModal, pushMany, simulateCommandLoad, simulateModalOpening]);

  const handleModal = useCallback((arg: string | undefined) => {
    if (!arg || (arg !== "on" && arg !== "off")) {
      pushMany([makeLine(copy.command.modalUsage, "error")]);
      return;
    }
    const nextEnabled = arg === "on";
    setModalSyncEnabled(nextEnabled);
    pushMany([makeLine(copy.command.modalSync(nextEnabled), "system")]);
  }, [copy.command, pushMany]);

  const handleTheme = useCallback((value: string | undefined) => {
    if (!value || !THEMES.includes(value as ThemeName)) {
      pushMany([makeLine(copy.command.themeUsage, "error")]);
      return;
    }

    setTheme(value as ThemeName);
    pushMany([makeLine(copy.command.themeSwitched(value), "system")]);
  }, [copy.command, pushMany]);

  const handleSecrets = useCallback((raw: string) => {
    if (raw === "sudo") {
      pushMany([makeLine(copy.command.denied, "error")]);
      return true;
    }
    if (raw === "hack") {
      pushMany([
        makeLine(copy.command.breach, "system"),
        makeLine(copy.command.tip),
      ]);
      return true;
    }
    if (raw === "reveal") {
      pushMany([makeLine(copy.command.hidden, "system")]);
      return true;
    }
    return false;
  }, [copy.command, pushMany]);

  const executeCommand = useCallback(async (raw: string) => {
    const [command, arg] = raw.trim().toLowerCase().split(/\s+/);
    if (!command) {
      return;
    }

    if (handleSecrets(command)) {
      return;
    }

    switch (command) {
      case "help":
        handleHelp();
        break;
      case "about":
        await handleAbout();
        break;
      case "services":
        await handleServices();
        break;
      case "skills":
        handleSkills();
        break;
      case "projects":
        await handleProjects();
        break;
      case "open":
        await handleOpen(arg);
        break;
      case "contact":
        await handleContact();
        break;
      case "hire":
        await handleHire();
        break;
      case "modal":
        handleModal(arg);
        break;
      case "close":
        closeModal();
        break;
      case "theme":
        handleTheme(arg);
        break;
      case "clear":
        setLines([]);
        break;
      default:
        pushMany([
          makeLine(copy.command.commandNotFound(command), "error"),
          makeLine(copy.command.typeHelp),
        ]);
        break;
    }
  }, [
    closeModal,
    handleAbout,
    handleContact,
    handleHelp,
    handleHire,
    handleModal,
    handleOpen,
    handleProjects,
    handleSecrets,
    handleServices,
    handleSkills,
    handleTheme,
    copy.command,
    pushMany,
  ]);

  const runCommand = useCallback(
    async (command: string) => {
      if (!bootDone) {
        return;
      }
      if (isCommandLoading) {
        pushMany([makeLine(copy.command.busy, "error")]);
        return;
      }

      pushLine(makeLine(command, "prompt"));
      setHistory((current) => [command, ...current]);
      setHistoryIndex(null);
      await executeCommand(command);
      setInput("");
      inputRef.current?.focus();
    },
    [bootDone, copy.command.busy, executeCommand, isCommandLoading, pushLine, pushMany],
  );

  const onSubmit = useCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = input.trim();
    if (!value) {
      return;
    }
    void runCommand(value);
  }, [input, runCommand]);

  const onInputKeyDown = useCallback((event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!history.length) {
        return;
      }
      const next = historyIndex === null ? 0 : Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(next);
      setInput(history[next]);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex === null) {
        return;
      }
      const next = historyIndex - 1;
      if (next < 0) {
        setHistoryIndex(null);
        setInput("");
        return;
      }
      setHistoryIndex(next);
      setInput(history[next]);
      return;
    }

    if (event.key === "Tab") {
      event.preventDefault();
      const typed = input.trim().toLowerCase();
      if (!typed) {
        return;
      }
      const match = COMMAND_NAMES.find((item) => item.startsWith(typed));
      if (match) {
        setInput(match);
      }
    }
  }, [history, historyIndex, input]);

  useEffect(() => {
    if (!locale) {
      return;
    }
    const selectedLocale = locale;
    let canceled = false;

    async function runBoot() {
      setBootDone(false);
      setBootProgress(0);
      setBootStatus(copy.boot.loadingLocalePack);
      await sleep(260);

      for (const [index, line] of copy.boot.bootLines.entries()) {
        await sleep(500);
        if (canceled) {
          return;
        }
        setBootStatus(line);
        setBootProgress(Math.round(((index + 1) / copy.boot.bootLines.length) * 100));
      }

      await sleep(420);
      if (canceled) {
        return;
      }
      setBootStatus(copy.boot.ready);
      pushLine(makeLine(copy.command.localeSet(selectedLocale), "system"));
      pushLine(makeLine(copy.command.localePackOk, "system"));
      await sleep(260);
      pushLine(makeLine(copy.command.guidance, "system"));
      setBootProgress(100);
      setBootDone(true);
    }

    void runBoot();
    return () => {
      canceled = true;
    };
  }, [copy.boot, copy.command, locale, pushLine]);

  useEffect(() => {
    if (locale) {
      return;
    }
    function onGateHotkeys(event: KeyboardEvent) {
      if (event.key === "1") {
        setLocale("ru");
      }
      if (event.key === "2") {
        setLocale("en");
      }
    }

    window.addEventListener("keydown", onGateHotkeys);
    return () => window.removeEventListener("keydown", onGateHotkeys);
  }, [locale]);

  useEffect(() => {
    if (bootDone) {
      inputRef.current?.focus();
    }
    outputRef.current?.scrollTo({
      top: outputRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [bootDone, lines]);

  useEffect(() => {
    if (!activeModal) {
      return;
    }
    modalRef.current?.focus();
  }, [activeModal]);

  useEffect(() => {
    function onEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && activeModal) {
        setActiveModal(null);
        pushLine(makeLine(copy.command.modalClosed, "system"));
      }
    }

    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [activeModal, copy.command.modalClosed, pushLine]);

  return {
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
  };
}
