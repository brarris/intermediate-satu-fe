const HeroButtonPrimary = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="btn button-play bg-[#0F1E93] rounded-[48px] text-white py-[4px] px-[12px] md:py-[7px] md:px-[19px] lg:py-[10px] lg:px-[26px]"
    >
      Mulai
    </button>
  );
};

export default HeroButtonPrimary;
