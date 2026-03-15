import { useState } from "react";
import { loginUser } from "../services/authService";
import { useNavigate } from "react-router-dom";

const HexBg = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="hxL" width="60" height="52" patternUnits="userSpaceOnUse">
          <polygon points="30,2 56,16 56,36 30,50 4,36 4,16"
            fill="none" stroke="#00e676" strokeWidth="0.5" opacity="0.15"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hxL)"/>
    </svg>
    <div className="absolute inset-0"
      style={{ background:"radial-gradient(ellipse 65% 70% at 75% 50%, rgba(0,200,100,.1) 0%, transparent 65%)" }}/>
  </div>
);

const HexArt = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    {[320,250,180].map((s,i)=>(
      <div key={s} className="absolute rounded-full border border-[#00e676]"
        style={{ width:s, height:s, opacity:.08, animation:`pulse ${3+i}s ease-in-out infinite ${i*.8}s` }}/>
    ))}
    <svg viewBox="0 0 280 300" width="280" xmlns="http://www.w3.org/2000/svg"
      style={{ animation:"float 5s ease-in-out infinite", filter:"drop-shadow(0 0 18px rgba(0,230,118,.18))" }}>
      <defs>
        <radialGradient id="hg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00e676" stopOpacity=".2"/>
          <stop offset="100%" stopColor="#00e676" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <polygon points="140,8 272,78 272,218 140,288 8,218 8,78"      fill="none" stroke="#00e676" strokeWidth=".5" opacity=".25"/>
      <polygon points="140,38 244,103 244,213 140,278 36,213 36,103"  fill="none" stroke="#00e676" strokeWidth=".6" opacity=".2"/>
      <polygon points="140,74 216,119 216,207 140,252 64,207 64,119"  fill="none" stroke="#00e676" strokeWidth=".8" opacity=".3"/>
      <polygon points="140,108 190,136 190,200 140,228 90,200 90,136" fill="url(#hg)" stroke="#00e676" strokeWidth="1.2" opacity=".7"/>
      <text x="140" y="178" textAnchor="middle" fontSize="22" fill="#00e676">🎓</text>
      {[[140,8],[272,78],[272,218],[140,288],[8,218],[8,78]].map(([cx,cy],i)=>(
        <circle key={i} cx={cx} cy={cy} r="4" fill="#00e676" opacity=".55"/>
      ))}
    </svg>

    {/* Floating chips */}
    {[
      { text:"Data Aman",       pos:"top-[18%] left-[6%]"     },
      { text:"Akses Real-time", pos:"bottom-[22%] right-[6%]" },
      { text:"Terverifikasi",   pos:"top-[52%] right-[3%]"    },
    ].map(({ text, pos })=>(
      <div key={text} className={`absolute ${pos} bg-[#0a1f0e]/90 border border-[#1e4a2a] rounded-full px-3 py-1 text-[11px] text-[#00e676] backdrop-blur-sm`}>
        {text}
      </div>
    ))}

    <p className="absolute bottom-8 text-center text-[#9ab0a0] text-xs px-8">
      "Sistem ini memudahkan pengelolaan data mahasiswa kami."
      <br/><span className="text-[#5a7a64]">— Admin Akademik, Universitas Nasional</span>
    </p>
  </div>
);

export default function Login() {
  const navigate = useNavigate();
  const [form,    setForm]   = useState({ gmail:"", password:"" });
  const [loading, setLoading]= useState(false);
  const [showPw,  setShowPw] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault(); setLoading(true);
    try {
      const data = await loginUser(form);
      alert(data.message);
      localStorage.setItem("token", data.token);
      navigate("/home");
    } catch { alert("Login gagal"); }
    finally  { setLoading(false); }
  };

  const inputCls = "w-full bg-[#071409] border border-[#163620] focus:border-[#00e676] focus:shadow-[0_0_0_3px_rgba(0,230,118,.1)] rounded-lg py-3 pl-10 pr-4 text-white text-sm placeholder-[#5a7a64] outline-none transition-all";

  return (
    <div className="min-h-screen flex bg-[#040e0c] text-white" style={{ fontFamily:"'DM Sans',sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=DM+Sans:wght@400;500&display=swap');
        @keyframes float  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-9px)} }
        @keyframes pulse  { 0%,100%{opacity:.08} 50%{opacity:.18} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:none} }
      `}</style>
      <HexBg/>

      {/* Form — left */}
      <div className="relative z-10 w-full md:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-sm" style={{ animation:"fadeUp .7s ease both" }}>

          {/* Logo */}
          <div className="flex items-center gap-2 mb-10">
            <div className="w-8 h-8 rounded-lg bg-[#0a1f0e] border border-[#1e4a2a] flex items-center justify-center text-lg">
              🎓
            </div>
            <span className="font-bold text-xl text-white" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
              SiMahasiswa
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold text-white mb-1"
            style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-.02em" }}>
            Selamat datang
          </h1>
          <p className="text-[#9ab0a0] text-sm mb-8">
            Belum punya akun?{" "}
            <span className="text-[#00e676] cursor-pointer hover:underline"
              onClick={()=>navigate("/register")}>
              Daftar
            </span>
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[#9ab0a0] text-xs font-medium">Alamat Email</label>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5a7a64]"
                  fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M3 8l9 6 9-6M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z"/>
                </svg>
                <input type="email" name="gmail" placeholder="kamu@email.com"
                  className={inputCls} onChange={handleChange} required/>
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between">
                <label className="text-[#9ab0a0] text-xs font-medium">Password</label>
                <span className="text-[#00e676] text-xs cursor-pointer hover:underline">Lupa password?</span>
              </div>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5a7a64]"
                  fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
                </svg>
                <input type={showPw?"text":"password"} name="password" placeholder="••••••••"
                  className={`${inputCls} pr-10`} onChange={handleChange} required/>
                <button type="button" onClick={()=>setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5a7a64] hover:text-[#00e676] transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    {showPw
                      ? <><path d="M17.94 17.94A10 10 0 0112 20c-7 0-11-8-11-8a18 18 0 015.06-5.94M9.9 4.24A9 9 0 0112 4c7 0 11 8 11 8a18 18 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></>
                      : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>
                    }
                  </svg>
                </button>
              </div>
            </div>

            {/* Submit */}
            <button type="submit" disabled={loading}
              className="w-full bg-[#00e676] text-[#040e0c] font-bold py-3 rounded-lg mt-1 text-sm
                hover:bg-[#69f0ae] hover:shadow-[0_0_24px_rgba(0,230,118,.35)]
                transition-all disabled:opacity-50"
              style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
              {loading ? "Masuk..." : "Masuk →"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-[#163620]"/>
            <span className="text-[#5a7a64] text-xs">atau</span>
            <div className="flex-1 h-px bg-[#163620]"/>
          </div>

          {/* Google */}
          <button type="button"
            className="w-full border border-[#163620] rounded-xl py-2.5 flex items-center justify-center gap-2.5 text-sm text-[#9ab0a0] hover:border-[#1e4a2a] hover:bg-[#0a1f0e] transition-all">
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Masuk dengan Google
          </button>

          <p className="text-[#5a7a64] text-xs text-center mt-6">
            Dengan masuk kamu menyetujui{" "}
            <span className="text-[#9ab0a0] hover:text-[#00e676] cursor-pointer">Syarat & Ketentuan</span>{" "}
            kami
          </p>
        </div>
      </div>

      {/* Illustration — right */}
      <div className="hidden md:block w-1/2 relative border-l border-[#163620]">
        <HexArt/>
      </div>
    </div>
  );
}