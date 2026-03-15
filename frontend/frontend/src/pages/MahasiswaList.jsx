/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// ── SVG Icons ──────────────────────────────────────────────
const IconUsers = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
  </svg>
);
const IconCheck = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/>
  </svg>
);
const IconX = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/>
  </svg>
);
const IconStar = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);
const IconEdit = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);
const IconTrash = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
    <path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
  </svg>
);
const IconInfo = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>
  </svg>
);
const IconToggle = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M17 8l4 4-4 4M7 8l-4 4 4 4M3 12h18"/>
  </svg>
);
const IconPlus = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path d="M12 5v14M5 12h14"/>
  </svg>
);
const IconClose = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M18 6L6 18M6 6l12 12"/>
  </svg>
);
const IconCap = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M12 14l9-5-9-5-9 5 9 5z"/>
    <path d="M12 14l6.16-3.422a12 12 0 01.84 4.172A12 12 0 0112 19.75a12 12 0 01-9-4.578 12 12 0 01.84-4.172L12 14z"/>
    <path strokeLinecap="round" d="M20 9v4.5"/>
  </svg>
);

// ── Stat Card ──────────────────────────────────────────────
const StatCard = ({ icon, value, label, sub }) => (
  <div className="bg-[#071409] border border-[#163620] rounded-xl p-5 flex flex-col gap-3 hover:border-[#1e4a2a] transition-all">
    <div className="w-8 h-8 rounded-lg bg-[#0a1f0e] border border-[#1e4a2a] flex items-center justify-center text-[#00e676]">
      {icon}
    </div>
    <div>
      <p className="text-2xl font-bold text-[#00e676]" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{value}</p>
      <p className="text-white text-sm font-medium mt-0.5">{label}</p>
      {sub && <p className="text-[#5a7a64] text-xs mt-0.5">{sub}</p>}
    </div>
  </div>
);

// ── Input field style ──────────────────────────────────────
const inputCls = "bg-[#071409] border border-[#163620] focus:border-[#00e676] focus:shadow-[0_0_0_3px_rgba(0,230,118,.1)] rounded-lg px-3 py-2.5 text-white text-sm placeholder-[#5a7a64] outline-none transition-all w-full";

export default function MahasiswaList() {
  const navigate   = useNavigate();
  const [mahasiswa, setMahasiswa] = useState([]);
  const [selected,  setSelected]  = useState(null);
  const [popup,     setPopup]     = useState({ msg:"", type:"success" });
  const [editId,    setEditId]    = useState(null);
  const [search,    setSearch]    = useState("");

  const [form, setForm] = useState({ name:"", nim:"", jurusan:"", ipk:"", isActive:true });

  const API = "http://localhost:3000/api/mahasiswa";

  const getMahasiswa = async () => {
    const res  = await fetch(API, { credentials:"include" });
    const data = await res.json();
    setMahasiswa(data);
  };

  useEffect(() => { getMahasiswa(); }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const showPopup = (msg, type = "success") => {
    setPopup({ msg, type });
    setTimeout(() => setPopup({ msg:"", type:"success" }), 2500);
  };

  const resetForm = () => {
    setForm({ name:"", nim:"", jurusan:"", ipk:"", isActive:true });
    setEditId(null);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (editId) {
      await fetch(`${API}/${editId}`, {
        method:"PUT", credentials:"include",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify(form)
      });
      showPopup("Mahasiswa berhasil diupdate");
    } else {
      await fetch(API, {
        method:"POST", credentials:"include",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify(form)
      });
      showPopup("Mahasiswa berhasil ditambah");
    }
    resetForm();
    getMahasiswa();
  };

  const handleDelete = async id => {
    await fetch(`${API}/${id}`, { method:"DELETE", credentials:"include" });
    showPopup("Mahasiswa berhasil dihapus", "danger");
    getMahasiswa();
  };

  const handleEdit = mhs => {
    setForm({ name:mhs.name, nim:mhs.nim, jurusan:mhs.jurusan, ipk:mhs.ipk, isActive:mhs.isactive });
    setEditId(mhs.id);
    showPopup("Mode edit aktif");
    window.scrollTo({ top: 0, behavior:"smooth" });
  };

  const toggleStatus = async mhs => {
    await fetch(`${API}/${mhs.id}`, {
      method:"PUT", credentials:"include",
      headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({ isActive: !mhs.isactive })
    });
    showPopup("Status mahasiswa diubah");
    getMahasiswa();
  };

  // Stats
  const total    = mahasiswa.length;
  const active   = mahasiswa.filter(m => m.isactive).length;
  const inactive = total - active;
  const avgIPK   = total > 0
    ? (mahasiswa.reduce((acc, m) => acc + parseFloat(m.ipk || 0), 0) / total).toFixed(2)
    : "0.00";

  // Filtered list
  const filtered = mahasiswa.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.nim.toLowerCase().includes(search.toLowerCase()) ||
    m.jurusan.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#040e0c] text-white" style={{ fontFamily:"'DM Sans',sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=DM+Sans:wght@400;500&display=swap');
        @keyframes fadeUp   { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:none} }
        @keyframes fadeIn   { from{opacity:0} to{opacity:1} }
        @keyframes slideIn  { from{opacity:0;transform:translateY(-10px)} to{opacity:1;transform:none} }
        .fu { animation: fadeUp .6s ease both; }
      `}</style>

      {/* ── Navbar ── */}
      <nav className="sticky top-0 z-50 bg-[#040e0c]/90 backdrop-blur border-b border-[#163620]">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={()=>navigate("/home")}>
            <div className="w-7 h-7 rounded-lg bg-[#0a1f0e] border border-[#1e4a2a] flex items-center justify-center text-[#00e676]">
              <IconCap/>
            </div>
            <span className="font-bold text-white" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>SiMahasiswa</span>
          </div>
          <div className="hidden md:flex gap-7 text-sm text-[#9ab0a0]">
            {[["Beranda","/home"],["Mahasiswa","/mahasiswa"],["Tentang","/about"],["Kontak","/contact"]].map(([l,r])=>(
              <span key={l} onClick={()=>navigate(r)}
                className={`cursor-pointer transition-colors hover:text-white ${l==="Mahasiswa"?"text-[#00e676]":""}`}>{l}</span>
            ))}
          </div>
          <button onClick={()=>navigate("/home")}
            className="border border-[#163620] text-[#9ab0a0] text-xs px-4 py-2 rounded-lg hover:border-[#1e4a2a] hover:text-white transition-all"
            style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
            Beranda
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* ── Header ── */}
        <div className="mb-8 fu">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e676] animate-pulse"/>
            <span className="text-[#5a7a64] text-xs uppercase tracking-widest">Sistem Informasi Akademik</span>
          </div>
          <h1 className="text-4xl font-bold text-white" style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-.02em" }}>
            Manajemen <span className="text-[#00e676]">Mahasiswa</span>
          </h1>
          <p className="text-[#9ab0a0] text-sm mt-2">Kelola data mahasiswa — tambah, ubah, hapus, dan pantau status.</p>
        </div>

        {/* ── Stats ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 fu" style={{ animationDelay:".1s" }}>
          <StatCard icon={<IconUsers/>}  value={total}    label="Total Mahasiswa" sub="Terdaftar"/>
          <StatCard icon={<IconCheck/>}  value={active}   label="Aktif"           sub="Sedang kuliah"/>
          <StatCard icon={<IconX/>}      value={inactive} label="Tidak Aktif"     sub="Cuti / lulus"/>
          <StatCard icon={<IconStar/>}   value={avgIPK}   label="Rata-rata IPK"   sub="Seluruh mahasiswa"/>
        </div>

        {/* ── Form ── */}
        <div className="bg-[#071409] border border-[#163620] rounded-2xl p-6 mb-8 fu" style={{ animationDelay:".15s" }}>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-white font-semibold flex items-center gap-2" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
              <span className="w-6 h-6 rounded bg-[#0a1f0e] border border-[#1e4a2a] flex items-center justify-center text-[#00e676]">
                {editId ? <IconEdit/> : <IconPlus/>}
              </span>
              {editId ? "Edit Mahasiswa" : "Tambah Mahasiswa"}
            </h2>
            {editId && (
              <button onClick={resetForm} className="text-[#5a7a64] hover:text-[#9ab0a0] transition-colors flex items-center gap-1 text-xs">
                <IconClose/> Batal
              </button>
            )}
          </div>
          <form onSubmit={handleSubmit} className="grid md:grid-cols-5 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[#5a7a64] text-[10px] uppercase tracking-wider">Nama</label>
              <input name="name" placeholder="Nama lengkap" className={inputCls}
                onChange={handleChange} value={form.name} required/>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[#5a7a64] text-[10px] uppercase tracking-wider">NIM</label>
              <input name="nim" placeholder="Nomor induk" className={inputCls}
                onChange={handleChange} value={form.nim} required/>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[#5a7a64] text-[10px] uppercase tracking-wider">Jurusan</label>
              <input name="jurusan" placeholder="Program studi" className={inputCls}
                onChange={handleChange} value={form.jurusan} required/>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[#5a7a64] text-[10px] uppercase tracking-wider">IPK</label>
              <input name="ipk" placeholder="0.00" type="number" step="0.01" min="0" max="4"
                className={inputCls} onChange={handleChange} value={form.ipk} required/>
            </div>
            <div className="flex flex-col gap-1 justify-end">
              <label className="text-[#5a7a64] text-[10px] uppercase tracking-wider opacity-0">Aksi</label>
              <button type="submit"
                className="flex items-center justify-center gap-2 bg-[#00e676] text-[#040e0c] font-bold py-2.5 rounded-lg hover:bg-[#69f0ae] hover:shadow-[0_0_20px_rgba(0,230,118,.3)] transition-all text-sm"
                style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
                {editId ? <><IconEdit/> Update</> : <><IconPlus/> Tambah</>}
              </button>
            </div>
          </form>
        </div>

        {/* ── Search ── */}
        <div className="mb-5 fu" style={{ animationDelay:".2s" }}>
          <div className="relative max-w-sm">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5a7a64]"
              fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
            </svg>
            <input placeholder="Cari nama, NIM, atau jurusan..."
              className={`${inputCls} pl-10`}
              value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>
        </div>

        {/* ── Cards ── */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-[#5a7a64]">
            <svg className="w-10 h-10 mx-auto mb-3 opacity-30" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
            </svg>
            <p className="text-sm">Tidak ada data mahasiswa ditemukan.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-5">
            {filtered.map((mhs, idx) => (
              <div key={mhs.id}
                className="bg-[#071409] border border-[#163620] hover:border-[#1e4a2a] rounded-2xl p-5 flex flex-col gap-4 transition-all duration-300 group fu"
                style={{ animationDelay:`${.05*idx}s` }}>

                {/* Card header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#0a1f0e] border border-[#1e4a2a] flex items-center justify-center text-[#00e676] font-bold text-sm"
                      style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
                      {mhs.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h2 className="text-white font-semibold text-sm leading-tight"
                        style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{mhs.name}</h2>
                      <p className="text-[#5a7a64] text-xs">{mhs.nim}</p>
                    </div>
                  </div>
                  {/* Status badge */}
                  <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border ${
                    mhs.isactive
                      ? "bg-[#0a1f0e] border-[#1e4a2a] text-[#00e676]"
                      : "bg-[#1a0a0a] border-[#3a1a1a] text-[#f87171]"
                  }`}>
                    {mhs.isactive ? "Aktif" : "Nonaktif"}
                  </span>
                </div>

                {/* Details */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#5a7a64]">Jurusan</span>
                    <span className="text-[#9ab0a0]">{mhs.jurusan}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-[#5a7a64]">IPK</span>
                    <span className="text-[#00e676] font-semibold">{parseFloat(mhs.ipk).toFixed(2)}</span>
                  </div>
                </div>

                {/* IPK bar */}
                <div className="h-1 bg-[#0a1f0e] rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-[#00e676] transition-all duration-500"
                    style={{ width:`${(parseFloat(mhs.ipk)/4)*100}%` }}/>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-1">
                  <button onClick={()=>setSelected(mhs)}
                    className="flex-1 flex items-center justify-center gap-1.5 bg-[#0a1f0e] border border-[#163620] hover:border-[#1e4a2a] text-[#9ab0a0] hover:text-white text-xs py-2 rounded-lg transition-all">
                    <IconInfo/> Detail
                  </button>
                  <button onClick={()=>handleEdit(mhs)}
                    className="flex-1 flex items-center justify-center gap-1.5 bg-[#0a1f0e] border border-[#163620] hover:border-[#00e676] text-[#9ab0a0] hover:text-[#00e676] text-xs py-2 rounded-lg transition-all">
                    <IconEdit/> Edit
                  </button>
                  <button onClick={()=>toggleStatus(mhs)}
                    className="flex items-center justify-center gap-1 bg-[#0a1f0e] border border-[#163620] hover:border-[#1e4a2a] text-[#9ab0a0] hover:text-[#69f0ae] text-xs px-2.5 py-2 rounded-lg transition-all">
                    <IconToggle/>
                  </button>
                  <button onClick={()=>handleDelete(mhs.id)}
                    className="flex items-center justify-center gap-1 bg-[#0a1f0e] border border-[#163620] hover:border-red-500/40 text-[#9ab0a0] hover:text-red-400 text-xs px-2.5 py-2 rounded-lg transition-all">
                    <IconTrash/>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Modal Detail ── */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          style={{ animation:"fadeIn .2s ease" }}>
          <div className="bg-[#071409] border border-[#1e4a2a] rounded-2xl p-6 w-full max-w-sm shadow-2xl"
            style={{ animation:"slideIn .25s ease" }}>

            {/* Modal header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-bold text-lg" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
                Detail Mahasiswa
              </h2>
              <button onClick={()=>setSelected(null)}
                className="w-7 h-7 rounded-lg bg-[#0a1f0e] border border-[#163620] flex items-center justify-center text-[#5a7a64] hover:text-white hover:border-[#1e4a2a] transition-all">
                <IconClose/>
              </button>
            </div>

            {/* Avatar */}
            <div className="flex items-center gap-4 mb-6 p-4 bg-[#0a1f0e] border border-[#163620] rounded-xl">
              <div className="w-12 h-12 rounded-xl bg-[#071409] border border-[#1e4a2a] flex items-center justify-center text-[#00e676] font-bold text-lg"
                style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
                {selected.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-white font-semibold" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{selected.name}</p>
                <p className="text-[#5a7a64] text-xs">{selected.nim}</p>
              </div>
            </div>

            {/* Detail rows */}
            <div className="flex flex-col gap-3 mb-6">
              {[
                ["Jurusan", selected.jurusan],
                ["IPK",     parseFloat(selected.ipk).toFixed(2)],
              ].map(([k,v])=>(
                <div key={k} className="flex justify-between items-center py-2 border-b border-[#163620]">
                  <span className="text-[#5a7a64] text-sm">{k}</span>
                  <span className={`text-sm font-medium ${k==="IPK" ? "text-[#00e676]" : "text-[#9ab0a0]"}`}>{v}</span>
                </div>
              ))}
              <div className="flex justify-between items-center py-2">
                <span className="text-[#5a7a64] text-sm">Status</span>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                  selected.isactive
                    ? "bg-[#0a1f0e] border-[#1e4a2a] text-[#00e676]"
                    : "bg-[#1a0a0a] border-[#3a1a1a] text-[#f87171]"
                }`}>
                  {selected.isactive ? "Aktif" : "Nonaktif"}
                </span>
              </div>
            </div>

            {/* IPK progress */}
            <div className="mb-6">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-[#5a7a64]">IPK Progress</span>
                <span className="text-[#00e676]">{parseFloat(selected.ipk).toFixed(2)} / 4.00</span>
              </div>
              <div className="h-2 bg-[#0a1f0e] rounded-full overflow-hidden">
                <div className="h-full bg-[#00e676] rounded-full transition-all duration-700"
                  style={{ width:`${(parseFloat(selected.ipk)/4)*100}%` }}/>
              </div>
            </div>

            <button onClick={()=>setSelected(null)}
              className="w-full bg-[#00e676] text-[#040e0c] font-bold py-2.5 rounded-lg hover:bg-[#69f0ae] hover:shadow-[0_0_20px_rgba(0,230,118,.3)] transition-all text-sm"
              style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* ── Popup Notification ── */}
      {popup.msg && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-medium shadow-lg ${
          popup.type === "danger"
            ? "bg-[#1a0a0a] border-red-500/40 text-red-400"
            : "bg-[#0a1f0e] border-[#1e4a2a] text-[#00e676]"
        }`} style={{ animation:"slideIn .3s ease" }}>
          {popup.type === "danger"
            ? <IconX/>
            : <IconCheck/>
          }
          {popup.msg}
        </div>
      )}
    </div>
  );
}