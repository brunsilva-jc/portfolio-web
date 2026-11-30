import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DemoAsk } from "@/components/DemoAsk";
import { Header } from "@/components/Header";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { profile } from "@/lib/profile";

export async function generateMetadata({ params }: PageProps<"/[lang]/demo">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: `${profile.name} — ${getDictionary(lang).demo.title}` };
}

export default async function Demo({ params }: PageProps<"/[lang]/demo">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).demo;
  const project = profile.projects.find((p) => p.demo);

  return (
    <>
      <Header lang={lang} path="/demo" />
      <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h1 className="text-3xl font-semibold tracking-tight">{t.title}</h1>
        <p className="mt-4 leading-relaxed text-muted">{t.lead}</p>

        <div className="mt-6 text-sm">
          <span className="text-subtle">{t.corpus}: </span>
          <span className="text-muted">{t.laws.join(" · ")}</span>
        </div>

        <section className="mt-8">
          <DemoAsk lang={lang} />
        </section>

        <section className="mt-14 border-t border-border pt-10">
          <h2 className="text-xl font-semibold tracking-tight">{t.howTitle}</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted">
            {t.how.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="mt-6 text-xs text-subtle">{t.limits}</p>
          {project && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block text-sm font-medium text-accent hover:underline"
            >
              {t.code} →
            </a>
          )}
        </section>
      </main>
    </>
  );
}
