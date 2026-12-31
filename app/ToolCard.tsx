"use client";

import { useState, type ReactNode } from "react";

export const button =
  "cursor-pointer rounded-lg px-4 py-2 font-semibold transition focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-orange disabled:cursor-default disabled:opacity-40";
const area = "w-full rounded-lg border border-slate-300 p-3 text-lg leading-loose focus:border-teal focus:outline-2 focus:outline-teal";

type Props = {
  title: string;
  french: string;
  input: string;
  onInput: (value: string) => void;
  result: string;
  children?: ReactNode;
};

export default function ToolCard({ title, french, input, onInput, result, children }: Props) {
  const [status, setStatus] = useState<{ text: string; value: string } | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(result);
      setStatus({ text: "تم النسخ ✓", value: result });
    } catch {
      setStatus({ text: "تعذّر النسخ، انسخ النص يدوياً", value: result });
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-xl font-extrabold text-teal">{title}</h2>
      <p lang="fr" dir="ltr" className="mb-3 text-right text-sm text-slate-500">{french}</p>
      <textarea aria-label={title} dir="auto" rows={4} className={area} placeholder="اكتب أو الصق النص هنا" value={input} onChange={(e) => onInput(e.target.value)} />
      {children}
      <textarea aria-label={`${title}: النتيجة`} dir="auto" rows={4} readOnly className={`${area} mt-3 bg-slate-100`} placeholder="النتيجة" value={result} />
      <div className="mt-2 flex items-center gap-3">
        <button type="button" onClick={copy} disabled={!result} className={`${button} bg-orange text-teal-dark hover:brightness-110`}>نسخ</button>
        <span role="status" className="text-sm text-teal">{status?.value === result ? status.text : ""}</span>
      </div>
    </section>
  );
}
