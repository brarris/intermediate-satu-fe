import HeroText from "../fragments-molecules/hero-section/HeroText";
import HeroActions from "../fragments-molecules/hero-section/HeroActions";

const HeroSection = () => {
  return (
    <section
      className="relative hero-section object-cover bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/public/assets/images/hero-bg.png')" }}
    >
      <div
        className="relative z-10 hero-content pb-[40px] md:pb-[60px] lg:pb-[80px] pt-[67px] md:pt-[170.5px] lg:pt-[274px] pl-[20px] pr-[20px] md:pl-[50px] md:pr-[50px] lg:pl-[80px] lg:pr-[80px]"
        style={{
          background: `linear-gradient(
            180deg,
            rgba(0, 0, 0, 0) 16.89%,
            rgba(16, 18, 19, 0.86) 59.37%,
            #181a1c 100%
          )`,
        }}
      >
        <HeroText />
        <HeroActions />
      </div>
    </section>
  );
};

export default HeroSection;
