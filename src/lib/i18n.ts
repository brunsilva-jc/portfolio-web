export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const otherLocale = (lang: Locale): Locale => (lang === "pt" ? "en" : "pt");

const dictionaries = {
  pt: {
    nav: { about: "Sobre", skills: "Habilidades", projects: "Projetos", experience: "Experiência", cv: "Currículo" },
    switchTo: "English",
    hero: { cta: "Ver projetos", cv: "Currículo" },
    focus: "Foco atual",
    whatIDo: "O que eu faço",
    skills: {
      title: "Habilidades e provas",
      lead: "Cada habilidade aponta para onde ela está demonstrada. Escolha uma para ver os projetos que a provam.",
      all: "Todas",
      provenBy: (n: number) => (n === 1 ? "1 projeto público" : `${n} projetos públicos`),
      experienceOnly: "Usada na experiência profissional — ainda sem projeto público.",
      showing: "Projetos que provam",
    },
    projects: {
      title: "Projetos",
      lead: "Código aberto no GitHub. Os destaques foram escolhidos por demonstrar o que afirmo saber.",
      featured: "Destaque",
      repo: "Ver código",
      live: "Painel ao vivo",
      others: "Outros projetos",
    },
    experience: { title: "Experiência", present: "atual", parallel: "Frente paralela" },
    education: "Formação",
    languages: "Idiomas",
    certifications: "Certificações",
    contact: { title: "Contato", lead: "Aberto a oportunidades em backend e arquitetura de software." },
    cv: { back: "Voltar ao site", print: "Baixar PDF", summary: "Resumo", skills: "Habilidades", projects: "Projetos selecionados" },
    demo: {
      nav: "Demo",
      cardLink: "Demo ao vivo",
      title: "Demo ao vivo: Document Intelligence Miner",
      lead: "Pergunte em linguagem natural sobre três leis brasileiras. A API busca os trechos mais próximos da pergunta no PostgreSQL com pgvector e o LLM responde usando só esses trechos, citando a fonte.",
      corpus: "Acervo",
      laws: ["LGPD (Lei 13.709/2018)", "Marco Civil da Internet (Lei 12.965/2014)", "Código de Defesa do Consumidor (Lei 8.078/1990)"],
      placeholder: "Ex.: em quantos dias posso desistir de uma compra feita pela internet?",
      ask: "Perguntar",
      asking: "Consultando o acervo…",
      examples: "Experimente",
      samples: [
        "Em quantos dias posso desistir de uma compra feita pela internet?",
        "Em quais hipóteses o tratamento de dados pessoais é permitido?",
        "Quais direitos o titular tem sobre seus dados pessoais?",
        "Por quanto tempo o provedor deve guardar os registros de conexão?",
      ],
      answer: "Resposta",
      sources: "Trechos usados como fonte",
      similarity: "similaridade",
      meta: (model: string, ms: number) => `${model} · ${(ms / 1000).toFixed(1)} s`,
      howTitle: "Como funciona",
      how: [
        "A pergunta vira um embedding (text-embedding-3-small).",
        "O PostgreSQL com pgvector busca os trechos mais próximos por distância de cosseno, com índice HNSW.",
        "O gpt-4o-mini responde usando só esses trechos e cita de onde tirou cada informação.",
        "A API roda em Docker no meu servidor, atrás de um proxy com TLS. A chave fica nesta rota do site e nunca chega ao navegador.",
      ],
      limits: "Demonstração com limite diário de perguntas. Não é aconselhamento jurídico.",
      code: "Ver o código",
      errors: {
        short: "Escreva uma pergunta com pelo menos 3 caracteres.",
        limit: "A demo atingiu o limite de perguntas por enquanto. Tente mais tarde.",
        notFound: "Não achei nenhum trecho do acervo próximo o bastante da pergunta. Tente reformular com termos da lei.",
        generic: "Não consegui consultar a API agora. Tente de novo em instantes.",
      },
    },
  },
  en: {
    nav: { about: "About", skills: "Skills", projects: "Projects", experience: "Experience", cv: "Résumé" },
    switchTo: "Português",
    hero: { cta: "See projects", cv: "Résumé" },
    focus: "Currently focused on",
    whatIDo: "What I do",
    skills: {
      title: "Skills and evidence",
      lead: "Every skill points to where it is demonstrated. Pick one to see the projects that prove it.",
      all: "All",
      provenBy: (n: number) => (n === 1 ? "1 public project" : `${n} public projects`),
      experienceOnly: "Used in professional work — no public project yet.",
      showing: "Projects proving",
    },
    projects: {
      title: "Projects",
      lead: "Open source on GitHub. The featured ones were chosen because they demonstrate what I claim to know.",
      featured: "Featured",
      repo: "View code",
      live: "Live dashboard",
      others: "Other projects",
    },
    experience: { title: "Experience", present: "present", parallel: "Parallel track" },
    education: "Education",
    languages: "Languages",
    certifications: "Certifications",
    contact: { title: "Contact", lead: "Open to backend and software architecture opportunities." },
    cv: { back: "Back to site", print: "Download PDF", summary: "Summary", skills: "Skills", projects: "Selected projects" },
    demo: {
      nav: "Demo",
      cardLink: "Live demo",
      title: "Live demo: Document Intelligence Miner",
      lead: "Ask in natural language about three Brazilian laws. The API retrieves the passages closest to your question from PostgreSQL with pgvector, and the LLM answers using only those passages, citing the source.",
      corpus: "Corpus (documents and answers in Portuguese)",
      laws: ["LGPD, Brazil's data protection law (13.709/2018)", "Brazilian Internet Civil Framework (12.965/2014)", "Consumer Protection Code (8.078/1990)"],
      placeholder: "E.g.: what rights do data subjects have?",
      ask: "Ask",
      asking: "Searching the corpus…",
      examples: "Try",
      samples: [
        "In which cases can personal data be processed?",
        "What rights do data subjects have?",
        "How long must providers keep connection logs?",
      ],
      answer: "Answer",
      sources: "Passages used as sources",
      similarity: "similarity",
      meta: (model: string, ms: number) => `${model} · ${(ms / 1000).toFixed(1)} s`,
      howTitle: "How it works",
      how: [
        "The question becomes an embedding (text-embedding-3-small).",
        "PostgreSQL with pgvector finds the closest passages by cosine distance, using an HNSW index.",
        "gpt-4o-mini answers using only those passages and cites where each fact came from.",
        "The API runs in Docker on my own server, behind a TLS proxy. The key lives in this site's route and never reaches the browser.",
      ],
      limits: "Demo with a daily question limit. Not legal advice.",
      code: "View the code",
      errors: {
        short: "Type a question with at least 3 characters.",
        limit: "The demo has reached its question limit for now. Please try again later.",
        notFound: "No passage in the corpus was close enough to the question. Try rephrasing it, or ask in Portuguese.",
        generic: "Couldn't reach the API right now. Please try again in a moment.",
      },
    },
  },
};

export type Dictionary = (typeof dictionaries)["pt"];
export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];

export function formatPeriod(start: string, end: string | null, lang: Locale, present: string) {
  const fmt = (ym: string) => {
    const [y, m] = ym.split("-").map(Number);
    return new Intl.DateTimeFormat(lang === "pt" ? "pt-BR" : "en-US", { month: "short", year: "numeric" })
      .format(new Date(y, m - 1))
      .replace(".", "");
  };
  return `${fmt(start)} — ${end ? fmt(end) : present}`;
}
