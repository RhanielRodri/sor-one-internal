"use client";

import { useRef, useState } from "react";

const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeZone: "America/Sao_Paulo",
});

export function CommercialDraft({
  title,
  text,
  dueAt,
}: {
  title: string;
  text: string;
  dueAt?: number;
}) {
  const input = useRef<HTMLTextAreaElement>(null);
  const [feedback, setFeedback] = useState("");

  async function copyDraft() {
    const field = input.current;
    if (!field) return;
    try {
      await navigator.clipboard.writeText(field.value);
      setFeedback("Texto copiado.");
    } catch {
      field.focus();
      field.select();
      setFeedback("Texto selecionado. Use Ctrl+C para copiar.");
    }
  }

  return (
    <section className="rounded-2xl border border-[var(--sor-border-main)] bg-[var(--sor-bg-soft)] p-5">
      <label htmlFor="commercial-draft" className="block text-sm font-bold">{title}</label>
      {title === "Rascunho de retorno" ? (
        <p className="mt-2 text-xs text-muted">
          {dueAt ? "Revisar retorno a partir de " + dateFormat.format(dueAt) + "." : "Data de retorno sem confirmação no histórico."}
        </p>
      ) : null}
      <textarea
        id="commercial-draft"
        ref={input}
        rows={7}
        defaultValue={text}
        onChange={() => setFeedback("")}
        className="mt-3 w-full resize-y rounded-xl border border-[var(--sor-border-main)] bg-[var(--sor-card)] p-3 text-sm leading-6 text-foreground"
      />
      <button
        type="button"
        onClick={() => void copyDraft()}
        className="mt-3 rounded-xl border border-accent/40 px-3 py-2 text-xs font-bold text-accent hover:bg-accent-light"
      >
        Copiar rascunho
      </button>
      <p role="status" className="mt-2 text-xs text-muted">{feedback}</p>
    </section>
  );
}
