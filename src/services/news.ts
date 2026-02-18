export async function getTopNews() {
  const API_KEY = process.env.GNEWS_API_KEY;

  const res = await fetch(
    `https://gnews.io/api/v4/top-headlines?country=in&max=12&apikey=${API_KEY}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    const errorText = await res.text();
    console.error("GNews Error:", errorText);
    throw new Error("Failed to fetch news");
  }

  const data = await res.json();
  return data.articles;
}
