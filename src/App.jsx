
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
} from "react-router-dom";

import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import useLocalStorage from "./hooks/useLocalStorage";
import "./App.css";

const initialHabits = [
  { id: 1, name: "Belajar JavaScript", category: "Belajar", icon: "💻", done: true },
  { id: 2, name: "Membaca buku", category: "Pendidikan", icon: "📚", done: false },
  { id: 3, name: "Olahraga", category: "Kesehatan", icon: "🏃", done: true },
  { id: 4, name: "Membaca Al-Qur'an", category: "Spiritual", icon: "📖", done: false },
];

// ==============================
// EXPLORE
// ==============================

function Explore() {
  const [habits, setHabits] = useLocalStorage("habitflow-habits", initialHabits);
  const [filter, setFilter] = useState("Semua");

  const inspirations = [
    { id: 101, name: "Belajar JavaScript", category: "Belajar", icon: "💻", description: "Luangkan waktu untuk belajar coding setiap hari." },
    { id: 102, name: "Membaca buku", category: "Belajar", icon: "📚", description: "Tambah wawasan dengan membaca buku." },
    { id: 103, name: "Belajar bahasa Inggris", category: "Belajar", icon: "🌎", description: "Latih kosakata dan kemampuan bahasa Inggris." },
    { id: 104, name: "Olahraga pagi", category: "Kesehatan", icon: "🏃", description: "Biasakan tubuh tetap aktif dan sehat." },
    { id: 105, name: "Minum air putih", category: "Kesehatan", icon: "💧", description: "Jaga kebutuhan cairan tubuh setiap hari." },
    { id: 106, name: "Membaca Al-Qur'an", category: "Spiritual", icon: "📖", description: "Luangkan waktu untuk membaca Al-Qur'an." },
    { id: 107, name: "Berdoa", category: "Spiritual", icon: "🤲", description: "Awali dan akhiri aktivitas dengan berdoa." },
    { id: 108, name: "Merapikan kamar", category: "Produktivitas", icon: "🧹", description: "Jaga lingkungan tetap bersih dan nyaman." },
  ];

  const categories = [
    "Semua",
    "Belajar",
    "Kesehatan",
    "Spiritual",
    "Produktivitas",
  ];

  const filteredInspirations =
    filter === "Semua"
      ? inspirations
      : inspirations.filter((item) => item.category === filter);

  function addInspiration(item) {
    const alreadyExists = habits.some(
      (habit) => habit.name.toLowerCase() === item.name.toLowerCase()
    );

    if (alreadyExists) {
      alert("Kebiasaan ini sudah ada di daftar kamu!");
      return;
    }

    setHabits((current) => [
      ...current,
      {
        id: Date.now(),
        name: item.name,
        category: item.category,
        icon: item.icon,
        done: false,
      },
    ]);

    alert("Berhasil ditambahkan ke kebiasaan kamu!");
  }

  return (
    <main className="main-content">
      <header className="topbar">
        <div>
          <p className="eyebrow">DISCOVER YOUR POTENTIAL</p>
          <h1>Explore Habits ✨</h1>
          <p>Temukan inspirasi untuk membangun kebiasaan baik.</p>
        </div>
      </header>

      <section className="welcome-card" style={{ marginTop: "25px" }}>
        <div>
          <p className="eyebrow">START YOUR JOURNEY 🚀</p>
          <h2>
            Perubahan besar
            <br />
            dimulai dari langkah kecil.
          </h2>
          <p>Pilih kebiasaan positif dan mulai hari ini.</p>
        </div>
        <div className="welcome-icon">🌱</div>
      </section>

      <section style={{ marginTop: "30px" }}>
        <div className="panel-heading">
          <div>
            <h2>Jelajahi Kategori</h2>
            <p>Pilih kategori kebiasaan yang kamu inginkan.</p>
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", margin: "20px 0" }}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              style={{
                padding: "10px 18px",
                borderRadius: "10px",
                border: "1px solid #45415f",
                cursor: "pointer",
                background: filter === category ? "#8955d8" : "#202033",
                color: "#fff",
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
            gap: "18px",
          }}
        >
          {filteredInspirations.map((item) => {
            const added = habits.some(
              (habit) => habit.name.toLowerCase() === item.name.toLowerCase()
            );

            return (
              <article
                key={item.id}
                className="panel"
                style={{
                  padding: "22px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div style={{ fontSize: "35px" }}>{item.icon}</div>
                <small style={{ color: "#a99bc9" }}>{item.category}</small>
                <h3 style={{ margin: 0 }}>{item.name}</h3>
                <p style={{ color: "#aeb5d0", lineHeight: 1.6 }}>
                  {item.description}
                </p>
                <button
                  className="add-button"
                  onClick={() => addInspiration(item)}
                  disabled={added}
                  style={{
                    marginTop: "auto",
                    opacity: added ? 0.6 : 1,
                    cursor: added ? "not-allowed" : "pointer",
                  }}
                >
                  {added ? "✓ Sudah Ditambahkan" : "+ Tambahkan"}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <p style={{ marginTop: "30px" }}>
        <Link to="/">← Kembali ke Dashboard</Link>
      </p>
    </main>
  );
}

// ==============================
// HABIT DETAIL
// ==============================

function HabitDetail() {
  const { id } = useParams();
  const [habits] = useLocalStorage("habitflow-habits", initialHabits);

  const habit = habits.find((item) => String(item.id) === id);

  if (!habit) {
    return (
      <main className="main-content">
        <h1>Kebiasaan Tidak Ditemukan</h1>
        <p>Maaf, kebiasaan yang kamu cari tidak tersedia.</p>
        <Link to="/">← Kembali ke Dashboard</Link>
      </main>
    );
  }

  return (
    <main className="main-content">
      <header className="topbar">
        <div>
          <p className="eyebrow">HABIT DETAILS</p>
          <h1>Detail Kebiasaan</h1>
          <p>Informasi lengkap kebiasaanmu.</p>
        </div>
      </header>

      <section className="panel" style={{ marginTop: "25px", padding: "30px" }}>
        <div style={{ fontSize: "60px", marginBottom: "15px" }}>
          {habit.icon}
        </div>

        <h2>{habit.name}</h2>
        <p style={{ color: "#aeb5d0", marginTop: "10px" }}>
          Kategori: {habit.category}
        </p>

        <div style={{ marginTop: "25px" }}>
          <p className="eyebrow">STATUS KEBIASAAN</p>
          <h3 style={{ color: habit.done ? "#4ade80" : "#fbbf24" }}>
            {habit.done ? "✓ Selesai" : "○ Belum Selesai"}
          </h3>
        </div>

        <p style={{ marginTop: "25px" }}>
          <Link to="/manage">Kelola Kebiasaan →</Link>
        </p>
      </section>

      <p style={{ marginTop: "25px" }}>
        <Link to="/">← Kembali ke Dashboard</Link>
      </p>
    </main>
  );
}

// ==============================
// MANAGE
// ==============================

function Manage() {
  const [habits, setHabits] = useLocalStorage("habitflow-habits", initialHabits);
  const [newName, setNewName] = useState("");

  function addHabit(event) {
    event.preventDefault();
    const name = newName.trim();

    if (!name) {
      alert("Nama kebiasaan tidak boleh kosong!");
      return;
    }

    if (habits.some((habit) => habit.name.toLowerCase() === name.toLowerCase())) {
      alert("Kebiasaan tersebut sudah ada!");
      return;
    }

    setHabits((current) => [
      ...current,
      { id: Date.now(), name, category: "Lainnya", icon: "⭐", done: false },
    ]);

    setNewName("");
  }

  function toggleHabit(id) {
    setHabits((current) =>
      current.map((habit) =>
        habit.id === id ? { ...habit, done: !habit.done } : habit
      )
    );
  }

  function editHabit(id) {
    const habit = habits.find((item) => item.id === id);
    if (!habit) return;

    const result = prompt("Ubah nama kebiasaan:", habit.name);
    if (result === null) return;

    const name = result.trim();

    if (!name) {
      alert("Nama kebiasaan tidak boleh kosong!");
      return;
    }

    if (
      habits.some(
        (item) => item.id !== id && item.name.toLowerCase() === name.toLowerCase()
      )
    ) {
      alert("Nama kebiasaan sudah digunakan!");
      return;
    }

    setHabits((current) =>
      current.map((item) => (item.id === id ? { ...item, name } : item))
    );
  }

  function deleteHabit(id) {
    if (!confirm("Yakin ingin menghapus kebiasaan ini?")) return;
    setHabits((current) => current.filter((habit) => habit.id !== id));
  }

  return (
    <main className="main-content">
      <header className="topbar">
        <div>
          <p className="eyebrow">HABIT MANAGEMENT</p>
          <h1>Manage Habits</h1>
          <p>Kelola semua kebiasaan baikmu di sini.</p>
        </div>
      </header>

      <section className="panel" style={{ marginTop: "25px" }}>
        <div className="panel-heading">
          <div>
            <h2>Tambah Kebiasaan</h2>
            <p>Mulai bangun rutinitas positif.</p>
          </div>
        </div>

        <form onSubmit={addHabit} className="habit-tools">
          <input
            className="search-input"
            type="text"
            placeholder="Masukkan nama kebiasaan..."
            value={newName}
            onChange={(event) => setNewName(event.target.value)}
          />
          <button className="add-button" type="submit">+ Tambah</button>
        </form>
      </section>

      <section className="panel" style={{ marginTop: "25px" }}>
        <div className="panel-heading">
          <div>
            <h2>Daftar Kebiasaan</h2>
            <p>Total {habits.length} kebiasaan tersimpan.</p>
          </div>
        </div>

        <div className="habit-list">
          {habits.length > 0 ? (
            habits.map((habit) => (
              <div className="habit-item" key={habit.id}>
                <div className="habit-icon">{habit.icon}</div>

                <div className="habit-info">
                  <strong className={habit.done ? "done" : ""}>{habit.name}</strong>
                  <small>{habit.category}</small>
                </div>

                <button
                  className={`check-button ${habit.done ? "checked" : ""}`}
                  onClick={() => toggleHabit(habit.id)}
                  aria-label={`Ubah status ${habit.name}`}
                >
                  {habit.done ? "✓" : ""}
                </button>

                <button
                  className="action-button edit-button"
                  onClick={() => editHabit(habit.id)}
                >
                  Edit
                </button>

                <button
                  className="action-button delete-button"
                  onClick={() => deleteHabit(habit.id)}
                >
                  Hapus
                </button>
              </div>
            ))
          ) : (
            <p className="empty-message">
              Belum ada kebiasaan. Tambahkan kebiasaan pertamamu!
            </p>
          )}
        </div>
      </section>

      <p style={{ marginTop: "25px" }}>
        <Link to="/">← Kembali ke Dashboard</Link>
      </p>
    </main>
  );
}

// ==============================
// NOT FOUND
// ==============================

function NotFound() {
  return (
    <main className="main-content">
      <h1>404 - Halaman Tidak Ditemukan</h1>
      <p>Maaf, halaman yang kamu cari tidak tersedia.</p>
      <Link to="/">Kembali ke Dashboard</Link>
    </main>
  );
}

// ==============================
// APP
// ==============================

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/explore/:id" element={<HabitDetail />} />
        <Route path="/manage" element={<Manage />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
