"use client";

import { useState } from "react";
import { useAllBuku, useBukuById, useBukuByJudul, Buku } from "./useBuku";

// ============================================================
// BUKU CARD
// ============================================================
function BukuCard({ buku }: { buku: Buku }) {
  return (
    <div style={{
      background: "#fff",
      border: "1.5px solid #E5E7EB",
      borderRadius: 12,
      padding: "1rem 1.2rem",
      display: "flex",
      flexDirection: "column",
      gap: 6,
    }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: "#111827", lineHeight: 1.4 }}>
        {buku.judul}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {buku.pengarang && (
          <Row icon="✍️" label="Pengarang" value={buku.pengarang} />
        )}
        {buku.penerbit && (
          <Row icon="🏢" label="Penerbit" value={buku.penerbit} />
        )}
        {buku.tahun && (
          <Row icon="📅" label="Tahun" value={String(buku.tahun)} />
        )}
        {buku.stok !== undefined && (
          <Row icon="📦" label="Stok" value={String(buku.stok)} />
        )}
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 4 }}>
        {buku.kategori && (
          <span style={{
            fontSize: 11, fontWeight: 500,
            background: "#EFF6FF", color: "#1D4ED8",
            borderRadius: 99, padding: "3px 10px",
          }}>
            {buku.kategori}
          </span>
        )}
        <span style={{ fontSize: 10, color: "#D1D5DB", fontFamily: "monospace", marginLeft: "auto" }}>
          ID #{buku.id}
        </span>
      </div>
    </div>
  );
}

function Row({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div style={{ display: "flex", gap: 6, fontSize: 12, color: "#6B7280" }}>
      <span>{icon}</span>
      <span style={{ color: "#9CA3AF" }}>{label}:</span>
      <span style={{ color: "#374151" }}>{value}</span>
    </div>
  );
}

// ============================================================
// STATUS STATES
// ============================================================
function Loading() {
  return (
    <div style={{ textAlign: "center", padding: "3rem", color: "#9CA3AF", fontSize: 14 }}>
      <div style={{ fontSize: 32, marginBottom: 8 }}>⏳</div>
      Memuat data...
    </div>
  );
}

function Empty({ msg }: { msg: string }) {
  return (
    <div style={{ textAlign: "center", padding: "3rem", color: "#9CA3AF", fontSize: 14 }}>
      <div style={{ fontSize: 32, marginBottom: 8 }}>📭</div>
      {msg}
    </div>
  );
}

function Err({ msg }: { msg: string }) {
  return (
    <div style={{
      background: "#FEF2F2", border: "1px solid #FECACA",
      borderRadius: 10, padding: "1rem 1.25rem",
      color: "#DC2626", fontSize: 13,
    }}>
      <strong>Gagal memuat data:</strong> {msg}
    </div>
  );
}

function Grid({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
      gap: 12,
    }}>
      {children}
    </div>
  );
}

// ============================================================
// TAB: SEMUA BUKU
// ============================================================
function TabSemuaBuku() {
  const { data, loading, error } = useAllBuku();
  if (loading) return <Loading />;
  
  if (error) return <Err msg={error} />;
  
  if (!data.length) return <Empty msg="Tidak ada data buku." />;
  return (
    <Grid>
      {data.map((b) => <BukuCard key={b.id} buku={b} />)}
    </Grid>
  );
}

// ============================================================
// TAB: CARI BY JUDUL
// ============================================================
function TabCariJudul() {
  const [input, setInput] = useState("");
  const [searched, setSearched] = useState(false);
  const { data, loading, error, search } = useBukuByJudul();

  function handleSearch() {
    if (!input.trim()) return;
    setSearched(true);
    search(input);
  }

  return (
    <div>
      <SearchBar
        value={input}
        onChange={setInput}
        onSearch={handleSearch}
        placeholder="Masukkan judul buku..."
        loading={loading}
      />
      {loading && <Loading />}
      {error && <Err msg={error} />}
      {!loading && searched && !error && !data.length && (
        <Empty msg={`Buku "${input}" tidak ditemukan.`} />
      )}
      {!loading && !!data.length && (
        <Grid>
          {data.map((b) => <BukuCard key={b.id} buku={b} />)}
        </Grid>
      )}
    </div>
  );
}

// ============================================================
// TAB: CARI BY ID
// ============================================================
function TabCariId() {
  const [input, setInput] = useState("");
  const [id, setId] = useState<string | null>(null);
  const { data, loading, error } = useBukuById(id);

  function handleSearch() {
    if (!input.trim()) return;
    setId(input);
  }

  return (
    <div>
      <SearchBar
        value={input}
        onChange={setInput}
        onSearch={handleSearch}
        placeholder="Masukkan ID buku..."
        type="number"
        loading={loading}
      />
      {loading && <Loading />}
      {error && <Err msg={error} />}
      {!loading && data && <BukuCard buku={data} />}
    </div>
  );
}

// ============================================================
// SEARCH BAR
// ============================================================
function SearchBar({
  value, onChange, onSearch, placeholder, type = "text", loading,
}: {
  value: string;
  onChange: (v: string) => void;
  onSearch: () => void;
  placeholder: string;
  type?: string;
  loading: boolean;
}) {
  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
      <input
        value={value}
        type={type}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
        placeholder={placeholder}
        style={{
          flex: 1, padding: "10px 14px",
          borderRadius: 8, border: "1.5px solid #E5E7EB",
          fontSize: 13, color: "#111827", outline: "none",
          background: "#fff",
        }}
      />
      <button
        onClick={onSearch}
        disabled={loading}
        style={{
          padding: "10px 20px", borderRadius: 8,
          background: "#1D4ED8", color: "#fff",
          border: "none", fontSize: 13, fontWeight: 500,
          cursor: loading ? "not-allowed" : "pointer",
          opacity: loading ? 0.6 : 1,
        }}
      >
        {loading ? "..." : "Cari"}
      </button>
    </div>
  );
}

// ============================================================
// MAIN PAGE
// ============================================================
const TABS = ["Semua Buku", "Cari by Judul", "Cari by ID"] as const;
type Tab = typeof TABS[number];

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("Semua Buku");

  return (
    <div style={{
      minHeight: "100vh",
      background: "#F9FAFB",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    }}>
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* HEADER */}
        <div style={{
          background: "#fff", border: "1.5px solid #E5E7EB",
          borderRadius: 14, padding: "1.25rem 1.5rem",
          marginBottom: 20, display: "flex", alignItems: "center", gap: 14,
        }}>
          <div style={{
            width: 44, height: 44, borderRadius: 10,
            background: "#1D4ED8", display: "flex",
            alignItems: "center", justifyContent: "center", fontSize: 22,
          }}>
            📚
          </div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#111827" }}>
              Katalog Buku
            </div>
            <div style={{ fontSize: 12, color: "#9CA3AF", marginTop: 2 }}>
              BE-Perpustakaan · Railway
            </div>
          </div>
        </div>

        {/* TABS */}
        <div style={{
          background: "#fff", border: "1.5px solid #E5E7EB",
          borderRadius: 14, overflow: "hidden", marginBottom: 16,
        }}>
          <div style={{
            display: "flex", borderBottom: "1.5px solid #E5E7EB",
            padding: "0 1.5rem",
          }}>
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: "14px 16px", fontSize: 13, fontWeight: 500,
                  border: "none", background: "none", cursor: "pointer",
                  color: activeTab === tab ? "#1D4ED8" : "#6B7280",
                  borderBottom: activeTab === tab
                    ? "2px solid #1D4ED8"
                    : "2px solid transparent",
                  marginBottom: -1.5,
                  transition: "color 0.15s",
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          <div style={{ padding: "1.5rem" }}>
            {activeTab === "Semua Buku" && <TabSemuaBuku />}
            {activeTab === "Cari by Judul" && <TabCariJudul />}
            {activeTab === "Cari by ID" && <TabCariId />}
          </div>
        </div>

      </div>
    </div>
  );
}