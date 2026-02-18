import { getTopNews } from "@/services/news";
import { Article } from "@/types/news";
import SummarizeButton from "@/components/SummarizeButton";


export default async function Home() {
  const articles: Article[] = await getTopNews();

  if (!articles || articles.length === 0) {
    return (
      <main className="min-h-screen bg-gray-100 text-gray-900 p-6">
        <h1 className="text-3xl font-bold">No news available</h1>
      </main>
    );
  }

  const [hero, ...rest] = articles;

  return (
    <main className="min-h-screen bg-gray-100 text-gray-900 px-4 md:px-10 py-6">

      {/* HEADER */}
      <header className="mb-10 border-b border-gray-300 pb-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-black tracking-tight">
          🛡️ AI News Guardian
        </h1>
        <p className="text-gray-600 mt-3 text-lg">
          Understand the news in seconds.
        </p>
      </header>

      {/* HERO ARTICLE */}
      <section className="mb-12">
        <div className="bg-white rounded-xl overflow-hidden shadow-md max-w-5xl mx-auto">

          {/* IMAGE */}
          <img
            src={hero.image || "/fallback.jpg"}
            alt={hero.title}
            className="w-full h-64 md:h-80 object-cover"
          />

          {/* CONTENT */}
          <div className="p-6 text-center">
            <p className="text-sm text-gray-500">
              {hero.source.name}
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mt-3 text-black leading-snug">
              {hero.title}
            </h2>

            <p className="text-gray-700 mt-4 max-w-2xl mx-auto">
              {hero.description}
            </p>

            <a
              href={hero.url}
              target="_blank"
              className="text-blue-600 mt-4 inline-block font-medium"
            >
              Read full article →
            </a>
          </div>
        </div>
      </section>

      {/* NEWS GRID */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">
          📰 Top Stories
        </h2>

        {/* ✅ FIXED GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((article, index) => (
            <div
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition duration-300"
            >

              {/* IMAGE */}
              <img
                src={article.image || "/fallback.jpg"}
                alt={article.title}
                className="w-full h-48 object-cover"
              />

              {/* CONTENT */}
              <div className="p-4">
                <p className="text-xs text-gray-500">
                  {article.source.name}
                </p>

                <h3 className="font-semibold mt-2 text-black leading-snug">
                  {article.title}
                </h3>

                <p className="text-sm text-gray-700 mt-2 line-clamp-3">
                  {article.description}
                </p>

                <a
                  href={article.url}
                  target="_blank"
                  className="text-blue-600 text-sm mt-3 inline-block font-medium"
                >
                  Read more →
                </a>
              <SummarizeButton text={article.description || article.content} />
              </div>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
