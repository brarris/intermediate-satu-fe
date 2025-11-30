import AuthLayout from "../layouts-organisms/AuthLayout";
import AuthInput from "../elements-atoms/AuthInput";
import AuthButton from "../elements-atoms/AuthButton";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/home");
  };
  return (
    <AuthLayout type="login" title="Masuk" subtitle="Selamat datang kembali!">
      <form onSubmit={handleLogin}>
        <AuthInput
          label="Username"
          type="text"
          name="username"
          placeholder="Masukkan username"
        />
        <AuthInput
          label="Kata Sandi"
          type="password"
          name="password"
          placeholder="Masukkan kata sandi"
          icon="/assets/svg/hidden-pw.svg"
        />

        <div className="flex justify-end mb-[20px] md:mb-[29px] xl:mb-[38px]">
          <Link
            to="#"
            className="text-gray-300 text-[10px] md:text-[13px] xl:text-[16px] hover:text-white"
          >
            Lupa kata sandi?
          </Link>
        </div>

        <AuthButton type="submit" variant="primary">
          Masuk
        </AuthButton>
        <p className="text-center text-[#9D9EA1] text-[10px] md:text-[12px] xl:text-[14px] my-[4px]">
          Atau
        </p>
        <AuthButton variant="google">
          <span>
            <img src="/assets/svg/google-logo.svg" alt="an logo of Google" />
          </span>{" "}
          Masuk dengan Google
        </AuthButton>
      </form>
    </AuthLayout>
  );
}
