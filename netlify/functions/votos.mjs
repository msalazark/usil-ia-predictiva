// Guarda y lee las decisiones del aula con Netlify Blobs.
// GET  /.netlify/functions/votos?sala=general&col=s2-votos1  -> { items: [...] }
// POST /.netlify/functions/votos  { sala, col, id, data }  -> { ok: true }
import { getStore } from "@netlify/blobs";

const SALA = /^[a-z0-9_-]{1,40}$/i;
const COL = /^s[234]-votos[1-3]$/;
const ID = /^[a-z0-9-]{8,64}$/i;
const H = { "cache-control": "no-store" };

export default async (req) => {
  const url = new URL(req.url);
  if (url.searchParams.get("ping")) return Response.json({ ok: true }, { headers: H });
  const store = getStore({ name: "votos-lab-ia", consistency: "strong" });

  if (req.method === "GET") {
    const sala = url.searchParams.get("sala") || "general";
    const col = url.searchParams.get("col") || "";
    if (!SALA.test(sala) || !COL.test(col)) return new Response("Solicitud no válida", { status: 400 });
    const { blobs } = await store.list({ prefix: `${sala}/${col}/` });
    const items = (await Promise.all(blobs.map((b) => store.get(b.key, { type: "json" })))).filter(Boolean);
    return Response.json({ items }, { headers: H });
  }

  if (req.method === "POST") {
    let body;
    try { body = await req.json(); } catch { return new Response("JSON no válido", { status: 400 }); }
    const { sala, col, id, data } = body || {};
    if (!SALA.test(sala || "") || !COL.test(col || "") || !ID.test(id || "") || typeof data !== "object" || !data)
      return new Response("Solicitud no válida", { status: 400 });
    if (JSON.stringify(data).length > 12000) return new Response("Demasiado grande", { status: 413 });
    await store.setJSON(`${sala}/${col}/${id}`, data);
    return Response.json({ ok: true }, { headers: H });
  }

  return new Response("Método no permitido", { status: 405 });
};
