// After a production deploy, tell Bing and the other IndexNow search engines
// which pages changed. The key is public by design: it is served from
// public/<key>.txt so the engines can check that we own the site.
const KEY = "bee74e38ddfd9a8c869fdb23961a24a8";
const HOST = "www.khelifi-salmen.com";
const RECENT_DAYS = 2;

exports.onSuccess = async ({ utils }) => {
  if (process.env.CONTEXT !== "production") return;
  try {
    const signal = AbortSignal.timeout(20000);
    const sitemap = await (await fetch(`https://${HOST}/sitemap.xml`, { signal })).text();
    const since = new Date(Date.now() - RECENT_DAYS * 86400000).toISOString().slice(0, 10);
    // Only pages with a recent lastmod: the protocol asks not to resend unchanged pages.
    const urlList = sitemap
      .split("<url>")
      .slice(1)
      .map((entry) => ({ loc: entry.match(/<loc>(.*?)<\/loc>/)?.[1], date: entry.match(/<lastmod>(.*?)<\/lastmod>/)?.[1] }))
      .filter(({ loc, date }) => loc && date && date.slice(0, 10) >= since)
      .map(({ loc }) => loc);
    if (urlList.length === 0) return;
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key: KEY, urlList }),
      signal,
    });
    utils.status.show({ title: "IndexNow", summary: `${urlList.length} pages sent, status ${response.status}` });
  } catch (error) {
    // A search engine ping must never fail a deploy.
    console.warn("IndexNow skipped:", error.message);
  }
};
