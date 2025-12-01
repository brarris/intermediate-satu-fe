import Navbar from "../layouts-organisms/Navbar";
import HeroSection from "../layouts-organisms/HeroSection";
import Carousel from "../fragments-molecules/Carousel";
import {
  historyWatch,
  newItems,
  topItems,
  trendItems,
} from "../../data/dataMovies";
import Footer from "../layouts-organisms/Footer";

const Home = () => {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <section className="bg-[#181A1C] text-white w-full px-5 md:px-20 py-5 md:py-10 history-carousel">
        <h3 className="text-2xl md:text-[32px] font-lato font-normal pb-5 md:pb-8">
          Melanjutkan Tontonan Film
        </h3>
        <Carousel items={historyWatch} history />
      </section>
      <Carousel title="Top Rating Film dan Series Hari ini" items={topItems} />
      <Carousel title="Film Trending" items={trendItems} />
      <Carousel title="Rilis Baru" items={newItems} />
      <Footer />
    </div>
  );
};

export default Home;
