export async function onRequest({ env }) {
  const build = env.CF_PAGES_COMMIT_SHA || env.CF_PAGES_URL || "unknown";
  return new Response(JSON.stringify({ build }), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      "Pragma": "no-cache"
    }
  });
}
