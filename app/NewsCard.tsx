type NewsCardProps = {
  title: string;
  date: string;
  image: string;
};

export default function NewsCard({
  title,
  date,
  image,
}: NewsCardProps) {
    return (
        <article className="group cursor-pointer fade-up">

      <div className="overflow-hidden rounded-[2rem]">
        <img
          src={image}
          alt={title}
          className="
            w-full h-[420px]
            object-cover
            transition duration-700
            group-hover:scale-105
          "
        />
      </div>

      <p className="mt-6 text-sm text-gray-500">
        {date}
      </p>

      <h3 className="text-2xl font-semibold mt-3">
        {title}
      </h3>

    </article>
  );
}