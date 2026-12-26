/**
 * Ember Vale — entry point stub.
 *
 * The complete game lives in `game/index.html` as a single self-contained
 * file (inline CSS/JS, canvas-drawn art, synthesized WebAudio sound,
 * zero network requests and zero external assets).
 *
 * This stub simply serves that file locally so the game can be opened
 * over http://localhost instead of file:// if preferred:
 *
 *   deno run --allow-read --allow-net main.ts     # Deno
 *   bun run main.ts                               # Bun
 *
 * Then visit http://localhost:8000 (override with the PORT env var).
 * Alternatively just open game/index.html directly in a browser, or run
 * any static file server from this directory.
 */

const htmlUrl = new URL("./game/index.html", import.meta.url);

/** Load the single-file game. */
export async function loadGameHtml(): Promise<string> {
  const g = globalThis as any;
  if (g.Deno) return await g.Deno.readTextFile(htmlUrl);
  if (g.Bun) return await g.Bun.file(htmlUrl).text();
  throw new Error(
    "No Deno/Bun runtime detected — open game/index.html directly in a browser instead.",
  );
}

/** Request handler: serves the game at every path (it is a single page). */
export async function handler(_req: Request): Promise<Response> {
  const html = await loadGameHtml();
  return new Response(html, {
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

if ((import.meta as any).main) {
  const g = globalThis as any;
  const port = Number(g.Deno?.env?.get?.("PORT") ?? g.process?.env?.PORT ?? 8000);
  if (g.Deno?.serve) {
    g.Deno.serve({ port }, handler);
  } else if (g.Bun?.serve) {
    g.Bun.serve({ port, fetch: handler });
    console.log(`Ember Vale running at http://localhost:${port}`);
  } else {
    console.log(
      "Open game/index.html in a browser, or serve this folder with any static server.",
    );
  }
}
