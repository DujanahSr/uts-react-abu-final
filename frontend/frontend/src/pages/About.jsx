import { useNavigate } from "react-router-dom";

const HexBg = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="hxA" width="60" height="52" patternUnits="userSpaceOnUse">
          <polygon points="30,2 56,16 56,36 30,50 4,36 4,16"
            fill="none" stroke="#00e676" strokeWidth="0.5" opacity="0.15"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hxA)"/>
    </svg>
    <div className="absolute inset-0"
      style={{ background:"radial-gradient(ellipse 70% 55% at 50% 45%, rgba(0,200,100,.11) 0%, transparent 68%)" }}/>
  </div>
);

const FeatureCard = ({ icon, title, desc }) => (
  <div className="bg-[#071409] border border-[#163620] hover:border-[#1e4a2a] rounded-2xl p-5 flex flex-col gap-3 transition-all duration-300 group">
    <div className="w-9 h-9 rounded-lg bg-[#0a1f0e] border border-[#1e4a2a] flex items-center justify-center text-[#00e676] group-hover:bg-[#163620] transition-all">
      {icon}
    </div>
    <p className="text-white font-semibold text-sm" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{title}</p>
    <p className="text-[#9ab0a0] text-xs leading-relaxed">{desc}</p>
  </div>
);

// Reusable SVG icon component
const Icon = ({ d, d2, d3, circle, ellipse, rect2 }) => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    {d  && <path d={d}/>}
    {d2 && <path d={d2}/>}
    {d3 && <path d={d3}/>}
    {circle  && <circle {...circle}/>}
    {ellipse && <ellipse {...ellipse}/>}
    {rect2   && <rect {...rect2}/>}
  </svg>
);

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#040e0c] text-white" style={{ fontFamily:"'DM Sans',sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=DM+Sans:wght@400;500&display=swap');
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:none} }
        @keyframes float  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }
      `}</style>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-[#040e0c]/90 backdrop-blur border-b border-[#163620]">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={()=>navigate("/home")}>
            <div className="w-7 h-7 rounded-lg bg-[#0a1f0e] border border-[#1e4a2a] flex items-center justify-center">
              <svg className="w-4 h-4 text-[#00e676]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M12 14l9-5-9-5-9 5 9 5z"/>
                <path d="M12 14l6.16-3.422a12 12 0 01.84 4.172A12 12 0 0112 19.75a12 12 0 01-9-4.578 12 12 0 01.84-4.172L12 14z"/>
              </svg>
            </div>
            <span className="font-bold text-white text-base" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>SiMahasiswa</span>
          </div>
          <div className="hidden md:flex gap-7 text-sm text-[#9ab0a0]">
            {[["Beranda","/home"],["Mahasiswa","/mahasiswa"],["Tentang","/about"],["Kontak","/contact"]].map(([l,r])=>(
              <span key={l} onClick={()=>navigate(r)}
                className={`cursor-pointer transition-colors hover:text-white ${l==="Tentang" ? "text-[#00e676]" : ""}`}>
                {l}
              </span>
            ))}
          </div>
          <button onClick={()=>navigate("/mahasiswa")}
            className="bg-[#00e676] text-[#040e0c] font-bold text-xs px-4 py-2 rounded-lg hover:bg-[#69f0ae] hover:shadow-[0_0_18px_rgba(0,230,118,.35)] transition-all"
            style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
            Kelola Data
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-20 pb-14 px-6 text-center overflow-hidden">
        <HexBg/>
        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-5"
          style={{ animation:"fadeUp .75s ease both" }}>

          <div className="flex items-center gap-2 bg-[#0a1f0e] border border-[#1e4a2a] rounded-full px-4 py-1.5 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e676] animate-pulse"/>
            <span className="text-[#9ab0a0]">Sistem Informasi Akademik —</span>
            <span className="text-[#00e676] font-medium">v1.0</span>
          </div>

          {/* Floating icon */}
          <div className="w-16 h-16 rounded-2xl bg-[#0a1f0e] border border-[#1e4a2a] flex items-center justify-center"
            style={{ animation:"float 5s ease-in-out infinite" }}>
            <svg className="w-8 h-8 text-[#00e676]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M12 14l9-5-9-5-9 5 9 5z"/>
              <path d="M12 14l6.16-3.422a12 12 0 01.84 4.172A12 12 0 0112 19.75a12 12 0 01-9-4.578 12 12 0 01.84-4.172L12 14z"/>
              <path strokeLinecap="round" d="M20 9v4.5"/>
            </svg>
          </div>

          <h1 className="text-5xl font-bold" style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-.02em" }}>
            Tentang <span className="text-[#00e676]">Sistem</span>
          </h1>

          <p className="text-[#9ab0a0] text-base leading-relaxed max-w-lg">
            Sistem Manajemen Mahasiswa dibuat untuk membantu pengelolaan data mahasiswa
            secara digital — cepat, akurat, dan terstruktur dalam satu platform akademik modern.
          </p>
        </div>
      </section>

      {/* Feature cards */}
      <section className="py-12 px-6 border-t border-[#163620]">
        <div className="max-w-5xl mx-auto">
          <p className="text-[#5a7a64] text-[10px] uppercase tracking-widest mb-6 text-center">Fitur Utama</p>
          <div className="grid md:grid-cols-4 gap-4">
            <FeatureCard
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 00-3-3.87"/>
                  <path d="M16 3.13a4 4 0 010 7.75"/>
                </svg>
              }
              title="Kelola Mahasiswa"
              desc="Tambah, ubah, lihat, dan hapus data mahasiswa dengan mudah dan cepat."
            />
            <FeatureCard
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="11" width="18" height="11" rx="2"/>
                  <path d="M7 11V7a5 5 0 0110 0v4"/>
                </svg>
              }
              title="Autentikasi Login"
              desc="Sistem login aman dengan validasi akun untuk menjaga keamanan data."
            />
            <FeatureCard
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="7" height="7" rx="1"/>
                  <rect x="14" y="3" width="7" height="7" rx="1"/>
                  <rect x="3" y="14" width="7" height="7" rx="1"/>
                  <rect x="14" y="14" width="7" height="7" rx="1"/>
                </svg>
              }
              title="Dashboard"
              desc="Pantau ringkasan data mahasiswa secara real-time dalam satu tampilan."
            />
            <FeatureCard
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                </svg>
              }
              title="Laporan Data"
              desc="Lihat statistik dan rekap data mahasiswa berdasarkan status dan program studi."
            />
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="py-12 px-6 border-t border-[#163620]">
        <div className="max-w-5xl mx-auto">
          <p className="text-[#5a7a64] text-[10px] uppercase tracking-widest mb-6 text-center">Teknologi yang Digunakan</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                label:"React.js", sub:"Frontend UI",
                icon:<><circle cx="12" cy="12" r="2"/><path d="M12 2a10 10 0 100 20A10 10 0 0012 2z" strokeDasharray="4 2"/></>
              },
              {
                label:"Node.js", sub:"Backend Server",
                icon:<><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></>
              },
              {
                label:"MySQL", sub:"Database",
                icon:<><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></>
              },
              {
                label:"Tailwind CSS", sub:"Styling",
                icon:<><path d="M2 13s2-6 6-6 5 6 8 6 6-6 6-6"/><path d="M2 19s2-6 6-6 5 6 8 6 6-6 6-6"/></>
              },
            ].map(({ label, sub, icon })=>(
              <div key={label} className="bg-[#071409] border border-[#163620] rounded-xl p-4 flex items-center gap-3 hover:border-[#1e4a2a] transition-all">
                <div className="w-8 h-8 rounded-lg bg-[#0a1f0e] border border-[#1e4a2a] flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-[#00e676]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    {icon}
                  </svg>
                </div>
                <div>
                  <p className="text-white text-sm font-medium" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{label}</p>
                  <p className="text-[#5a7a64] text-[10px]">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-6 border-t border-[#163620]">
        <div className="max-w-xl mx-auto text-center bg-[#0a1f0e] border border-[#1e4a2a] rounded-2xl p-10 relative overflow-hidden">
          <div className="absolute inset-0"
            style={{ background:"radial-gradient(ellipse at 50% 110%, rgba(0,230,118,.08) 0%, transparent 60%)" }}/>
          <h2 className="relative text-2xl font-bold text-white mb-2"
            style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
            Mulai kelola data sekarang
          </h2>
          <p className="relative text-[#9ab0a0] text-sm mb-6">
            Semua data mahasiswa tersimpan aman dan siap diakses kapan saja.
          </p>
          <div className="relative flex justify-center gap-3 flex-wrap">
            <button onClick={()=>navigate("/mahasiswa")}
              className="bg-[#00e676] text-[#040e0c] font-bold px-6 py-2.5 rounded-lg text-sm hover:bg-[#69f0ae] hover:shadow-[0_0_20px_rgba(0,230,118,.3)] transition-all"
              style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
              Kelola Mahasiswa
            </button>
            <button onClick={()=>navigate("/contact")}
              className="border border-[#163620] text-[#9ab0a0] px-6 py-2.5 rounded-lg text-sm hover:border-[#00e676] hover:text-[#00e676] transition-all">
              Hubungi Kami
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#163620] py-8 px-6 text-center">
        <p className="text-[#2a4a34] text-xs">© 2026 Sistem Manajemen Mahasiswa. All rights reserved.</p>
      </footer>
    </div>
  );
}