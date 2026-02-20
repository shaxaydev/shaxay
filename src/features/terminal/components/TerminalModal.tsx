import { AnimatePresence, motion } from "framer-motion";
import type { RefObject } from "react";

import { PROJECTS, SERVICES } from "../config";
import { getCopy } from "../i18n";
import type { Locale, ModalState } from "../types";

type TerminalModalProps = {
  locale: Locale | null;
  activeModal: ModalState;
  closeModal: () => void;
  runCommand: (command: string) => Promise<void>;
  isCommandLoading: boolean;
  modalRef: RefObject<HTMLDivElement | null>;
};

const modalContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { delayChildren: 0.1, staggerChildren: 0.08 },
  },
};

const modalItemVariants = {
  hidden: { opacity: 0, y: 10, filter: "blur(2px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
  },
};

function modalTitle(activeModal: Exclude<ModalState, null>, locale: Locale | null) {
  const copy = getCopy(locale);
  if (activeModal.type === "project") {
    return `${copy.modal.projectTitle} // ${activeModal.project.id}`;
  }
  if (activeModal.type === "about") {
    return copy.modal.titles.about;
  }
  if (activeModal.type === "projects") {
    return copy.modal.titles.projects;
  }
  if (activeModal.type === "services") {
    return copy.modal.titles.services;
  }
  if (activeModal.type === "contact") {
    return copy.modal.titles.contact;
  }
  return copy.modal.titles.hire;
}

export function TerminalModal({
  locale,
  activeModal,
  closeModal,
  runCommand,
  isCommandLoading,
  modalRef,
}: TerminalModalProps) {
  const copy = getCopy(locale);
  const localizedServices = copy.servicesList.length === SERVICES.length ? copy.servicesList : SERVICES;

  return (
    <AnimatePresence>
      {activeModal && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          onClick={closeModal}
        >
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
            className="modal-panel"
            initial={{ opacity: 0, y: 34, scale: 0.94, filter: "blur(4px)" }}
            animate={{
              opacity: 1,
              y: 0,
              scale: [0.94, 1.015, 1],
              filter: "blur(0px)",
            }}
            exit={{ opacity: 0, y: 18, scale: 0.97, filter: "blur(1px)" }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <motion.div variants={modalContainerVariants} initial="hidden" animate="show">
              <motion.div
                variants={modalItemVariants}
                transition={{ duration: 0.34 }}
                className="mb-3 flex items-start justify-between gap-3"
              >
                <h2 className="text-3xl text-[color:var(--terminal-accent)] sm:text-4xl">
                  {modalTitle(activeModal, locale)}
                </h2>
                <button
                  type="button"
                  className="terminal-chip text-2xl sm:text-3xl"
                  onClick={closeModal}
                >
                  {copy.modal.close}
                </button>
              </motion.div>

              <motion.div variants={modalItemVariants} transition={{ duration: 0.34 }}>
                {activeModal.type === "project" && (
                  <div className="space-y-2 text-2xl sm:text-3xl">
                    <p className="text-[color:var(--terminal-accent)]">
                      {activeModal.project.name}
                    </p>
                    <p>{activeModal.project.summary}</p>
                    <p className="text-[color:var(--terminal-dim)]">
                      {copy.modal.projectStack}: {activeModal.project.stack}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        className="terminal-chip text-2xl sm:text-3xl"
                        href={activeModal.project.demo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {copy.modal.liveDemo}
                      </a>
                      <a
                        className="terminal-chip text-2xl sm:text-3xl"
                        href={activeModal.project.github}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {copy.modal.github}
                      </a>
                    </div>
                  </div>
                )}

                {activeModal.type === "about" && (
                  <div className="space-y-2 text-2xl sm:text-3xl">
                    <p>{copy.modal.about[0]}</p>
                    <p>{copy.modal.about[1]}</p>
                  </div>
                )}

                {activeModal.type === "projects" && (
                  <div className="space-y-3 text-2xl sm:text-3xl">
                    {PROJECTS.map((project) => (
                      <div
                        key={project.id}
                        className="rounded-md border border-[color:color-mix(in_srgb,var(--terminal-fg)_28%,black)] p-2"
                      >
                        <p className="text-[color:var(--terminal-accent)]">
                          {project.id} {"::"} {project.name}
                        </p>
                        <p className="text-[color:var(--terminal-dim)]">{project.stack}</p>
                        <button
                          type="button"
                          className="terminal-chip mt-2 text-2xl sm:text-3xl"
                          onClick={() => void runCommand(`open ${project.id}`)}
                          disabled={isCommandLoading}
                        >
                          {copy.modal.openCase}
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {activeModal.type === "services" && (
                  <div className="space-y-2 text-2xl sm:text-3xl">
                    {localizedServices.map((service) => (
                      <p key={service}>- {service}</p>
                    ))}
                  </div>
                )}

                {activeModal.type === "contact" && (
                  <div className="space-y-3 text-2xl sm:text-3xl">
                    <p>{copy.modal.contactTitle}</p>
                    <div className="flex flex-wrap gap-2">
                      <a
                        className="terminal-chip text-2xl sm:text-3xl"
                        href="https://t.me/shaxay"
                        target="_blank"
                        rel="noreferrer"
                      >
                        {copy.modal.telegram}
                      </a>
                    </div>
                  </div>
                )}

                {activeModal.type === "hire" && (
                  <div className="space-y-3 text-2xl sm:text-3xl">
                    <p>{copy.modal.hireSteps[0]}</p>
                    <p>{copy.modal.hireSteps[1]}</p>
                    <p>{copy.modal.hireSteps[2]}</p>
                    <a
                      className="terminal-chip inline-block text-2xl sm:text-3xl"
                      href="https://t.me/shaxay"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {copy.modal.openTelegram}
                    </a>
                  </div>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
