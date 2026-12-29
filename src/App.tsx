import { useState } from "react";
import MenuCard, { type MenuItem } from "./MenuCard";
import "./App.css";

const DATA_MENU: MenuItem[] = [
  { id: 1, nama: "Nasi Goreng", kategori: "Makanan", harga: 15000 },
  { id: 2, nama: "Mie Ayam", kategori: "Makanan", harga: 12000 },
  { id: 3, nama: "Es Teh", kategori: "Minuman", harga: 5000 },
  { id: 4, nama: "Soto Ayam", kategori: "Makanan", harga: 18000 },
  { id: 5, nama: "Jus Jeruk", kategori: "Minuman", harga: 8000 },
  { id: 5, nama: "Jus Jeruk", kategori: "Minuman", harga: 8000 },
];

export default function App() {
  const [kategoriFilter, setKategoriFilter] = useState<string>("Semua Kategori");

  const filteredMenu = DATA_MENU.filter((item) => {
    return (
      kategoriFilter === "Semua Kategori" || item.kategori === kategoriFilter
    );
  });

  return (
    <div className="app-wrapper">
      <header className="navbar">
        <div className="brand-logo">
          K<span className="italic-accent">ANT</span>IN K
          <span className="italic-accent">AMP</span>US
        </div>
        <div className="nav-right">
          <span className="welcome-text">Menu tersedia untuk mahasiswa dan dosen.</span>
          <span className="menu-count-badge">
            Tersedia <strong>{DATA_MENU.length}</strong> jenis menu
          </span>
        </div>
      </header>

      <main className="main-container">
        <div className="filter-bar">
          <select
            className="filter-select"
            value={kategoriFilter}
            onChange={(e) => setKategoriFilter(e.target.value)}
          >
            <option value="Semua Kategori">Semua Kategori</option>
            <option value="Makanan">Makanan</option>
            <option value="Minuman">Minuman</option>
          </select>
        </div>

        <div className="menu-grid">
          {filteredMenu.map((menu) => (
            <MenuCard key={menu.id} menu={menu} />
          ))}
        </div>
      </main>
    </div>
  );
}