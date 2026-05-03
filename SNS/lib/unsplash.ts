const ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY ?? '';

export async function fetchUnsplashImage(keyword: string, page = 1): Promise<string | null> {
  if (!ACCESS_KEY || ACCESS_KEY === '여기에_Unsplash_키_입력') return null;
  if (!keyword?.trim()) return null;

  try {
    const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(keyword)}&per_page=1&page=${page}&orientation=portrait&content_filter=high`;
    const res = await fetch(url, {
      headers: { Authorization: `Client-ID ${ACCESS_KEY}` },
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) return null;
    const data = await res.json();
    const photo = data.results?.[0];
    return photo?.urls?.regular ?? null;
  } catch {
    return null;
  }
}
