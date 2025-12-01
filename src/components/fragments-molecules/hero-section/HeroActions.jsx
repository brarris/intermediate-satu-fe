import HeroButtonPrimary from "../../elements-atoms/hero-section/HeroButtonPrimary";
import HeroButtonSecondary from "../../elements-atoms/hero-section/HeroButtonSecondary";
import AgeLabel from "../../elements-atoms/hero-section/AgeLabel";
import VolumeButton from "../../elements-atoms/hero-section/VolumeButton";

const HeroActions = () => {
  return (
    <div className="hero-buttons flex justify-between">
      {/* Kumpulan tombol kiri */}
      <div className="button-left flex justify-center text-[12px] md:text-[14px] lg:text-[16px] gap-[8px] md:gap-[9px] lg:gap-[10px]">
        <HeroButtonPrimary />
        <HeroButtonSecondary />
        <AgeLabel />
      </div>

      {/* Tombol kanan (Volume) */}
      <VolumeButton />
    </div>
  );
};

export default HeroActions;
