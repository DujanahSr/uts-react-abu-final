/* eslint-disable no-unused-vars */
import { useNavigate } from "react-router-dom";
import { HiAcademicCap, HiUsers, HiBookOpen, HiCheckBadge, HiBuildingLibrary } from "react-icons/hi2";
import { MdManageAccounts, MdInfo, MdContactMail, MdArrowForward } from "react-icons/md";

const HexBg = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="hx" width="60" height="52" patternUnits="userSpaceOnUse">
          <polygon points="30,2 56,16 56,36 30,50 4,36 4,16"
            fill="none" stroke="#00e676" strokeWidth="0.5" opacity="0.18"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hx)"/>
    </svg>
    <div className="absolute inset-0"
      style={{ background:"radial-gradient(ellipse 70% 55% at 50% 45%, rgba(0,200,100,.11) 0%, transparent 68%)" }}/>
  </div>
);

/* ── Stat card ── */
const StatCard = ({ value, label, Icon, delay }) => (
  <div className="bg-[#0a1f0e] border border-[#163620] rounded-xl p-5 flex flex-col gap-2
    hover:border-[#2a6a3e] transition-all duration-300 group"
    style={{ animation:`fadeUp .7s ease both`, animationDelay: delay }}>
    <div className="w-9 h-9 rounded-lg bg-[#071409] border border-[#1e4a2a] flex items-center justify-center
      text-[#00e676] group-hover:bg-[#163620] transition-all">
      <Icon size={18}/>
    </div>
    <p className="text-2xl font-bold text-[#00e676]"
      style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{value}</p>
    <p className="text-[#9ab0a0] text-xs">{label}</p>
  </div>
);

/* ── Menu card ── */
const MenuCard = ({ Icon, label, desc, onClick, delay }) => (
  <button onClick={onClick} style={{ animation:`fadeUp .75s ease both`, animationDelay: delay }}
    className="group bg-[#071409] border border-[#163620] hover:border-[#2a6a3e]
      rounded-2xl p-6 flex flex-col items-start gap-3 transition-all duration-300
      hover:bg-[#0a1f0e] text-left w-full">
    <div className="w-10 h-10 rounded-xl bg-[#0a1f0e] border border-[#1e4a2a]
      flex items-center justify-center text-[#00e676]
      group-hover:bg-[#163620] group-hover:scale-110 transition-all duration-300">
      <Icon size={20}/>
    </div>
    <div>
      <p className="text-white font-semibold text-sm mb-0.5"
        style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{label}</p>
      <p className="text-[#9ab0a0] text-xs leading-relaxed">{desc}</p>
    </div>
    <div className="flex items-center gap-1 text-[#00e676] text-xs font-medium mt-auto
      group-hover:gap-2 transition-all duration-200">
      Buka <MdArrowForward size={13}/>
    </div>
  </button>
);

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#040e0c] text-white" style={{ fontFamily:"'DM Sans',sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=DM+Sans:wght@400;500&display=swap');
        @keyframes fadeUp   { from { opacity:0; transform:translateY(22px) } to { opacity:1; transform:none } }
        @keyframes fadeLeft { from { opacity:0; transform:translateX(-22px) } to { opacity:1; transform:none } }
        @keyframes float    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes shimmer  { 0%{background-position:200% center} 100%{background-position:-200% center} }
        .shimmer-text {
          background: linear-gradient(90deg, #00e676 0%, #69f0ae 40%, #00e676 80%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }
        .floating { animation: float 5s ease-in-out infinite; }
        .nav-link { color:#9ab0a0; font-size:.88rem; cursor:pointer; transition:color .2s; }
        .nav-link:hover { color:#fff; }
      `}</style>

      {/* ── Navbar ── */}
      <nav className="sticky top-0 z-50 bg-[#040e0c]/90 backdrop-blur border-b border-[#163620]">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg border border-[#00e676] flex items-center justify-center text-[#00e676]">
              <HiAcademicCap size={15}/>
            </div>
            <span className="font-bold text-white text-base" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
              SiMahasiswa
            </span>
          </div>

          <div className="hidden md:flex items-center gap-7">
            <span className="nav-link">Beranda</span>
            <span className="nav-link" onClick={()=>navigate("/mahasiswa")}>Mahasiswa</span>
            <span className="nav-link" onClick={()=>navigate("/about")}>Tentang</span>
            <span className="nav-link" onClick={()=>navigate("/contact")}>Kontak</span>
          </div>

          <button onClick={()=>navigate("/mahasiswa")}
            className="bg-[#00e676] text-[#040e0c] font-bold text-xs px-4 py-2 rounded-lg
              hover:bg-[#69f0ae] hover:shadow-[0_0_18px_rgba(0,230,118,.35)] transition-all"
            style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
            Kelola Data
          </button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative pt-20 pb-16 px-6 text-center overflow-hidden">
        <HexBg/>
        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-6"
          style={{ animation:"fadeUp .8s ease both" }}>

          {/* Badge */}
          <div className="flex items-center gap-2 bg-[#0a1f0e] border border-[#1e4a2a] rounded-full px-4 py-1.5 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e676] animate-pulse"/>
            <span className="text-[#9ab0a0]">Sistem Informasi Akademik —</span>
            <span className="text-[#00e676] font-medium">Aktif</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl font-bold leading-tight"
            style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-.02em" }}>
            Sistem <span className="shimmer-text">Manajemen</span><br/>Mahasiswa
          </h1>

          <p className="text-[#9ab0a0] text-base leading-relaxed max-w-lg">
            Kelola data mahasiswa dengan mudah — tambah, ubah, lihat, dan hapus data
            secara terpusat dalam satu platform akademik modern.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={()=>navigate("/mahasiswa")}
              className="flex items-center gap-2 bg-[#00e676] text-[#040e0c] font-bold px-7 py-3 rounded-lg
                hover:bg-[#69f0ae] hover:shadow-[0_0_24px_rgba(0,230,118,.35)] transition-all text-sm"
              style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
              <MdManageAccounts size={18}/> Kelola Mahasiswa
            </button>
            <button onClick={()=>navigate("/about")}
              className="flex items-center gap-2 border border-[#163620] text-[#9ab0a0] px-7 py-3 rounded-lg
                hover:border-[#00e676] hover:text-[#00e676] transition-all text-sm">
              <MdInfo size={16}/> Tentang Sistem
            </button>
          </div>

          {/* Floating info chips */}
          <div className="flex flex-wrap justify-center gap-3 mt-2">
            {["Data Terenkripsi","Akses Real-time","Backup Otomatis"].map((t,i)=>(
              <span key={t} className="bg-[#0a1f0e] border border-[#163620] rounded-full px-3 py-1 text-[#5a7a64] text-[11px]"
                style={{ animation:`fadeUp .7s ease both`, animationDelay:`${.3+i*.1}s` }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-10 px-6 border-t border-[#163620]">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard value="1,240" label="Total Mahasiswa"    Icon={HiUsers}           delay=".1s"/>
          <StatCard value="32"    label="Program Studi"      Icon={HiBookOpen}        delay=".2s"/>
          <StatCard value="98%"   label="Data Terverifikasi" Icon={HiCheckBadge}      delay=".3s"/>
          <StatCard value="4"     label="Fakultas Aktif"     Icon={HiBuildingLibrary} delay=".4s"/>
        </div>
      </section>

      {/* ── Menu cards ── */}
      <section className="py-12 px-6 border-t border-[#163620]">
        <div className="max-w-5xl mx-auto">
          <p className="text-[#5a7a64] text-[10px] uppercase tracking-widest mb-6 text-center">
            Menu Utama
          </p>
          <div className="grid md:grid-cols-3 gap-5">
            <MenuCard
              Icon={MdManageAccounts}
              label="Kelola Mahasiswa"
              desc="Tambah, ubah, lihat, dan hapus data mahasiswa dengan cepat dan mudah."
              onClick={()=>navigate("/mahasiswa")}
              delay=".1s"/>
            <MenuCard
              Icon={MdInfo}
              label="Tentang Sistem"
              desc="Pelajari fitur dan informasi lengkap tentang sistem ini."
              onClick={()=>navigate("/about")}
              delay=".2s"/>
            <MenuCard
              Icon={MdContactMail}
              label="Kontak"
              desc="Hubungi tim pengembang untuk bantuan atau pertanyaan."
              onClick={()=>navigate("/contact")}
              delay=".3s"/>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-12 px-6 border-t border-[#163620]">
        <div className="max-w-5xl mx-auto bg-[#0a1f0e] border border-[#1e4a2a] rounded-2xl p-12
          text-center relative overflow-hidden"
          style={{ animation:"fadeUp .8s ease both", animationDelay:".2s" }}>
          <div className="absolute inset-0"
            style={{ background:"radial-gradient(ellipse at 50% 120%, rgba(0,230,118,.08) 0%, transparent 60%)" }}/>
          <HiAcademicCap size={36} className="relative text-[#00e676] mx-auto mb-4 floating"/>
          <h2 className="relative text-3xl font-bold text-white mb-2"
            style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
            Mulai kelola data sekarang
          </h2>
          <p className="relative text-[#9ab0a0] text-sm mb-7">
            Semua data mahasiswa tersimpan aman, terstruktur, dan siap diakses kapan saja.
          </p>
          <button onClick={()=>navigate("/mahasiswa")}
            className="relative flex items-center gap-2 mx-auto bg-[#00e676] text-[#040e0c] font-bold
              px-8 py-3 rounded-lg hover:bg-[#69f0ae] hover:shadow-[0_0_24px_rgba(0,230,118,.35)]
              transition-all text-sm"
            style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
            <MdManageAccounts size={18}/> Kelola Mahasiswa
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-[#163620] py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded border border-[#00e676] flex items-center justify-center text-[#00e676]">
              <HiAcademicCap size={12}/>
            </div>
            <span className="text-[#5a7a64] text-xs" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>SiMahasiswa</span>
          </div>
          <p className="text-[#2a4a34] text-xs">© 2026 Sistem Manajemen Mahasiswa. All rights reserved.</p>
          <div className="flex gap-5 text-xs text-[#5a7a64]">
            <span className="hover:text-[#00e676] cursor-pointer transition-colors">Privasi</span>
            <span className="hover:text-[#00e676] cursor-pointer transition-colors">Syarat</span>
            <span className="hover:text-[#00e676] cursor-pointer transition-colors">Bantuan</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
