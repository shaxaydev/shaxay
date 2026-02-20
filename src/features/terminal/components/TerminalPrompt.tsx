export function TerminalPrompt({ command }: { command?: string }) {
  return (
    <>
      <span className="text-[color:var(--omz-green)]">shaxay</span>
      <span className="text-[color:var(--omz-blue)]">@terminal</span>
      <span className="text-[color:var(--omz-cyan)]">:~</span>
      <span className="text-[color:var(--omz-purple)]">$</span>
      {command ? <span className="text-[color:var(--omz-yellow)]"> {command}</span> : null}
    </>
  );
}
