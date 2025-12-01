import Navbar from "../layouts-organisms/Navbar";
import HeroSection from "../layouts-organisms/HeroSection";

const Home = () => {
  return (
    <div>
      <Navbar />

      {/* Panggil Hero Section di sini */}
      <HeroSection />

      <main>
        {/* Konten section lainnya (Series list, dll) nanti di sini */}
        <h1 className="text-black">Continue Watching Section</h1>
      </main>
    </div>
  );
};

export default Home;
