import LogoNav from "../fragments-molecules/LogoNav";
import NavMenu from "../fragments-molecules/NavMenu";
import UserMenu from "../fragments-molecules/UserMenu";

const Navbar = () => {
  return (
    <header className="bg-[#181A1C] text-white sticky top-0 z-50">
      <nav className="flex justify-between mx-[20px] md:mx-[40px] lg:mx-[60px]">
        {/* Bagian Kiri: Logo + Menu */}
        <div className="nav-left flex items-center gap-[0px] py-[11px] md:py-[16px] lg:py-[21px]">
          <LogoNav />
          <NavMenu />
        </div>

        {/* Bagian Kanan: Avatar + Dropdown */}
        <UserMenu />
      </nav>
    </header>
  );
};

export default Navbar;
