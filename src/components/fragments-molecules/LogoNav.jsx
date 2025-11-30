const LogoNav = () => {
  return (
    <div className="wrapper-logo flex items-center justify-center gap-[6px]">
      <img
        className="w-[20px] h-[20px] md:w-[25px] md:h-[25px] lg:w-[30px] lg:h-[30px]"
        src="/assets/svg/logo.svg"
        alt="an icon of logo"
      />
      <p className="hidden md:flex text-[9px] md:text-[20px] leading-[110%] font-normal font-londrina lg:text-[25px]">
        CHILL
      </p>
    </div>
  );
};

export default LogoNav;
