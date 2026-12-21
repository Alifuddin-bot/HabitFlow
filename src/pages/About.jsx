
import { Link } from "react-router-dom";

function About() {
  const features = [
    {
      icon: "🎯",
      title: "Bangun Kebiasaan",
      description:
        "Buat dan atur kebiasaan positif yang ingin kamu lakukan setiap hari.",
    },
    {
      icon: "📊",
      title: "Pantau Progress",
      description:
        "Lihat perkembangan kebiasaan dan ketahui seberapa konsisten kamu.",
    },
    {
      icon: "🚀",
      title: "Tingkatkan Produktivitas",
      description:
        "Kelola aktivitas harian agar waktu bisa digunakan lebih baik.",
    },
  ];

  return (
    <main className="main-content">
      <header className="topbar">
        <div>
          <p className="eyebrow">GET TO KNOW US</p>
          <h1>Tentang HabitFlow 👋</h1>
          <p>Kenali platform sederhana untuk membangun kebiasaan baik.</p>
        </div>
      </header>

      <section
        className="welcome-card"
        style={{
          marginTop: "25px",
          minHeight: "230px",
        }}
      >
        <div>
          <p className="eyebrow">ABOUT OUR APPLICATION</p>
          <h2>
            Small Habits,
            <br />
            Big Changes.
          </h2>
          <p style={{ maxWidth: "550px" }}>
            HabitFlow membantu kamu membangun rutinitas positif,
            mengatur aktivitas harian, dan memantau perkembangan
            secara konsisten.
          </p>
        </div>

        <div className="welcome-icon">🌱</div>
      </section>

      <section style={{ marginTop: "35px" }}>
        <div className="panel-heading">
          <div>
            <p className="eyebrow">WHAT WE OFFER</p>
            <h2 style={{ marginTop: "8px" }}>Apa yang Bisa Kamu Lakukan?</h2>
            <p>Fitur utama yang tersedia di HabitFlow.</p>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
            gap: "18px",
            marginTop: "20px",
          }}
        >
          {features.map((feature, index) => (
            <article
              className="stat-card"
              key={index}
              style={{
                minHeight: "190px",
                padding: "25px",
              }}
            >
              <div style={{ fontSize: "35px", marginBottom: "18px" }}>
                {feature.icon}
              </div>

              <h3 style={{ fontSize: "16px", marginBottom: "10px" }}>
                {feature.title}
              </h3>

              <p style={{ lineHeight: "1.7" }}>
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="panel"
        style={{
          marginTop: "25px",
          padding: "28px",
        }}
      >
        <p className="eyebrow">OUR PHILOSOPHY</p>

        <h2 style={{ marginTop: "12px", fontSize: "22px" }}>
          Mulai dari Hal Kecil ✨
        </h2>

        <p style={{ lineHeight: "1.8", marginTop: "12px" }}>
          Kesuksesan tidak selalu berasal dari perubahan besar.
          Kebiasaan kecil yang dilakukan secara konsisten dapat
          membantu menciptakan perubahan positif dalam kehidupan.
        </p>

        <Link
          to="/"
          className="add-button"
          style={{
            display: "inline-block",
            textDecoration: "none",
            marginTop: "22px",
          }}
        >
          Kembali ke Dashboard →
        </Link>
      </section>

      <footer>
        © 2026 HabitFlow. Build Better Habits.
      </footer>
    </main>
  );
}

export default About;
