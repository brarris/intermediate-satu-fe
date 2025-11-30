import { useState } from "react";

const AuthInput = ({ label, type, placeholder, name, icon }) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleTogglePassword = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  const inputType = type === "password" && isPasswordVisible ? "text" : type;

  return (
    <div className="flex flex-col mb-[20px] md:mb-[29px] xl:mb-[38px]">
      <label
        htmlFor={name}
        className="text-white text-[10px] md:text-[14px] xl:text-[16px] mb-[4px] md:mb-[5px] xl:mb-[6px] font-medium"
      >
        {label}
      </label>

      <div className="relative w-full">
        <input
          type={inputType}
          name={name}
          id={name}
          className="bg-transparent border border-[#E7E3FC3B] text-white rounded-[12px] md:rounded-[18px] xl:rounded-[24px] py-[7px] md:py-[10px] xl:py-[14px] px-[10px] md:px-[15px] xl:px-[20px] focus:outline-none focus:border-blue-500 w-full placeholder-[#C1C2C4] placeholder:text-[10px] placeholder:md:text-[13px] placeholder:xl:text-[16px] h-[28px] md:h-[39px] xl:h-[50px] pr-[35px] md:pr-[45px]"
          placeholder={placeholder}
        />

        {icon && (
          <div
            onClick={handleTogglePassword}
            className="absolute right-[10px] md:right-[15px] top-1/2 -translate-y-1/2 cursor-pointer flex items-center"
          >
            <img
              src={icon}
              alt="toggle visibility"
              className="w-[14px] h-[14px] md:w-[18px] md:h-[18px] xl:w-[24px] xl:h-[24px]"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthInput;
