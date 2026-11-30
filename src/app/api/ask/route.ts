// Ponte entre a página /demo e a API do Document Intelligence Miner.
// A chave da API (DIM_API_KEY) só existe aqui, no servidor da Vercel: o navegador
// fala com esta rota, nunca direto com a API. Só perguntas passam; upload não.

const MAX_QUESTION = 500;
const TIMEOUT_MS = 45_000;

// Freio por IP nesta instância. É best effort (cada instância tem o seu mapa);
// o teto que protege a fatura é o diário da própria API.
const WINDOW_MS = 60_000;
const PER_WINDOW = 6;
const hits = new Map<string, { count: number; resetAt: number }>();

function throttled(ip: string): boolean {
  const now = Date.now();
  for (const [key, entry] of hits) if (now >= entry.resetAt) hits.delete(key);
  const entry = hits.get(ip) ?? { count: 0, resetAt: now + WINDOW_MS };
  entry.count += 1;
  hits.set(ip, entry);
  return entry.count > PER_WINDOW;
}

type DimSource = { filename: string; chunk_index: number; content: string; score: number };
type DimAnswer = { answer: string; sources: DimSource[]; model: string; elapsed_ms: number };

// Nome legível de cada arquivo do acervo (o arquivo não tem acento nem pontuação).
const TITLES: Record<string, string> = {
  "LGPD-Lei-13709-2018.txt": "LGPD · Lei 13.709/2018",
  "Marco-Civil-da-Internet-Lei-12965-2014.txt": "Marco Civil da Internet · Lei 12.965/2014",
  "Codigo-de-Defesa-do-Consumidor-Lei-8078-1990.txt": "Código de Defesa do Consumidor · Lei 8.078/1990",
};

// Cada inciso chega marcado com o artigo, ex.: "(CDC, Art. 49) Parágrafo único…".
// A marca serve à busca; para quem lê, fica só na 1ª linha do trecho (que pode
// começar no meio de um artigo e precisa dizer de qual).
const readable = (content: string) => content.replace(/\n\([^()\n]+, Art\. [^)\n]+\) /g, "\n");

const fail = (error: "short" | "limit" | "notFound" | "generic", status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const base = process.env.DIM_API_URL;
  const key = process.env.DIM_API_KEY;
  if (!base || !key) return fail("generic", 503);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (throttled(ip)) return fail("limit", 429);

  let question = "";
  try {
    const body = await request.json();
    question = typeof body?.question === "string" ? body.question.trim() : "";
  } catch {
    return fail("short", 400);
  }
  if (question.length < 3) return fail("short", 400);
  question = question.slice(0, MAX_QUESTION);

  let upstream: Response;
  try {
    upstream = await fetch(`${base.replace(/\/$/, "")}/api/v1/documents/ask`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-API-Key": key },
      body: JSON.stringify({ question, top_k: 4 }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
  } catch {
    return fail("generic", 504);
  }

  if (upstream.status === 429) return fail("limit", 429);
  // A API responde 404 quando nenhum trecho passa do limite de similaridade.
  if (upstream.status === 404) return fail("notFound", 404);
  if (!upstream.ok) return fail("generic", 502);

  const data = (await upstream.json()) as DimAnswer;
  return Response.json({
    answer: data.answer,
    model: data.model,
    elapsedMs: data.elapsed_ms,
    sources: data.sources.map((s) => ({
      filename: TITLES[s.filename] ?? s.filename,
      chunk: s.chunk_index,
      score: s.score,
      content: readable(s.content),
    })),
  });
}
