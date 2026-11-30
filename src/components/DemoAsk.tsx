"use client";

import { useState } from "react";
import { getDictionary, type Locale } from "@/lib/i18n";

type Source = { filename: string; chunk: number; score: number; content: string };
type Result = { answer: string; model: string; elapsedMs: number; sources: Source[] };
type ErrorKey = "short" | "limit" | "notFound" | "generic";

export function DemoAsk({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).demo;
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<ErrorKey | null>(null);

  async function ask(text: string) {
    const q = text.trim();
    if (q.length < 3) {
      setError("short");
      return;
    }
    setQuestion(q);
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      const data = await res.json().catch(() => ({ error: "generic" }));
      if (!res.ok) setError((data.error as ErrorKey) ?? "generic");
      else setResult(data as Result);
    } catch {
      setError("generic");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(question);
        }}
        className="flex flex-col gap-3 sm:flex-row"
      >
        <label htmlFor="demo-question" className="sr-only">
          {t.ask}
        </label>
        <input
          id="demo-question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          maxLength={500}
          placeholder={t.placeholder}
          className="min-w-0 flex-1 rounded-md border border-border bg-bg px-3 py-2.5 text-sm outline-none focus:border-accent"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-accent-fg disabled:opacity-60"
        >
          {loading ? t.asking : t.ask}
        </button>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-subtle">{t.examples}:</span>
        {t.samples.map((s) => (
          <button
            key={s}
            type="button"
            disabled={loading}
            onClick={() => ask(s)}
            className="rounded-full border border-border px-3 py-1 text-left text-muted hover:border-accent hover:text-fg disabled:opacity-60"
          >
            {s}
          </button>
        ))}
      </div>

      <div aria-live="polite">
        {error && <p className="mt-6 rounded-md border border-border p-3 text-sm text-muted">{t.errors[error]}</p>}

        {result && (
          <div className="mt-8">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-accent">{t.answer}</h2>
              <span className="font-mono text-xs text-subtle">{t.meta(result.model, result.elapsedMs)}</span>
            </div>
            <p className="mt-3 whitespace-pre-line leading-relaxed">{result.answer}</p>

            <h2 className="mt-8 text-xs font-semibold uppercase tracking-wider text-accent">{t.sources}</h2>
            <ol className="mt-3 space-y-2">
              {result.sources.map((s, i) => (
                <li key={`${s.filename}-${s.chunk}`} className="rounded-md border border-border">
                  <details>
                    <summary className="cursor-pointer list-none px-3 py-2 text-sm">
                      <span className="font-mono text-accent">[{i + 1}]</span> <span className="font-medium">{s.filename}</span>{" "}
                      <span className="text-subtle">
                        · {t.similarity} {s.score.toFixed(2)}
                      </span>
                    </summary>
                    <p className="whitespace-pre-line border-t border-border px-3 py-2 text-sm leading-relaxed text-muted">
                      {s.content}
                    </p>
                  </details>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
