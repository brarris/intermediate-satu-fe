import Navbar from "../layouts-organisms/Navbar";

const Home = () => {
  return (
    <div>
      {/* 2. Panggil komponen Navbar di bagian paling atas */}
      <Navbar />

      {/* Konten Halaman Home lainnya di bawah sini */}
      <main>
        <div className="hero-section">
          {/* ... hero content ... */}
          <h1 className="text-white text-center mt-10">
            Selamat Datang di CHILL
          </h1>
        </div>
      </main>
    </div>
  );
};

export default Home;
