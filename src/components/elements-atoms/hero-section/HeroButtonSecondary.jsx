const HeroButtonSecondary = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="btn button-info rounded-[48px] flex justify-center items-center bg-[#22282A] text-white py-[4px] px-[12px] md:py-[7px] md:px-[19px] lg:py-[10px] lg:px-[26px] gap-[4px]"
    >
      <img
        id="info-icon"
        src="/public/assets/svg/hero-section/info-icon.svg"
        alt="an icon for detail info"
      />
      Selengkapnya
    </button>
  );
};

export default HeroButtonSecondary;
