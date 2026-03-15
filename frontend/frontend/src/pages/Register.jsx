

import { useState } from "react";
import { registerUser } from "../services/authService";
import { useNavigate } from "react-router-dom";

const HexBg = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="hxR" width="60" height="52" patternUnits="userSpaceOnUse">
          <polygon points="30,2 56,16 56,36 30,50 4,36 4,16" fill="none" stroke="#00e676" strokeWidth="0.5" opacity="0.15"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hxR)"/>
    </svg>
    <div className="absolute inset-0" style={{ background:"radial-gradient(ellipse 65% 70% at 25% 50%, rgba(0,200,100,.1) 0%, transparent 65%)" }}/>
  </div>
);

/* Dashboard mockup for left panel */
const DashArt = () => (
  <div className="relative w-full h-full flex items-center justify-center p-10">
    <div className="w-full max-w-xs rounded-2xl border border-[#1e4a2a] overflow-hidden bg-[#071409]"
      style={{ animation:"float 5s ease-in-out infinite", boxShadow:"0 24px 60px rgba(0,0,0,.5)" }}>
      {/* Topbar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#163620]">
        <div className="flex gap-1.5">{[1,2,3].map(i=><div key={i} className="w-2.5 h-2.5 rounded-full bg-[#163620]"/>)}</div>
        <span className="text-[#00e676] text-[10px] font-mono">Client</span>
        <div className="w-2 h-2 rounded-full bg-[#00e676] animate-pulse"/>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 p-3 border-b border-[#163620]">
        {[["1,284","Clients"],["342","Active"],["$2.4M","Revenue"]].map(([v,l])=>(
          <div key={l} className="bg-[#040e0c] rounded-lg p-2 border border-[#163620]">
            <p className="text-[#00e676] text-sm font-bold" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{v}</p>
            <p className="text-[#5a7a64] text-[9px] mt-0.5">{l}</p>
          </div>
        ))}
      </div>
      {/* Mini chart */}
      <div className="p-3 border-b border-[#163620]">
        <p className="text-[#5a7a64] text-[9px] mb-2">Performance · 7 months</p>
        <svg viewBox="0 0 240 64" className="w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00e676" stopOpacity=".7"/>
              <stop offset="100%" stopColor="#00e676" stopOpacity=".05"/>
            </linearGradient>
          </defs>
          {[40,55,42,68,50,72,60].map((h,i)=>(
            <rect key={i} x={5+i*33} y={64-h} width="20" height={h} fill="url(#bg2)" rx="2"/>
          ))}
          <polyline points="15,24 48,9 81,22 114,0 147,14 180,0 213,8"
            fill="none" stroke="#00e676" strokeWidth="1.5" strokeLinecap="round"/>
          {[15,48,81,114,147,180,213].map((x,i)=>{
            const ys=[24,9,22,0,14,0,8];
            return <circle key={i} cx={x} cy={ys[i]} r="2.5" fill="#00e676"/>;
          })}
        </svg>
      </div>
      {/* Clients list */}
      <div className="p-3">
        {[["Freestone Capital","Active","#00e676"],["HarborBridge","Screening","#f59e0b"],["Ignition Point","Due Diligence","#6366f1"]].map(([n,s,c])=>(
          <div key={n} className="flex items-center justify-between py-1.5 border-b border-[#163620] last:border-0">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-[#163620] flex items-center justify-center text-[8px] text-[#00e676] font-bold">{n[0]}</div>
              <span className="text-[#9ab0a0] text-[10px]">{n}</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background:c }}/>
              <span className="text-[9px] text-[#5a7a64]">{s}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
    {/* Floating chips */}
    <div className="absolute top-10 right-8 bg-[#0a1f0e]/90 border border-[#1e4a2a] rounded-xl px-4 py-2.5 backdrop-blur-sm"
      style={{ animation:"float 7s ease-in-out infinite 1s" }}>
      <p className="text-[#00e676] text-base font-bold" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>+24%</p>
      <p className="text-[#5a7a64] text-[10px]">This month</p>
    </div>
    <div className="absolute bottom-14 left-6 bg-[#0a1f0e]/90 border border-[#1e4a2a] rounded-xl px-3 py-2 backdrop-blur-sm flex items-center gap-2"
      style={{ animation:"float 6s ease-in-out infinite 2s" }}>
      <div className="w-2 h-2 rounded-full bg-[#00e676] animate-pulse"/>
      <span className="text-[#9ab0a0] text-[11px]">3 new clients</span>
    </div>
  </div>
);

/* Password strength */
const PwStrength = ({ pw }) => {
  if (!pw) return null;
  const s = [pw.length>=8, /[A-Z]/.test(pw), /[0-9]/.test(pw), /[^A-Za-z0-9]/.test(pw)].filter(Boolean).length;
  const colors = ["#ef4444","#f59e0b","#3b82f6","#00e676"];
  const labels = ["Weak","Fair","Good","Strong"];
  return (
    <div className="mt-1.5">
      <div className="flex gap-1 mb-1">{[1,2,3,4].map(i=><div key={i} className="h-1 flex-1 rounded-full transition-all" style={{ background: i<=s ? colors[s-1] : "#163620" }}/>)}</div>
      <span className="text-[10px]" style={{ color: colors[s-1] }}>{labels[s-1]}</span>
    </div>
  );
};

export default function Register() {
  const navigate = useNavigate();
  const [form,    setForm]    = useState({ gmail:"", username:"", password:"" });
  const [loading, setLoading] = useState(false);
  const [showPw,  setShowPw]  = useState(false);
  const [agreed,  setAgreed]  = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (!agreed) { alert("Please agree to the terms"); return; }
    setLoading(true);
    try {
      const data = await registerUser(form);
      alert(data.message); navigate("/login");
    } catch { alert("Register gagal"); }
    finally  { setLoading(false); }
  };

  const inputCls = "w-full bg-[#071409] border border-[#163620] focus:border-[#00e676] focus:shadow-[0_0_0_3px_rgba(0,230,118,.1)] rounded-lg py-3 pl-10 pr-4 text-white text-sm placeholder-[#5a7a64] outline-none transition-all";

  return (
    <div className="min-h-screen flex bg-[#040e0c] text-white" style={{ fontFamily:"'DM Sans',sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=DM+Sans:wght@400;500&display=swap');@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}`}</style>
      <HexBg/>

      {/* Illustration — left */}
      <div className="hidden md:block w-1/2 relative border-r border-[#163620]">
        <div className="absolute top-8 left-8 flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg border border-[#00e676] flex items-center justify-center">
            <svg viewBox="0 0 24 24" width="13" fill="none" stroke="#00e676" strokeWidth="2"><polygon points="12,2 22,8 22,16 12,22 2,16 2,8"/></svg>
          </div>
          <span className="font-bold text-white" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>ClientSync</span>
        </div>
        <DashArt/>
      </div>

      {/* Form — right */}
      <div className="relative z-10 w-full md:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-sm" style={{ animation:"fadeUp .7s ease both" }}>

          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 md:hidden">
            <div className="w-8 h-8 rounded-lg border border-[#00e676] flex items-center justify-center">
              <svg viewBox="0 0 24 24" width="14" fill="none" stroke="#00e676" strokeWidth="2"><polygon points="12,2 22,8 22,16 12,22 2,16 2,8"/></svg>
            </div>
            <span className="font-bold text-xl text-white" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>ClientSync</span>
          </div>

          {/* Live badge */}
          <div className="inline-flex items-center gap-2 bg-[#0a1f0e] border border-[#1e4a2a] rounded-full px-3 py-1 text-xs mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e676] animate-pulse"/>
            <span className="text-[#00e676]">Free to get started</span>
          </div>

          <h1 className="text-3xl font-bold text-white mb-1" style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-.02em" }}>Create your account</h1>
          <p className="text-[#9ab0a0] text-sm mb-8">
            Already have one?{" "}
            <span className="text-[#00e676] cursor-pointer hover:underline" onClick={()=>navigate("/login")}>Sign in</span>
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Username */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[#9ab0a0] text-xs font-medium">Username</label>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5a7a64]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
                <input type="text" name="username" placeholder="your_username" className={inputCls} onChange={handleChange} required/>
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[#9ab0a0] text-xs font-medium">Email address</label>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5a7a64]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M3 8l9 6 9-6M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z"/>
                </svg>
                <input type="email" name="gmail" placeholder="you@email.com" className={inputCls} onChange={handleChange} required/>
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[#9ab0a0] text-xs font-medium">Password</label>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5a7a64]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
                </svg>
                <input type={showPw?"text":"password"} name="password" placeholder="Min. 8 characters"
                  className={`${inputCls} pr-10`} onChange={handleChange} required/>
                <button type="button" onClick={()=>setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5a7a64] hover:text-[#00e676] transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                  </svg>
                </button>
              </div>
              <PwStrength pw={form.password}/>
            </div>

            {/* Terms */}
            <label className="flex items-start gap-2.5 cursor-pointer mt-1" onClick={()=>setAgreed(!agreed)}>
              <div className={`w-4 h-4 rounded flex items-center justify-center flex-shrink-0 mt-0.5 border transition-all ${agreed ? "bg-[#00e676] border-[#00e676]" : "bg-[#071409] border-[#163620]"}`}>
                {agreed && <svg className="w-2.5 h-2.5" fill="none" stroke="#040e0c" strokeWidth="3" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>}
              </div>
              <span className="text-[#9ab0a0] text-xs leading-snug">
                I agree to the <span className="text-[#00e676]">Terms of Service</span> and <span className="text-[#00e676]">Privacy Policy</span>
              </span>
            </label>

            <button type="submit" disabled={loading}
              className="w-full bg-[#00e676] text-[#040e0c] font-bold py-3 rounded-lg hover:bg-[#69f0ae] hover:shadow-[0_0_24px_rgba(0,230,118,.35)] transition-all disabled:opacity-50 text-sm mt-1"
              style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
              {loading ? "Creating account..." : "Create account →"}
            </button>
          </form>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-2 mt-6">
            {[["🔒","SOC2 secure"],["⚡","Instant setup"],["🌐","99.9% uptime"]].map(([ic,tx])=>(
              <div key={tx} className="flex flex-col items-center gap-1 p-3 rounded-xl border border-[#163620] bg-[#071409] text-center">
                <span className="text-base">{ic}</span>
                <span className="text-[#5a7a64] text-[10px]">{tx}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}