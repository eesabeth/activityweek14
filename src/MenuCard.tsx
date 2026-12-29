import { useState } from "react";

export interface MenuItem {
  id: number;
  nama: string;
  kategori: "Makanan" | "Minuman";
  harga: number;
}

interface MenuCardProps {
  menu: MenuItem;
}

export default function MenuCard({ menu }: MenuCardProps) {
  const [jumlah, setJumlah] = useState<number>(0);
  const subtotal: number = menu.harga * jumlah;

  const formatRupiah = (angka: number): string => {
    return "Rp " + angka.toLocaleString("id-ID");
  };

  return (
    <div className="menu-card">
      <div>
        <h3 className="menu-title">{menu.nama}</h3>
        <span className="menu-category">{menu.kategori}</span>

        <p className="menu-price">{formatRupiah(menu.harga)}</p>

        <div className="menu-order-info">
          <p>
            Jumlah: <strong>{jumlah}</strong>
          </p>
          <p>
            Subtotal: <strong>{formatRupiah(subtotal)}</strong>
          </p>
        </div>
      </div>

      <div className="menu-actions">
        <button
          className="btn-primary"
          onClick={() => setJumlah((prev) => prev + 1)}
        >
          Tambah
        </button>

        <button
          className="btn-secondary"
          disabled={jumlah === 0}
          onClick={() => setJumlah((prev) => Math.max(0, prev - 1))}
        >
          Kurang
        </button>

        <button
          className="btn-reset"
          onClick={() => setJumlah(0)}
        >
          Reset
        </button>
      </div>
    </div>
  );
}