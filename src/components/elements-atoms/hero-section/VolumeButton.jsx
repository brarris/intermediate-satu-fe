const VolumeButton = () => {
  return (
    <button className="button-volume w-[12px] h-[12px] md:w-[15px] md:h-[15px] lg:w-[18px] lg:h-[18px]">
      <img
        id="btn-volume"
        src="/public/assets/svg/hero-section/muted-icon.svg"
        alt="an icon for muted sound volume"
      />
    </button>
  );
};

export default VolumeButton;
