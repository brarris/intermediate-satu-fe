import AuthLayout from "../layouts-organisms/AuthLayout";
import AuthInput from "../elements-atoms/AuthInput";
import AuthButton from "../elements-atoms/AuthButton";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    // Logika simpan data bisa disini
    alert("Registrasi Berhasil! Silakan Masuk.");
    navigate("/login"); // Redirect ke halaman Login setelah klik Daftar
  };

  return (
    <AuthLayout type="register" title="Daftar" subtitle="Selamat datang!">
      <form onSubmit={handleRegister}>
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
        <AuthInput
          label="Konfirmasi Kata Sandi"
          type="password"
          name="confirmPassword"
          placeholder="Masukkan kata sandi"
          icon="/assets/svg/hidden-pw.svg"
        />

        <div className="mt-8">
          <AuthButton type="submit" variant="primary">
            Daftar
          </AuthButton>
          <p className="text-center text-white text-sm my-3">Atau</p>
          <AuthButton variant="google">
            <span>
              {" "}
              <img src="/assets/svg/google-logo.svg" alt="an logo of Google" />
            </span>{" "}
            Daftar dengan Google
          </AuthButton>
        </div>
      </form>
    </AuthLayout>
  );
}
