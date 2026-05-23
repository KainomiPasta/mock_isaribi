
import NewsCard from "./NewsCard";

const newsList = [
  {
    title: "New Creative Project",
    date: "2026.05.18",
    image: "/news1.jpg",
  },
  {
    title: "Entertainment Research",
    date: "2026.05.18",
    image: "/news2.jpg",
  },
  {
    title: "Digital Innovation",
    date: "2026.05.18",
    image: "/news3.jpg",
  },
];

export default function News() {
  return (
    <section className="bg-white py-32 px-6 text-black">
      <div className="max-w-7xl mx-auto">

        {/* Title */}
        <p className="text-sm tracking-[0.4em] text-gray-500">
          NEWS
        </p>

        <h2 className="text-5xl font-bold mt-4">
          Latest Updates
        </h2>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-10 mt-16">

          {
            newsList.map((item) => (
                <NewsCard
                title={item.title}
                date={item.date}
                image={item.image}
                />
            ))
         }

        </div>
      </div>
    </section>
  );
}
              