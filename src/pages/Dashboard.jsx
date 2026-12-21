import { useState } from "react";
import { Link } from "react-router-dom";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import useLocalStorage from "../hooks/useLocalStorage";
import useRandomQuote from "../hooks/useRandomQuote";

ChartJS.register(ArcElement, Tooltip, Legend);

function Dashboard() {
  const [habits, setHabits] = useLocalStorage("habitflow-habits", [
    { id: 1, name: "Belajar JavaScript", category: "Belajar", icon: "💻", done: true },
    { id: 2, name: "Membaca buku", category: "Pendidikan", icon: "📚", done: false },
    { id: 3, name: "Olahraga", category: "Kesehatan", icon: "🏃", done: true },
    { id: 4, name: "Membaca Al-Qur'an", category: "Spiritual", icon: "📖", done: false },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Semua");

  const { quote, loading, error, fetchQuote } = useRandomQuote();

  const completed = habits.filter((habit) => habit.done).length;
  const remaining = habits.length - completed;

  const progress = habits.length
    ? Math.round((completed / habits.length) * 100)
    : 0;

  const chartData = {
    labels: ["Selesai", "Belum selesai"],
    datasets: [
      {
        data: [completed, remaining],
        backgroundColor: ["#8b7cf6", "#343b60"],
        borderWidth: 0,
        hoverOffset: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#c5c9df",
          padding: 20,
        },
      },
    },
  };

  const filteredHabits = habits.filter((habit) => {
    const matchSearch = habit.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      filter === "Semua" || habit.category === filter;

    return matchSearch && matchCategory;
  });

  function addHabit() {
    const name = prompt("Masukkan nama kebiasaan:");
    if (name === null) return;

    const cleanName = name.trim();

    if (!cleanName) {
      alert("Nama kebiasaan tidak boleh kosong!");
      return;
    }

    if (
      habits.some(
        (habit) => habit.name.toLowerCase() === cleanName.toLowerCase()
      )
    ) {
      alert("Kebiasaan tersebut sudah ada!");
      return;
    }

    setHabits((current) => [
      ...current,
      {
        id: Date.now(),
        name: cleanName,
        category: "Lainnya",
        icon: "⭐",
        done: false,
      },
    ]);

    alert("Kebiasaan berhasil ditambahkan!");
  }

  function toggleHabit(id) {
    setHabits((current) =>
      current.map((habit) =>
        habit.id === id
          ? { ...habit, done: !habit.done }
          : habit
      )
    );
  }

  function editHabit(id) {
    const habit = habits.find((item) => item.id === id);
    if (!habit) return;

    const newName = prompt("Ubah nama kebiasaan:", habit.name);
    if (newName === null) return;

    const cleanName = newName.trim();

    if (!cleanName) {
      alert("Nama kebiasaan tidak boleh kosong!");
      return;
    }

    if (
      habits.some(
        (item) =>
          item.id !== id &&
          item.name.toLowerCase() === cleanName.toLowerCase()
      )
    ) {
      alert("Nama kebiasaan tersebut sudah digunakan!");
      return;
    }

    setHabits((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, name: cleanName }
          : item
      )
    );

    alert("Kebiasaan berhasil diubah!");
  }

  function deleteHabit(id) {
    if (!confirm("Yakin ingin menghapus kebiasaan ini?")) return;

    setHabits((current) =>
      current.filter((item) => item.id !== id)
    );
  }

  return (
    <main className="app">
      <aside className="sidebar">
        <h2 className="logo">
          Habit<span>Flow.</span>
        </h2>

        <p className="menu-label">MENU</p>

        <nav>
          <Link className="nav-link active" to="/">▦ Dashboard</Link>
          <Link className="nav-link" to="/explore">⌕ Explore</Link>
          <Link className="nav-link" to="/manage">✓ Kebiasaan</Link>
          <a className="nav-link" href="#progress">▤ Progress</a>
          <Link className="nav-link" to="/about">ⓘ About</Link>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">A</div>
          <div>
            <strong>My Profile</strong>
            <p>Habit Builder</p>
          </div>
        </div>
      </aside>

      <section className="main-content" id="dashboard">
        <header className="topbar">
          <div>
            <p className="eyebrow">YOUR PERSONAL HABIT TRACKER</p>
            <h1>Dashboard</h1>
          </div>
          <div className="date-label">📅 My Daily Routine</div>
        </header>

        <section className="welcome-card">
          <div>
            <p className="eyebrow">WELCOME BACK 👋</p>
            <h2>
              Bangun kebiasaan baik,
              <br />
              mulai dari hari ini.
            </h2>
            <p>Langkah kecil hari ini adalah kemajuan untuk esok.</p>
          </div>
          <div className="welcome-icon">🎯</div>
        </section>

        <section
          style={{
            background: "#202544",
            padding: "22px",
            borderRadius: "16px",
            margin: "22px 0",
            border: "1px solid #343b60",
          }}
        >
          <p className="eyebrow">✨ DAILY MOTIVATION</p>

          {loading ? (
            <p style={{ color: "#b8bcd0" }}>
              Sedang mengambil motivasi...
            </p>
          ) : error ? (
            <div>
              <p style={{ color: "#ff9eae" }}>{error}</p>
              <button className="add-button" onClick={fetchQuote}>
                Coba Lagi
              </button>
            </div>
          ) : quote ? (
            <div>
              <h3 style={{ color: "#fff", marginBottom: "10px" }}>
                "{quote.quote}"
              </h3>
              <p style={{ color: "#aeb5d0" }}>— {quote.author}</p>
              <button
                className="add-button"
                onClick={fetchQuote}
                style={{ marginTop: "15px" }}
              >
                Motivasi Lain ↻
              </button>
            </div>
          ) : null}
        </section>

        <section className="stats-grid">
          <article className="stat-card">
            <span>Total Kebiasaan</span>
            <strong>{habits.length}</strong>
            <small>📌 Kebiasaan aktif</small>
          </article>

          <article className="stat-card">
            <span>Selesai Hari Ini</span>
            <strong>{completed}</strong>
            <small>✅ Sudah dilakukan</small>
          </article>

          <article className="stat-card">
            <span>Progress Hari Ini</span>
            <strong>{progress}%</strong>
            <small>🚀 Terus berkembang</small>
          </article>
        </section>

        <section className="content-grid">
          <article className="panel habits-panel" id="habits">
            <div className="panel-heading">
              <div>
                <h2>Kebiasaan Saya</h2>
                <p>Checklist rutinitas harianmu.</p>
              </div>
              <button className="add-button" onClick={addHabit}>
                + Tambah
              </button>
            </div>

            <div className="habit-tools">
              <input
                type="text"
                placeholder="🔍 Cari kebiasaan..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="search-input"
              />

              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                className="filter-select"
              >
                <option value="Semua">Semua Kategori</option>
                <option value="Belajar">Belajar</option>
                <option value="Pendidikan">Pendidikan</option>
                <option value="Kesehatan">Kesehatan</option>
                <option value="Spiritual">Spiritual</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>

            <div className="habit-list">
              {filteredHabits.length > 0 ? (
                filteredHabits.map((habit) => (
                  <div className="habit-item" key={habit.id}>
                    <div className="habit-icon">{habit.icon}</div>

                    <Link
                      className="habit-info"
                      to={`/explore/${habit.id}`}
                      style={{
                        color: "inherit",
                        textDecoration: "none",
                      }}
                    >
                      <strong className={habit.done ? "done" : ""}>
                        {habit.name}
                      </strong>
                      <small>{habit.category}</small>
                      <small style={{ color: "#a99bc9" }}>
                        Lihat detail →
                      </small>
                    </Link>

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
                  Kebiasaan tidak ditemukan.
                </p>
              )}
            </div>
          </article>

          <article className="panel progress-panel" id="progress">
            <h2>Progress Hari Ini</h2>
            <p>Perjalananmu hari ini.</p>

            <div style={{ height: "220px", marginTop: "20px" }}>
              <Doughnut data={chartData} options={chartOptions} />
            </div>

            <p className="progress-caption">
              {completed} dari {habits.length} kebiasaan selesai.
            </p>
          </article>
        </section>

        <footer>
          HabitFlow © 2026 · Build better habits, one day at a time.
        </footer>
      </section>
    </main>
  );
}

export default Dashboard;