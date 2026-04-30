import { Link } from "react-router-dom";
import homeContentImg from "../../assets/images/home/home-content-1.jpg";

export default function Home() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <div className="relative min-h-screen">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1554284126-aa88f22d8b74')",
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70" />

        {/* Content */}
        <div className="relative z-10 flex items-center h-screen">
          <div className="max-w-6xl mx-auto px-6 w-full">
            <div className="max-w-2xl text-white">
              <h1 className="text-5xl font-bold leading-tight">
                WORKING OUT IS EASIER <br />
                WHEN YOU’RE NOT ALONE
              </h1>

              <p className="mt-4 text-gray-300">
                Temukan trainer, jaga konsistensi.
              </p>
                
                <Link
                to="/login"
                className="
                    mt-6 inline-block
                        bg-green-500 px-6 py-3 rounded-full
                        font-semibold text-white
                        shadow-[0_0_25px_rgba(34,197,94,0.6)]
                        transition-all duration-300
                        hover:scale-110
                        hover:shadow-[0_0_40px_rgba(34,197,94,0.9)]
                "
                >
                Gabung Sekarang
                </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ===== INTRO SECTION ===== */}
      <section className="bg-black text-white py-24">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          {/* TEXT */}
          <div>
            <h2 className="text-3xl font-bold mb-4">
              WELCOME TO <span className="text-green-400">GYMBUDDY</span>
            </h2>

            <p className="text-gray-400 mb-6">
              Kami membantu kamu tetap konsisten olahraga dengan trainer dan
              program latihan yang tepat. Temukan partner latihan, atur jadwal,
              dan capai tujuan fitness kamu bersama GymBuddy!
            </p>

            <Link
              to="/about"
              className="
                bg-green-500 px-5 py-2 rounded
                hover:bg-green-600 transition inline-block
              "
            >
              Read More
            </Link>
          </div>

          {/* IMAGE */}
          <div className="relative">
            <img
            src={homeContentImg}  
  alt="GymBuddy Content"
  className="rounded-lg"
            />


            {/* Frame Effect */}
            <div className="absolute -top-4 -right-4 w-full h-full border-4 border-green-400" />
          </div>
        </div>
      </section>

      {/* ===== PROGRAM SECTION ===== */}
      <section className="bg-zinc-900 text-white py-24">
        <div className="max-w-6xl mx-auto px-6">
          {/* TITLE */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">
              OUR <span className="text-green-400">PROGRAMS</span>
            </h2>

            <p className="text-gray-400 mt-2">
              Pilih program yang sesuai dengan tujuan latihan kamu
            </p>
          </div>

          {/* CARDS */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* CARD 1 */}
            <div className="relative group overflow-hidden rounded-lg">
              <img
                src="https://images.unsplash.com/photo-1599058917765-a780eda07a3e"
                className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
                alt="Strength Training"
              />
              <div className="absolute inset-0 bg-black/60 flex items-end p-4">
                <h3 className="text-lg font-bold">Strength Training</h3>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="relative group overflow-hidden rounded-lg">
              <img
                src="https://images.unsplash.com/photo-1517963879433-6ad2b056d712"
                className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
                alt="Personal Trainer"
              />
              <div className="absolute inset-0 bg-black/60 flex items-end p-4">
                <h3 className="text-lg font-bold">Personal Trainer</h3>
              </div>
            </div>

            {/* CARD 3 */}
            <div className="relative group overflow-hidden rounded-lg">
              <img
                src="/src/assets/images/home/home-content-1.jpg"
                className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
                alt="Cardio Fitness"
              />
              <div className="absolute inset-0 bg-black/60 flex items-end p-4">
                <h3 className="text-lg font-bold">Cardio & Fitness</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}