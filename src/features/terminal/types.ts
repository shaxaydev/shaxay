export type ThemeName = "mono" | "amber" | "phosphor" | "ice";
export type Locale = "ru" | "en";

export type TerminalLineType = "normal" | "system" | "error" | "prompt";

export type TerminalLine = {
  id: string;
  text: string;
  type?: TerminalLineType;
};

export type Project = {
  id: string;
  name: string;
  stack: string;
  status: string;
  summary: string;
  demo: string;
  github: string;
};

export type ModalState =
  | { type: "project"; project: Project }
  | { type: "about" }
  | { type: "projects" }
  | { type: "services" }
  | { type: "contact" }
  | { type: "hire" }
  | null;

export type CommandLoad = {
  label: string;
  progress: number;
};

export type QuickAction = {
  label: string;
  command: string;
};
