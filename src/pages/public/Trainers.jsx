import { Link } from "react-router-dom";

// IMPORT ASSETS (WAJIB DI VITE)
import trainerBg from "../../assets/images/trainer/trainer-bg.jpg";
import trainerContent from "../../assets/images/trainer/trainer-conten.jpg";
import trainer1 from "../../assets/images/trainer/trainer-1.jpeg";
import trainer2 from "../../assets/images/trainer/trainer-2.png";
import trainer3 from "../../assets/images/trainer/trainer-3.jpeg";
import joinBg from "../../assets/images/trainer/conten-traine-2.jpg";

export default function Trainer() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative h-[60vh] flex items-center justify-center text-center text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${trainerBg})` }}
        />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold">
            Personal Trainer GymBuddy
          </h1>
          <p className="text-gray-400 mt-2">
            Fitness Trainer / Personal Trainer
          </p>
        </div>
      </section>

      <div className="bg-black text-white min-h-screen">
        {/* ===== INTRO ===== */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={trainerContent}
                className="rounded-lg shadow-lg w-full object-cover h-[500px]"
                alt="Trainer"
              />
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-6 leading-tight">
                Nge-gym lebih efektif bareng{" "}
                <span className="text-green-400">Personal Trainer!</span>
              </h2>

              <p className="text-gray-400 mb-4 leading-relaxed">
                Setiap orang memiliki tujuan fitness yang berbeda, tapi tidak semua orang tahu
                cara yang tepat untuk mencapainya. Personal Trainer kami hadir untuk membantu
                mengarahkan setiap langkah latihanmu agar lebih terstruktur dan efektif.
              </p>

              <p className="text-gray-400 mb-4 leading-relaxed">
                Dengan pengalaman dan terpercaya, trainer kami mampu
                menyusun program latihan yang sesuai dengan kebutuhanmu, sekaligus memberikan
                motivasi agar kamu tetap konsisten.
              </p>

              <p className="text-gray-400 mb-4 leading-relaxed">
                Setiap perkembangan latihanmu akan dipantau secara berkala, sehingga kamu bisa
                memahami progres tubuhmu dan membangun kepercayaan diri di setiap sesi latihan.
              </p>

              <p className="text-gray-400 leading-relaxed">
                Bersama GymBuddy, kamu bisa mencapai hasil yang lebih maksimal dalam waktu
                yang lebih efisien.
              </p>
            </div>
          </div>
        </section>

        {/* ===== TITLE ===== */}
        <section className="pt-28 pb-16 text-center">
          <h1 className="text-4xl font-bold">
            Temukan{" "}
            <span className="text-green-400">Personal Trainer</span> terbaik
            untukmu
          </h1>
          <p className="text-gray-400 mt-2">
            Temukan trainer terbaik sesuai kebutuhanmu
          </p>
        </section>

        {/* ===== GRID TRAINER ===== */}
        <section className="pb-20">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
            {[
              { img: trainer2, name: "Fadhel Setiawan", role: "Strength Coach" },
              { img: trainer1, name: "M. Arif Rachman", role: "Weight Loss Coach" },
              { img: trainer3, name: "Gusti Caesar Yuliawan", role: "Hypertrophy Coach" },
            ].map((t, i) => (
              <div
                key={i}
                className="bg-zinc-900 rounded-xl overflow-hidden group hover:scale-105 transition duration-300 shadow-lg"
              >
                <div className="overflow-hidden">
                  <img
                    src={t.img}
                    className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
                    alt={t.name}
                  />
                </div>

                <div className="p-5 text-center">
                  <h3 className="text-lg font-semibold pb-2">{t.name}</h3>
                  <p className="text-green-400 text-sm">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== JOIN NOW ===== */}
        <section className="pt-20 pb-16 text-center">
          <div className="max-w-6xl mx-auto px-6">
            <div className="relative rounded-2xl overflow-hidden h-[220px]">
              <div
                className="absolute inset-0 bg-cover bg-center transition duration-500 hover:scale-105"
                style={{ backgroundImage: `url(${joinBg})` }}
              />
              <div className="absolute inset-0 bg-black/70" />

              <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
                <p className="text-xs text-gray-300 mb-1 uppercase tracking-widest">
                  Join Now
                </p>

                <h2 className="text-xl md:text-2xl font-bold mb-2">
                  Mulai perjalanan fitness kamu sekarang
                </h2>

                <Link
                  to="/login"
                  className="
                    mt-4 inline-block
                        bg-green-500 px-6 py-3 rounded-full
                        font-semibold text-white
                        shadow-[0_0_25px_rgba(34,197,94,0.6)]
                        transition-all duration-300
                        hover:scale-110
                        hover:shadow-[0_0_40px_rgba(34,197,94,0.9)]
                  "
                >
                  Mulai Sekarang
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}