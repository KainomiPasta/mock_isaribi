import Hero from "./Hero";
import News from "./News";

export default async function Home() {

  await wait();


  return (
    <main>
      <header
        className="
          fixed top-0 left-0
          w-full
          z-50
          flex items-center justify-between
          px-8 py-6
          text-white
        "
      >
        {/* Logo */}
        <div className="text-xl font-bold tracking-[0.3em]">
          isaribi
        </div>

        {/* Menu */}
        <nav className="flex gap-8 text-sm tracking-[0.2em]">
          <a href="#">NEWS</a>
          <a href="#">ABOUT</a>
          <a href="#">CONTACT</a>
        </nav>
      </header>

      <Hero />
      <News />
    </main>
  );
}

async function wait() {
  return new Promise((resolve) => {
    setTimeout(resolve, 3000);
  });
}