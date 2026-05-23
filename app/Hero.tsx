export default function Hero() {
    return (
              <section className="relative h-screen overflow-hidden fade-up">
        <img src="/aaa.jpg" alt="Hero Image"
             className="absolute inset-0 w-full h-full object-cover" />
     
        <div className="absolute inset-0 bg-black/40" />

        <div className="
                relative z-10
                h-full
                flex flex-col
                items-center justify-center
                text-white
                "
          >
          <p className="tracking-[0.4em] text-sm">
            ISARIBI with
          </p>
          <h1 className="text-6xl md:text-8xl font-bold leading-tight mt-6 text-center">
            Building
          <br />
            New Worlds
          </h1>

          <p className="mt-8 text-lg text-gray-200">
            世界中に感動体験を届ける
          </p>
        </div>
      </section>
    );
}