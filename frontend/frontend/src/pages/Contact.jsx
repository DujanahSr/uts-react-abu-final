import { useNavigate } from "react-router-dom";

const HexBg = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="hxC" width="60" height="52" patternUnits="userSpaceOnUse">
          <polygon points="30,2 56,16 56,36 30,50 4,36 4,16"
            fill="none" stroke="#00e676" strokeWidth="0.5" opacity="0.15"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hxC)"/>
    </svg>
    <div className="absolute inset-0"
      style={{ background:"radial-gradient(ellipse 70% 55% at 50% 45%, rgba(0,200,100,.1) 0%, transparent 68%)" }}/>
  </div>
);

// ── Icons ──────────────────────────────────────────────────
const IconUser = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);
const IconBook = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>
  </svg>
);
const IconMail = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M3 8l9 6 9-6M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z"/>
  </svg>
);
const IconBuilding = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M3 21h18M3 7l9-4 9 4M4 7v14M20 7v14M8 21v-4a4 4 0 018 0v4"/>
    <path d="M9 7v2M15 7v2M9 13v2M15 13v2"/>
  </svg>
);
const IconCap = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M12 14l9-5-9-5-9 5 9 5z"/>
    <path d="M12 14l6.16-3.422a12 12 0 01.84 4.172A12 12 0 0112 19.75a12 12 0 01-9-4.578 12 12 0 01.84-4.172L12 14z"/>
    <path strokeLinecap="round" d="M20 9v4.5"/>
  </svg>
);
const IconGithub = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/>
  </svg>
);
const IconLinkedin = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/>
    <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
);
const IconSend = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
  </svg>
);

// ── Info Row ───────────────────────────────────────────────
const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-center gap-4 py-3.5 border-b border-[#163620] last:border-0">
    <div className="w-8 h-8 rounded-lg bg-[#0a1f0e] border border-[#1e4a2a] flex items-center justify-center text-[#00e676] flex-shrink-0">
      {icon}
    </div>
    <div>
      <p className="text-[#5a7a64] text-[10px] uppercase tracking-wider">{label}</p>
      <p className="text-[#9ab0a0] text-sm mt-0.5">{value}</p>
    </div>
  </div>
);

export default function Contact() {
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
            <div className="w-7 h-7 rounded-lg bg-[#0a1f0e] border border-[#1e4a2a] flex items-center justify-center text-[#00e676]">
              <IconCap/>
            </div>
            <span className="font-bold text-white text-base" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>SiMahasiswa</span>
          </div>
          <div className="hidden md:flex gap-7 text-sm text-[#9ab0a0]">
            {[["Beranda","/home"],["Mahasiswa","/mahasiswa"],["Tentang","/about"],["Kontak","/contact"]].map(([l,r])=>(
              <span key={l} onClick={()=>navigate(r)}
                className={`cursor-pointer transition-colors hover:text-white ${l==="Kontak"?"text-[#00e676]":""}`}>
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
        <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center gap-5"
          style={{ animation:"fadeUp .75s ease both" }}>

          <div className="flex items-center gap-2 bg-[#0a1f0e] border border-[#1e4a2a] rounded-full px-4 py-1.5 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e676] animate-pulse"/>
            <span className="text-[#9ab0a0]">Sistem Informasi Akademik</span>
          </div>

          {/* Floating avatar */}
          <div className="w-16 h-16 rounded-2xl bg-[#0a1f0e] border border-[#1e4a2a] flex items-center justify-center"
            style={{ animation:"float 5s ease-in-out infinite" }}>
            <svg className="w-8 h-8 text-[#00e676]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>

          <h1 className="text-5xl font-bold" style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-.02em" }}>
            Kontak <span className="text-[#00e676]">Pembuat</span>
          </h1>
          <p className="text-[#9ab0a0] text-base leading-relaxed max-w-md">
            Hubungi pengembang sistem untuk pertanyaan, masukan, atau kolaborasi terkait Sistem Informasi Akademik ini.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-10 px-6">
        <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-6">

          {/* Info Card */}
          <div className="bg-[#071409] border border-[#163620] rounded-2xl p-6"
            style={{ animation:"fadeUp .7s ease both", animationDelay:".1s" }}>
            <p className="text-[#5a7a64] text-[10px] uppercase tracking-widest mb-5">Informasi Pembuat</p>
            <InfoRow icon={<IconUser/>}     label="Nama"          value="Abu Dujanah Siregar"/>
            <InfoRow icon={<IconBook/>}     label="Program Studi" value="Teknik Industri"/>
            <InfoRow icon={<IconBuilding/>} label="Universitas"   value="Universitas Nasional Pasim"/>
            <InfoRow icon={<IconMail/>}     label="Email"         value="example@email.com"/>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-5">

            {/* Social links */}
            <div className="bg-[#071409] border border-[#163620] rounded-2xl p-6"
              style={{ animation:"fadeUp .7s ease both", animationDelay:".18s" }}>
              <p className="text-[#5a7a64] text-[10px] uppercase tracking-widest mb-4">Temukan di</p>
              <div className="flex flex-col gap-2">
                {[
                  { icon:<IconGithub/>,   label:"GitHub",   sub:"github.com/abudujanah" },
                  { icon:<IconLinkedin/>, label:"LinkedIn",  sub:"linkedin.com/in/abudujanah" },
                  { icon:<IconMail/>,     label:"Email",     sub:"example@email.com" },
                ].map(({ icon, label, sub })=>(
                  <div key={label}
                    className="flex items-center gap-3 p-3 bg-[#0a1f0e] border border-[#163620] hover:border-[#1e4a2a] rounded-xl transition-all cursor-pointer group">
                    <div className="w-7 h-7 rounded-lg bg-[#071409] border border-[#163620] flex items-center justify-center text-[#00e676]">
                      {icon}
                    </div>
                    <div>
                      <p className="text-white text-xs font-medium group-hover:text-[#00e676] transition-colors"
                        style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{label}</p>
                      <p className="text-[#5a7a64] text-[10px]">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Send message CTA */}
            <div className="bg-[#0a1f0e] border border-[#1e4a2a] rounded-2xl p-6 relative overflow-hidden"
              style={{ animation:"fadeUp .7s ease both", animationDelay:".24s" }}>
              <div className="absolute inset-0"
                style={{ background:"radial-gradient(ellipse at 50% 110%, rgba(0,230,118,.07) 0%, transparent 60%)" }}/>
              <p className="relative text-white font-semibold mb-1" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
                Ada pertanyaan?
              </p>
              <p className="relative text-[#9ab0a0] text-xs mb-4 leading-relaxed">
                Kirim pesan langsung melalui email dan kami akan merespons secepatnya.
              </p>
              <a href="mailto:example@email.com"
                className="relative flex items-center justify-center gap-2 bg-[#00e676] text-[#040e0c] font-bold px-5 py-2.5 rounded-lg text-sm hover:bg-[#69f0ae] hover:shadow-[0_0_20px_rgba(0,230,118,.3)] transition-all w-full"
                style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
                <IconSend/> Kirim Email
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#163620] py-8 px-6 text-center mt-6">
        <p className="text-[#2a4a34] text-xs">© 2026 Sistem Manajemen Mahasiswa. All rights reserved.</p>
      </footer>
    </div>
  );
}