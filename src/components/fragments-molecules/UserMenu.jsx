import DropdownItem from "../elements-atoms/DropdownItem";
import { useState } from "react";

const UserMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = (e) => {
    e.preventDefault();
    setIsOpen(!isOpen);
  };

  return (
    <div className="nav-right flex items-center gap-[4px] md:gap-[12px] lg:gap-[20px]">
      <img
        className="h-[20px] w-[20px] md:h-[30px] md:w-[30px] lg:h-[40px] lg:w-[40px]"
        src="/assets/svg/avatar-profile.svg"
        alt="an icon of avatar profile"
      />
      <ul>
        <li className="relative inline-block">
          {/* Tambahkan onClick event di sini */}
          <a href="#" onClick={toggleDropdown}>
            <img
              className={`arrow-down h-[6px] w-[6px] md:h-[10px] md:w-[10px] lg:h-[14px] lg:w-[14px] transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
              src="/assets/svg/dropdown.svg"
              alt="an icon for dropdown nav"
            />
          </a>

          {/* 3. Render Kondisional: Dropdown hanya muncul jika isOpen === true */}
          {isOpen && (
            <ul className="bg-[#181A1C] absolute right-0 z-50 mt-2 w-48 origin-top-right rounded-md bg-page shadow-lg block">
              <DropdownItem
                href="#"
                iconSrc="/assets/svg/profile-icon.svg"
                label="Profil Saya"
              />
              <DropdownItem
                href="#"
                iconSrc="assets/svg/star-icon.svg"
                label="Ubah Premium"
              />
              <DropdownItem
                href="#"
                iconSrc="assets/svg/logOut-icon.svg"
                label="Keluar"
              />
            </ul>
          )}
        </li>
      </ul>
    </div>
  );
};

export default UserMenu;
