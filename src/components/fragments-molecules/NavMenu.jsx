import NavLink from "../elements-atoms/NavLink";

const NavMenu = () => {
  return (
    <ul className="flex text-[10px] ml-[12px] md:ml-[24px] lg:ml-[48px] md:text-[12px] lg:text-[16px] gap-[12px] md:gap-[24px] lg:gap-[48px] font-normal leading-[140%] tracking-[0.2px] py-[10px]">
      <NavLink href="#">Series</NavLink>
      <NavLink href="#">Film</NavLink>
      <NavLink href="#">Daftar Saya</NavLink>
    </ul>
  );
};

export default NavMenu;
