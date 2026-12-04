export async function pingIndexNow(urls: string[]) {
  const key = process.env.INDEXNOW_KEY;
  if (!key) return;
  try {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ host: "anseong365.com", key, keyLocation: "https://anseong365.com/indexnow.txt", urlList: urls }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) console.warn("IndexNow ping failed:", response.status);
  } catch (error) { console.warn("IndexNow ping failed:", error); }
}
