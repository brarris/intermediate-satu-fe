const AuthButton = ({
  children,
  variant = "primary",
  onClick,
  type = "button",
}) => {
  const baseStyle =
    "w-full py-[8px] md:py-[11px] xl:py-[14px] rounded-full font-bold transition duration-300";

  const styles = {
    primary:
      "bg-[#3D4142] font-semibold text-white text-[10px] md:text-[13px] xl:text-[16px] h-[30px] md:h-[40px] xl:h-[50px] hover:bg-gray-600 flex items-center justify-center",
    google:
      "bg-transparent border border-[#E7E3FC3B] text-white flex items-center justify-center gap-2 text-[10px] md:text-[13px] xl:text-[16px] h-[30px] md:h-[40px] xl:h-[50px] hover:bg-gray-800",
  };

  return (
    <button
      type={type}
      className={`${baseStyle} ${styles[variant]}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default AuthButton;
