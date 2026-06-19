// Lightweight public-web scraper — no paid API needed for MVP.
// Fetches the prospect's company homepage and LinkedIn public profile snippet.

export async function scrapeCompany(url: string): Promise<string> {
  if (!url) return "";
  try {
    const clean = url.startsWith("http") ? url : `https://${url}`;
    const res = await fetch(clean, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; FirstLine/1.0)" },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return "";
    const html = await res.text();
    // Strip tags, collapse whitespace, take first 1500 chars
    return html
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 1500);
  } catch {
    return "";
  }
}

export async function scrapeLinkedIn(url: string): Promise<string> {
  // LinkedIn blocks direct scraping. For MVP we pull the Google cache snippet.
  if (!url) return "";
  try {
    const query = encodeURIComponent(`site:linkedin.com "${url.replace(/https?:\/\/(www\.)?linkedin\.com\//, "")}"`);
    const res = await fetch(`https://www.google.com/search?q=${query}`, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; FirstLine/1.0)" },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return "";
    const html = await res.text();
    const text = html
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    // Look for the LinkedIn snippet block
    const match = text.match(/linkedin\.com.{0,1200}/i);
    return match ? match[0].slice(0, 600) : "";
  } catch {
    return "";
  }
}
