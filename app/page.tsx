"use client";

import { useState } from "react";
import ToolCard, { button } from "./ToolCard";
import { countText } from "../lib/counter";
import { convertDigits, type DigitSet } from "../lib/digits";
import { fixReversed } from "../lib/reverse";
import { removeTashkeel } from "../lib/tashkeel";

const TARGETS: { id: DigitSet; label: string; name: string }[] = [
  { id: "western", label: "← 123", name: "أرقام غربية" },
  { id: "arabic", label: "← ١٢٣", name: "أرقام عربية" },
  { id: "persian", label: "← ۱۲۳", name: "أرقام فارسية" },
];

export default function Home() {
  const [tashkeel, setTashkeel] = useState("");
  const [digits, setDigits] = useState("");
  const [target, setTarget] = useState<DigitSet>("western");
  const [counted, setCounted] = useState("");
  const [reversed, setReversed] = useState("");

  const c = countText(counted);
  const report = counted
    ? `الكلمات: ${c.words}\nالأحرف (مع المسافات): ${c.chars}\nالأحرف (بدون مسافات): ${c.charsNoSpaces}\nالأسطر: ${c.lines}`
    : "";

  return (
    <>
      <header className="bg-linear-to-br from-teal-dark to-teal text-white">
        <div className="mx-auto max-w-5xl px-4 py-6">
          <div dir="ltr" className="flex items-center justify-end gap-3">
            <span className="text-2xl font-extrabold">Alawasoft</span>
            <img src="/logo.png" alt="شعار Alawasoft" width={56} height={56} className="rounded-xl" />
          </div>
          <h1 className="mt-3 text-3xl font-extrabold">أدوات النص العربي</h1>
          <p className="mt-1 text-slate-200">كل شيء يتم داخل متصفحك: لا يُرسَل أي نص، بلا حساب ولا إعلانات ولا تتبّع.</p>
          <div className="mt-4 h-1 w-24 rounded bg-orange" />
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl gap-5 px-4 py-6 md:grid-cols-2">
        <ToolCard title="إزالة التشكيل والتطويل" french="Supprime les harakat, shadda, sukun, tanwin et le tatweel." input={tashkeel} onInput={setTashkeel} result={removeTashkeel(tashkeel)} />

        <ToolCard title="تحويل الأرقام" french="Convertit les chiffres arabes, persans et occidentaux." input={digits} onInput={setDigits} result={convertDigits(digits, target)}>
          <div className="mt-3 flex flex-wrap gap-2">
            {TARGETS.map((t) => (
              <button key={t.id} type="button" title={t.name} aria-label={t.name} aria-pressed={target === t.id} onClick={() => setTarget(t.id)} className={`${button} ${target === t.id ? "bg-teal text-white" : "bg-slate-200"}`}>
                {t.label}
              </button>
            ))}
          </div>
        </ToolCard>

        <ToolCard title="عدّاد الكلمات والأحرف" french="Compte les mots, les caractères (avec et sans espaces) et les lignes." input={counted} onInput={setCounted} result={report} />

        <ToolCard title="تصحيح النص المقلوب" french="Remet à l'endroit un texte arabe affiché à l'envers." input={reversed} onInput={setReversed} result={fixReversed(reversed)}>
          <p className="mt-3 rounded-lg border-r-4 border-orange bg-orange/10 p-3 text-sm">
            تنبيه: قد لا تكون النتيجة دقيقة في النصوص المختلطة (عربي مع لاتيني أو أرقام). راجِعها قبل استعمالها.
          </p>
        </ToolCard>
      </main>

      <footer className="border-t border-slate-200 bg-white px-4 py-6 text-center">
        <p>تطبيق مجاني من Alawasoft</p>
        <a href="https://www.youtube.com/@alawasoft" target="_blank" rel="noopener noreferrer" className="font-semibold text-teal underline decoration-orange decoration-2 underline-offset-4">
          قناة Alawasoft على يوتيوب
        </a>
      </footer>
    </>
  );
}
