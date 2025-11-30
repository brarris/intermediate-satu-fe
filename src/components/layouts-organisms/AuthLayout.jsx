import { Link } from "react-router-dom";

export default function AuthLayout({ title, subtitle, children, type }) {
  const bgImage =
    type === "register"
      ? "/assets/images/regist-bg.jpg"
      : "/assets/images/login-bg.jpg";

  return (
    <main
      style={{ backgroundImage: `url(${bgImage})` }}
      className="bg-cover min-h-screen w-full bg-center flex items-center justify-center relative bg-black/30 bg-blend-darken"
    >
      {/* Card Container */}
      <div className="bg-[#181A1CD6] relative z-10 mx-[27px] w-full max-w-[530px] rounded-[8px] md:rounded-[12px] xl:rounded-[16px] p-[30px] md:p-[40px] text-center border border-gray-700 shadow-2xl">
        {/* Logo Section */}
        <div className="flex items-center justify-center gap-[2px] md:gap-[3px] xl:gap-[4px] mb-[20px] md:mb-[29px] xl:mb-[38px]">
          <img
            className="md:w-[35px] md:h-[30px] xl:w-[40px] xl:h-[35px]"
            src="/assets/svg/logo.svg"
            alt="Logo Chill"
          />
          <p className="font-londrina text-white font-bold text-[29px] leading-[110%] md:text-[39px] xl:text-[49px]">
            CHILL
          </p>
        </div>

        {/* Title Section */}
        <div className="mb-[20px] md:mb-[29px] xl:mb-[38px] text-white">
          <h1 className="text-white text-[18px] md:text-[25px] xl:text-[32px] font-lato font-bold leading-[140%] tracking-[0.2px]">
            {title}
          </h1>
          <p className="text-white mt-[4px] text-[10px] md:text-[13px] xl:text-[16px] font-lato font-normal leading-[140%] tracking-[0.2px]">
            {subtitle}
          </p>
        </div>

        {/* Form Content */}
        <div className="text-left">{children}</div>

        {/* Footer Link (Navigasi Login <-> Daftar) */}
        <div className="mt-4 text-gray-400 text-sm">
          {type === "login" ? (
            <p>
              Belum punya akun?{" "}
              <Link
                to="/register"
                className="text-white font-bold hover:underline"
              >
                Daftar
              </Link>
            </p>
          ) : (
            <p>
              Sudah punya akun?{" "}
              <Link to="/login" className="text-white hover:underline">
                Masuk
              </Link>
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
