import { readFile } from "node:fs/promises";

const origin = "https://sarojbhandari100.com.np";
const key = (await readFile(new URL("../public/95b5148b57330d0213178197963c93d2.txt", import.meta.url), "utf8")).trim();
const get = async (url) => {
  const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`GET ${url}: HTTP ${response.status}`);
  return response.text();
};

const hostedKey = (await get(`${origin}/${key}.txt`)).trim();
if (hostedKey !== key) throw new Error("The IndexNow key is not live yet.");
const sitemap = await get(`${origin}/sitemap.xml`);
const urls = [...new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((match) => match[1].replaceAll("&amp;", "&"))
  .filter((url) => {
    try {
      const parsed = new URL(url);
      return parsed.origin === origin &&
        /^\/notes\/questions\/(tu-csit|tu-bca|fwu-csit)(\/|$)/.test(parsed.pathname);
    } catch { return false; }
  }))];
if (!urls.length) throw new Error("No question pages found in the live sitemap.");
for (let i = 0; i < urls.length; i += 10000) {
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      host: new URL(origin).host, key, keyLocation: `${origin}/${key}.txt`,
      urlList: urls.slice(i, i + 10000),
    }),
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`IndexNow returned HTTP ${response.status}`);
  console.log(`Submitted ${Math.min(10000, urls.length - i)} URLs (HTTP ${response.status}).`);
}
