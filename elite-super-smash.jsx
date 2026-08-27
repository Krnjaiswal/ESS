import { useState, useEffect, useMemo, useCallback } from "react";
import {
  Menu, X, Search, Trophy, ShieldCheck, Swords, ChevronRight, ChevronLeft,
  CheckCircle2, XCircle, Clock, Users, Mail, MessageSquareText, Lock, Pencil, Trash2,
  Download, RefreshCcw, ArrowRight, AlertTriangle, Sparkles, Gamepad2, Copy, ClipboardList
} from "lucide-react";

/* ---------------------------------------------------------------------- */
/*  DESIGN TOKENS                                                          */
/* ---------------------------------------------------------------------- */
const C = {
  bg: "#06060c",
  bg2: "#0b0b16",
  panel: "rgba(255,255,255,0.045)",
  panelBorder: "rgba(255,255,255,0.09)",
  purple: "#9b6bff",
  purpleDim: "#6d46b8",
  blue: "#37c8ff",
  gold: "#f2c14e",
  text: "#eef0fb",
  dim: "#9698b8",
  dim2: "#6c6e8f",
  danger: "#ff5d6c",
  success: "#3ee6a0",
  warn: "#f2c14e",
};

const FONT_DISPLAY = "'Rajdhani', 'Segoe UI', sans-serif";
const FONT_BODY = "'Inter', 'Segoe UI', sans-serif";

/* ---------------------------------------------------------------------- */
/*  GLOBAL STYLE                                                           */
/* ---------------------------------------------------------------------- */
function GlobalStyle() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap');

      .ess-root { font-family: ${FONT_BODY}; background: ${C.bg}; color: ${C.text}; min-height: 100vh; position: relative; overflow-x: hidden; }
      .ess-root * { box-sizing: border-box; }
      .ess-display { font-family: ${FONT_DISPLAY}; }
      .ess-root ::selection { background: ${C.purple}; color: #fff; }

      .ess-bgfx {
        position: fixed; inset: 0; z-index: 0; pointer-events: none;
        background:
          radial-gradient(600px 400px at 15% -5%, rgba(155,107,255,0.16), transparent 60%),
          radial-gradient(700px 500px at 100% 10%, rgba(55,200,255,0.10), transparent 60%),
          radial-gradient(900px 600px at 50% 110%, rgba(155,107,255,0.08), transparent 60%),
          ${C.bg};
      }
      .ess-grid-overlay {
        position: fixed; inset: 0; z-index: 0; pointer-events: none; opacity: 0.35;
        background-image:
          linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
        background-size: 42px 42px;
        mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%);
      }

      .ess-glass {
        background: ${C.panel};
        border: 1px solid ${C.panelBorder};
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        border-radius: 16px;
      }
      .ess-glass-hover { transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease; }
      .ess-glass-hover:hover { transform: translateY(-3px); border-color: rgba(155,107,255,0.45); box-shadow: 0 10px 34px rgba(107,70,184,0.20); }

      .ess-btn {
        font-family: ${FONT_DISPLAY}; font-weight: 600; letter-spacing: .04em; text-transform: uppercase;
        border: none; cursor: pointer; border-radius: 12px; transition: transform .18s ease, box-shadow .18s ease, opacity .18s ease;
        display: inline-flex; align-items: center; justify-content: center; gap: 8px; white-space: nowrap;
      }
      .ess-btn:active { transform: scale(0.97); }
      .ess-btn:disabled { opacity: .45; cursor: not-allowed; }
      .ess-btn-primary {
        background: linear-gradient(135deg, ${C.purple}, ${C.blue});
        color: #05050a;
        box-shadow: 0 0 0 rgba(0,0,0,0), 0 6px 24px rgba(155,107,255,0.35);
      }
      .ess-btn-primary:hover:not(:disabled) { box-shadow: 0 8px 32px rgba(155,107,255,0.55), 0 0 0 1px rgba(255,255,255,0.15) inset; transform: translateY(-2px); }
      .ess-btn-ghost {
        background: rgba(255,255,255,0.04); color: ${C.text}; border: 1px solid ${C.panelBorder};
      }
      .ess-btn-ghost:hover:not(:disabled) { background: rgba(255,255,255,0.08); border-color: rgba(155,107,255,0.5); }
      .ess-btn-danger { background: rgba(255,93,108,0.14); color: ${C.danger}; border: 1px solid rgba(255,93,108,0.4); }
      .ess-btn-danger:hover:not(:disabled) { background: rgba(255,93,108,0.24); }
      .ess-btn-success { background: rgba(62,230,160,0.14); color: ${C.success}; border: 1px solid rgba(62,230,160,0.4); }
      .ess-btn-success:hover:not(:disabled) { background: rgba(62,230,160,0.24); }

      .ess-field label { font-family: ${FONT_DISPLAY}; font-weight: 600; letter-spacing: .03em; font-size: 13px; color: ${C.dim}; text-transform: uppercase; display: block; margin-bottom: 7px; }
      .ess-input {
        width: 100%; background: rgba(255,255,255,0.045); border: 1px solid ${C.panelBorder}; color: ${C.text};
        padding: 13px 15px; border-radius: 11px; font-size: 15px; font-family: ${FONT_BODY}; transition: border-color .18s ease, background .18s ease;
      }
      .ess-input::placeholder { color: ${C.dim2}; }
      .ess-input:focus { outline: none; border-color: ${C.purple}; background: rgba(155,107,255,0.06); box-shadow: 0 0 0 3px rgba(155,107,255,0.15); }
      .ess-input.ess-err { border-color: ${C.danger}; }
      .ess-errtext { color: ${C.danger}; font-size: 12.5px; margin-top: 6px; display: flex; align-items: center; gap: 5px; }

      .ess-badge { font-family: ${FONT_DISPLAY}; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; font-size: 11.5px; padding: 5px 11px; border-radius: 999px; display: inline-flex; align-items: center; gap: 5px; }
      .ess-badge-pending { background: rgba(242,193,78,0.14); color: ${C.warn}; border: 1px solid rgba(242,193,78,0.35); }
      .ess-badge-approved { background: rgba(62,230,160,0.14); color: ${C.success}; border: 1px solid rgba(62,230,160,0.35); }
      .ess-badge-rejected { background: rgba(255,93,108,0.14); color: ${C.danger}; border: 1px solid rgba(255,93,108,0.35); }
      .ess-badge-open { background: rgba(62,230,160,0.12); color: ${C.success}; border: 1px solid rgba(62,230,160,0.3); }

      @keyframes ess-pulse { 0%,100% { opacity: 1; } 50% { opacity: .55; } }
      .ess-livedot { width: 7px; height: 7px; border-radius: 50%; background: ${C.success}; animation: ess-pulse 1.6s ease-in-out infinite; }

      @keyframes ess-fadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
      .ess-fadeUp { animation: ess-fadeUp .6s cubic-bezier(.2,.8,.2,1) both; }

      @keyframes ess-glow { 0%,100% { filter: drop-shadow(0 0 18px rgba(155,107,255,0.55)) drop-shadow(0 0 36px rgba(55,200,255,0.25)); } 50% { filter: drop-shadow(0 0 28px rgba(155,107,255,0.85)) drop-shadow(0 0 54px rgba(55,200,255,0.45)); } }
      .ess-trophy-glow { animation: ess-glow 3.2s ease-in-out infinite; }

      @keyframes ess-burstline { from { stroke-dashoffset: 240; opacity: 0; } to { stroke-dashoffset: 0; opacity: 1; } }
      .ess-burst path { stroke-dasharray: 240; animation: ess-burstline 1.4s cubic-bezier(.2,.8,.2,1) both; }

      .ess-scrollbar::-webkit-scrollbar { width: 8px; height: 8px; }
      .ess-scrollbar::-webkit-scrollbar-thumb { background: rgba(155,107,255,0.4); border-radius: 8px; }
      .ess-scrollbar::-webkit-scrollbar-track { background: transparent; }

      .ess-nav-link { position: relative; font-family: ${FONT_DISPLAY}; font-weight: 600; letter-spacing: .03em; text-transform: uppercase; font-size: 14px; color: ${C.dim}; cursor: pointer; padding: 8px 2px; transition: color .2s ease; background: none; border: none; }
      .ess-nav-link:hover { color: ${C.text}; }
      .ess-nav-link.active { color: ${C.text}; }
      .ess-nav-link.active::after { content: ''; position: absolute; left: 0; right: 0; bottom: -2px; height: 2px; border-radius: 2px; background: linear-gradient(90deg, ${C.purple}, ${C.blue}); }

      .ess-step-dot { width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: ${FONT_DISPLAY}; font-weight: 700; font-size: 14px; border: 2px solid ${C.panelBorder}; color: ${C.dim2}; background: rgba(255,255,255,0.03); transition: all .25s ease; flex-shrink: 0; }
      .ess-step-dot.active { border-color: ${C.purple}; color: #fff; background: linear-gradient(135deg, ${C.purple}, ${C.blue}); box-shadow: 0 0 18px rgba(155,107,255,0.5); }
      .ess-step-dot.done { border-color: ${C.success}; color: ${C.success}; background: rgba(62,230,160,0.1); }
      .ess-step-line { flex: 1; height: 2px; background: ${C.panelBorder}; position: relative; overflow: hidden; }
      .ess-step-line-fill { position: absolute; inset: 0; background: linear-gradient(90deg, ${C.purple}, ${C.blue}); transform-origin: left; transition: transform .4s ease; }

      @media (max-width: 640px) { .ess-hide-mobile { display: none !important; } }
      @media (min-width: 641px) { .ess-hide-desktop { display: none !important; } }

      .ess-toast { animation: ess-fadeUp .35s ease both; }
      .ess-modal-backdrop { position: fixed; inset: 0; background: rgba(4,4,10,0.75); backdrop-filter: blur(4px); z-index: 60; display: flex; align-items: center; justify-content: center; padding: 20px; }
    `}</style>
  );
}

/* ---------------------------------------------------------------------- */
/*  ICONS / TROPHY                                                         */
/* ---------------------------------------------------------------------- */
function TrophyMark({ size = 40, glow = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={glow ? "ess-trophy-glow" : ""} fill="none">
      <defs>
        <linearGradient id="essTrophyGrad" x1="0" y1="0" x2="100" y2="100">
          <stop offset="0%" stopColor={C.purple} />
          <stop offset="100%" stopColor={C.blue} />
        </linearGradient>
      </defs>
      <path d="M30 12H70V34C70 47 61 56 50 56C39 56 30 47 30 34V12Z" stroke="url(#essTrophyGrad)" strokeWidth="4" fill="rgba(155,107,255,0.08)" />
      <path d="M30 18H16C16 30 22 38 30 40" stroke="url(#essTrophyGrad)" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M70 18H84C84 30 78 38 70 40" stroke="url(#essTrophyGrad)" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="45" y="55" width="10" height="16" fill="url(#essTrophyGrad)" />
      <path d="M32 88H68L64 72H36L32 88Z" stroke="url(#essTrophyGrad)" strokeWidth="4" fill="rgba(155,107,255,0.08)" strokeLinejoin="round" />
      <circle cx="50" cy="30" r="7" fill="url(#essTrophyGrad)" />
    </svg>
  );
}

function BurstFX() {
  const lines = 14;
  return (
    <svg viewBox="0 0 400 400" className="ess-burst" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
      {Array.from({ length: lines }).map((_, i) => {
        const angle = (360 / lines) * i;
        const rad = (angle * Math.PI) / 180;
        const x1 = 200 + Math.cos(rad) * 60;
        const y1 = 200 + Math.sin(rad) * 60;
        const x2 = 200 + Math.cos(rad) * (150 + (i % 3) * 20);
        const y2 = 200 + Math.sin(rad) * (150 + (i % 3) * 20);
        const col = i % 2 === 0 ? C.purple : C.blue;
        return (
          <path
            key={i}
            d={`M${x1},${y1} L${x2},${y2}`}
            stroke={col}
            strokeWidth={i % 3 === 0 ? 2.4 : 1.2}
            strokeLinecap="round"
            opacity={0.55}
            style={{ animationDelay: `${i * 0.03}s` }}
          />
        );
      })}
    </svg>
  );
}

/* ---------------------------------------------------------------------- */
/*  STORAGE HELPERS                                                        */
/* ---------------------------------------------------------------------- */
const PLAYERS_KEY = "ess2-players-v2";
const CAPTAINS_KEY = "ess2-captains-v1";
const RULES_KEY = "ess2-rules-v2";

async function loadPlayers() {
  try {
    const res = await window.storage.get(PLAYERS_KEY, true);
    return res && res.value ? JSON.parse(res.value) : [];
  } catch (e) {
    return [];
  }
}
async function savePlayers(players) {
  try {
    const res = await window.storage.set(PLAYERS_KEY, JSON.stringify(players), true);
    return !!res;
  } catch (e) {
    return false;
  }
}

async function loadCaptains() {
  try {
    const res = await window.storage.get(CAPTAINS_KEY, true);
    return res && res.value ? JSON.parse(res.value) : [];
  } catch (e) {
    return [];
  }
}
async function saveCaptains(captains) {
  try {
    const res = await window.storage.set(CAPTAINS_KEY, JSON.stringify(captains), true);
    return !!res;
  } catch (e) {
    return false;
  }
}

const DEFAULT_RULES = [
  { id: "r1", title: "One registration per player", body: "Each player may submit only one registration for Season 2. Duplicate entries under a different username will be removed." },
  { id: "r2", title: "Accurate registration details", body: "Player name and username must be entered accurately. Mismatched or false details may result in disqualification." },
  { id: "r3", title: "Unique username", body: "Every registered username must be unique. Duplicate registrations using an already-taken username will be rejected." },
  { id: "r4", title: "Registration approval", body: "All submitted registrations are reviewed by tournament organizers and marked Pending, Approved, or Rejected." },
  { id: "r5", title: "Fair play", body: "Any form of cheating, smurfing, or account sharing during the tournament will result in immediate disqualification." },
];

async function loadRules() {
  try {
    const res = await window.storage.get(RULES_KEY, true);
    return res && res.value ? JSON.parse(res.value) : DEFAULT_RULES;
  } catch (e) {
    return DEFAULT_RULES;
  }
}

function genRegId(existing) {
  let id;
  do {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let s = "";
    for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
    id = `ESS2-${s}`;
  } while (existing.some((p) => p.regId === id));
  return id;
}

/* ---------------------------------------------------------------------- */
/*  VALIDATION                                                             */
/* ---------------------------------------------------------------------- */
const NAME_RE = /^[A-Za-z][A-Za-z\s.'-]{1,49}$/;
const JERSEY_RE = /^[0-9]{1,3}$/;

function validateStep(step, data) {
  const e = {};
  if (step === 0) {
    if (!NAME_RE.test((data.playerName || "").trim())) e.playerName = "Enter a valid full name (letters only, 2-50 chars).";
    if (!(data.playerUsername || "").trim()) e.playerUsername = "Username is required.";
  }
  if (step === 1) {
    if (!JERSEY_RE.test((data.jerseyNumber || "").trim())) e.jerseyNumber = "Enter a valid jersey number (0-999).";
  }
  return e;
}

function validateCaptain(data) {
  const e = {};
  if (!(data.teamName || "").trim()) e.teamName = "Team name is required.";
  if (!(data.captainUsername || "").trim()) e.captainUsername = "Captain username is required.";
  if (!(data.retainedUsername || "").trim()) e.retainedUsername = "Retained player username is required.";
  return e;
}

/* ---------------------------------------------------------------------- */
/*  TOAST                                                                  */
/* ---------------------------------------------------------------------- */
function useToasts() {
  const [toasts, setToasts] = useState([]);
  const push = useCallback((type, msg) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, type, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4200);
  }, []);
  return { toasts, push };
}

function ToastStack({ toasts }) {
  return (
    <div style={{ position: "fixed", top: 18, right: 18, zIndex: 80, display: "flex", flexDirection: "column", gap: 10, maxWidth: "min(90vw, 360px)" }}>
      {toasts.map((t) => (
        <div key={t.id} className="ess-glass ess-toast" style={{ padding: "13px 16px", display: "flex", alignItems: "center", gap: 10, borderColor: t.type === "error" ? "rgba(255,93,108,0.5)" : t.type === "success" ? "rgba(62,230,160,0.5)" : C.panelBorder }}>
          {t.type === "error" ? <XCircle size={18} color={C.danger} /> : t.type === "success" ? <CheckCircle2 size={18} color={C.success} /> : <Sparkles size={18} color={C.purple} />}
          <span style={{ fontSize: 14 }}>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  NAV                                                                    */
/* ---------------------------------------------------------------------- */
function Nav({ page, setPage }) {
  const [open, setOpen] = useState(false);
  const links = [
    { id: "home", label: "Home" },
    { id: "register", label: "Register" },
    { id: "players", label: "Players" },
    { id: "rules", label: "Rules" },
    { id: "contact", label: "Contact" },
  ];
  const go = (id) => { setPage(id); setOpen(false); };
  return (
    <div style={{ position: "sticky", top: 0, zIndex: 50 }}>
      <div className="ess-glass" style={{ borderRadius: 0, borderLeft: "none", borderRight: "none", borderTop: "none" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "14px 22px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => go("home")}>
            <TrophyMark size={30} />
            <div style={{ lineHeight: 1.05 }}>
              <div className="ess-display" style={{ fontSize: 17, fontWeight: 700, letterSpacing: ".02em" }}>ELITE SUPER SMASH</div>
              <div style={{ fontSize: 10.5, color: C.dim, fontWeight: 600, letterSpacing: ".12em" }}>SEASON 2</div>
            </div>
          </div>

          <div className="ess-hide-mobile" style={{ display: "flex", alignItems: "center", gap: 30 }}>
            {links.map((l) => (
              <button key={l.id} className={`ess-nav-link ${page === l.id ? "active" : ""}`} onClick={() => go(l.id)}>{l.label}</button>
            ))}
          </div>

          <div className="ess-hide-mobile">
            <button className="ess-btn ess-btn-primary" style={{ padding: "11px 20px", fontSize: 13 }} onClick={() => go("register")}>
              Player Registration <ArrowRight size={15} />
            </button>
          </div>

          <button className="ess-hide-desktop" style={{ background: "none", border: "none", color: C.text, cursor: "pointer" }} onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="ess-hide-desktop ess-glass ess-fadeUp" style={{ borderRadius: 0, padding: "10px 22px 20px", display: "flex", flexDirection: "column", gap: 4 }}>
          {links.map((l) => (
            <button key={l.id} className={`ess-nav-link ${page === l.id ? "active" : ""}`} style={{ textAlign: "left", padding: "12px 4px", fontSize: 16 }} onClick={() => go(l.id)}>{l.label}</button>
          ))}
          <button className="ess-btn ess-btn-primary" style={{ marginTop: 10, padding: "14px", fontSize: 14, width: "100%" }} onClick={() => go("register")}>
            Player Registration Open
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  HOME PAGE                                                              */
/* ---------------------------------------------------------------------- */
function Home({ setPage, playerCount }) {
  return (
    <div>
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "70px 22px 40px", position: "relative" }}>
        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
          <div style={{ position: "relative", width: 220, height: 220, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 8 }}>
            <BurstFX />
            <TrophyMark size={108} glow />
          </div>

          <div className="ess-badge ess-badge-open ess-fadeUp" style={{ marginBottom: 22 }}>
            <span className="ess-livedot" /> Registration Open &nbsp;•&nbsp; Season 2
          </div>

          <h1 className="ess-display ess-fadeUp" style={{ fontSize: "clamp(2.6rem, 7vw, 5rem)", fontWeight: 700, lineHeight: 1.02, margin: 0, letterSpacing: "-0.01em" }}>
            <span style={{ background: `linear-gradient(120deg, ${C.text}, ${C.purple} 60%, ${C.blue})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              ELITE SUPER SMASH
            </span>
          </h1>
          <div className="ess-display ess-fadeUp" style={{ fontSize: "clamp(1.3rem, 3vw, 2rem)", fontWeight: 700, color: C.dim, letterSpacing: ".08em", marginTop: 6 }}>
            SEASON 2
          </div>
          <p className="ess-fadeUp" style={{ marginTop: 20, fontSize: "clamp(1rem, 2.4vw, 1.25rem)", color: C.dim, fontWeight: 500, maxWidth: 560 }}>
            The Battle Begins Again
          </p>
          <p className="ess-fadeUp" style={{ marginTop: 14, color: C.dim2, maxWidth: 620, lineHeight: 1.7, fontSize: 15 }}>
            A premier competitive tournament built for players who show up to win. Lock in your username and
            step onto the biggest stage of Season 2.
          </p>

          <div className="ess-fadeUp" style={{ display: "flex", gap: 14, marginTop: 34, flexWrap: "wrap", justifyContent: "center" }}>
            <button className="ess-btn ess-btn-primary" style={{ padding: "17px 34px", fontSize: 15 }} onClick={() => setPage("register")}>
              <Swords size={18} /> Player Registration Open
            </button>
            <button className="ess-btn ess-btn-ghost" style={{ padding: "17px 28px", fontSize: 15 }} onClick={() => setPage("players")}>
              View Registered Players
            </button>
          </div>
        </div>

        <div className="ess-fadeUp" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginTop: 64 }}>
          {[
            { icon: <Trophy size={20} color={C.gold} />, label: "Tournament", value: "Elite Super Smash" },
            { icon: <Gamepad2 size={20} color={C.purple} />, label: "Season", value: "Season 2" },
            { icon: <Users size={20} color={C.blue} />, label: "Players Registered", value: String(playerCount) },
            { icon: <ShieldCheck size={20} color={C.success} />, label: "Status", value: "Registration Open" },
          ].map((s, i) => (
            <div key={i} className="ess-glass ess-glass-hover" style={{ padding: "20px 18px" }}>
              <div style={{ marginBottom: 10 }}>{s.icon}</div>
              <div style={{ fontSize: 12, color: C.dim, fontWeight: 600, letterSpacing: ".04em", textTransform: "uppercase" }}>{s.label}</div>
              <div className="ess-display" style={{ fontSize: 21, fontWeight: 700, marginTop: 3 }}>{s.value}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "20px 22px 90px" }}>
        <div className="ess-glass" style={{ padding: "40px 32px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 28, alignItems: "center" }}>
          <div>
            <div className="ess-display" style={{ fontSize: 24, fontWeight: 700, marginBottom: 10 }}>Every player fights for their own spot.</div>
            <p style={{ color: C.dim, lineHeight: 1.7, fontSize: 14.5 }}>
              Season 2 registration is open to every player. Register solo with your name and username,
              and your entry becomes visible to everyone the moment it's submitted.
            </p>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button className="ess-btn ess-btn-primary" style={{ padding: "16px 30px", fontSize: 14 }} onClick={() => setPage("register")}>
              Register Now <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  REGISTRATION WIZARD                                                    */
/* ---------------------------------------------------------------------- */
const STEP_LABELS = ["Player Details", "Jersey Number", "Review", "Submit"];

function Field({ label, error, children }) {
  return (
    <div className="ess-field" style={{ marginBottom: 20 }}>
      <label>{label}</label>
      {children}
      {error && <div className="ess-errtext"><AlertTriangle size={13} /> {error}</div>}
    </div>
  );
}

function PlayerRegister({ players, setPlayers, push, setPage }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ playerName: "", playerUsername: "", jerseyNumber: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);

  const set = (k, v) => setData((d) => ({ ...d, [k]: v }));

  const next = () => {
    const e = validateStep(step, data);
    setErrors(e);
    if (Object.keys(e).length === 0) setStep((s) => Math.min(s + 1, 3));
  };
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const submit = async () => {
    const e = { ...validateStep(0, data), ...validateStep(1, data) };
    if (Object.keys(e).length) { setErrors(e); push("error", "Please fix the highlighted fields before submitting."); return; }

    const dupUser = players.some((p) => p.playerUsername.toLowerCase() === data.playerUsername.trim().toLowerCase());
    if (dupUser) { push("error", "That username is already registered."); return; }

    setSubmitting(true);
    const regId = genRegId(players);
    const player = {
      id: regId,
      regId,
      playerName: data.playerName.trim(),
      playerUsername: data.playerUsername.trim(),
      jerseyNumber: data.jerseyNumber.trim(),
      status: "pending",
      registeredAt: new Date().toISOString(),
    };
    const updated = [...players, player];
    const ok = await savePlayers(updated);
    setSubmitting(false);
    if (!ok) { push("error", "Could not save your registration. Please try again."); return; }
    setPlayers(updated);
    setSuccess(player);
    push("success", "Registration submitted successfully.");
  };

  if (success) {
    return (
      <div style={{ maxWidth: 640, margin: "0 auto", padding: "80px 22px 100px" }}>
        <div className="ess-glass ess-fadeUp" style={{ padding: "44px 34px", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 18 }}>
            <div style={{ width: 74, height: 74, borderRadius: "50%", background: "rgba(62,230,160,0.14)", border: `1px solid rgba(62,230,160,0.4)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <CheckCircle2 size={38} color={C.success} />
            </div>
          </div>
          <div className="ess-display" style={{ fontSize: 28, fontWeight: 700 }}>Registration Successful!</div>
          <p style={{ color: C.dim, marginTop: 8, fontSize: 14.5 }}>You're locked in for Elite Super Smash — Season 2. Details are below.</p>

          <div style={{ textAlign: "left", marginTop: 28, display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              ["Player Name", success.playerName],
              ["Player Username", success.playerUsername],
              ["Jersey Number", `#${success.jerseyNumber}`],
              ["Registration ID", success.regId],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: "rgba(255,255,255,0.03)", borderRadius: 10, border: `1px solid ${C.panelBorder}` }}>
                <span style={{ fontSize: 12.5, color: C.dim, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".03em" }}>{k}</span>
                <span style={{ fontWeight: 600, fontSize: 14.5 }}>{v}</span>
              </div>
            ))}
          </div>

          <div className="ess-badge ess-badge-pending" style={{ marginTop: 22 }}>
            <Clock size={13} /> Awaiting Organizer Approval
          </div>

          <div style={{ marginTop: 24, padding: "16px 18px", borderRadius: 12, background: "rgba(155,107,255,0.08)", border: `1px solid rgba(155,107,255,0.3)`, textAlign: "left" }}>
            <div style={{ fontSize: 14, lineHeight: 1.6 }}>
              Thank you for registering in ESS 2. Join our channel for more updates —{" "}
              <a href="https://t.me/elitesupersmash" target="_blank" rel="noopener noreferrer" style={{ color: C.blue, fontWeight: 600, textDecoration: "none" }}>@elitesupersmash on Telegram</a>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 30, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="ess-btn ess-btn-primary" style={{ padding: "14px 26px", fontSize: 14 }} onClick={() => setPage("players")}>View Registered Players</button>
            <button className="ess-btn ess-btn-ghost" style={{ padding: "14px 26px", fontSize: 14 }} onClick={() => setPage("home")}>Back to Home</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "20px 22px 100px" }}>
      <div style={{ display: "flex", alignItems: "center", marginBottom: 34, padding: "0 4px" }}>
        {STEP_LABELS.map((label, i) => (
          <div key={label} style={{ display: "flex", alignItems: "center", flex: i < STEP_LABELS.length - 1 ? 1 : "0 0 auto" }}>
            <div className={`ess-step-dot ${i === step ? "active" : i < step ? "done" : ""}`}>{i < step ? <CheckCircle2 size={16} /> : i + 1}</div>
            {i < STEP_LABELS.length - 1 && (
              <div className="ess-step-line ess-hide-mobile">
                <div className="ess-step-line-fill" style={{ transform: `scaleX(${i < step ? 1 : 0})` }} />
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="ess-hide-desktop" style={{ textAlign: "center", marginBottom: 24, fontSize: 13, color: C.dim, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".04em" }}>
        Step {step + 1} of 4 — {STEP_LABELS[step]}
      </div>

      <div className="ess-glass ess-fadeUp" style={{ padding: "32px 26px" }}>
        {step === 0 && (
          <div>
            <Field label="Player Full Name" error={errors.playerName}>
              <input className={`ess-input ${errors.playerName ? "ess-err" : ""}`} placeholder="e.g. Arjun Mehta" value={data.playerName} onChange={(e) => set("playerName", e.target.value)} />
            </Field>
            <Field label="Player Username" error={errors.playerUsername}>
              <input className={`ess-input ${errors.playerUsername ? "ess-err" : ""}`} placeholder="e.g. xyz or @xyz" value={data.playerUsername} onChange={(e) => set("playerUsername", e.target.value)} />
            </Field>
          </div>
        )}

        {step === 1 && (
          <div>
            <Field label="Jersey Number" error={errors.jerseyNumber}>
              <input className={`ess-input ${errors.jerseyNumber ? "ess-err" : ""}`} placeholder="e.g. 7" inputMode="numeric" maxLength={3} value={data.jerseyNumber} onChange={(e) => set("jerseyNumber", e.target.value.replace(/[^0-9]/g, ""))} />
            </Field>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="ess-display" style={{ fontSize: 16, fontWeight: 700, marginBottom: 18, textTransform: "uppercase", letterSpacing: ".03em", color: C.dim }}>Review Registration</div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
              <div className="ess-display" style={{ width: 56, height: 56, borderRadius: "50%", background: "linear-gradient(135deg, rgba(155,107,255,0.25), rgba(55,200,255,0.25))", border: `1px solid ${C.panelBorder}`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18 }}>
                #{data.jerseyNumber || "-"}
              </div>
              <div className="ess-display" style={{ fontSize: 20, fontWeight: 700 }}>{data.playerName}</div>
            </div>
            {[
              ["Player Name", data.playerName, 0],
              ["Player Username", data.playerUsername, 0],
              ["Jersey Number", `#${data.jerseyNumber}`, 1],
            ].map(([k, v, s]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 4px", borderBottom: `1px solid ${C.panelBorder}` }}>
                <span style={{ fontSize: 12.5, color: C.dim, fontWeight: 600, textTransform: "uppercase" }}>{k}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 600, fontSize: 14.5 }}>
                  {v}
                  <button onClick={() => setStep(s)} style={{ background: "none", border: "none", color: C.purple, cursor: "pointer", display: "flex" }} aria-label="Edit"><Pencil size={13} /></button>
                </span>
              </div>
            ))}
          </div>
        )}

        {step === 3 && (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div className="ess-display" style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>Ready to submit</div>
            <p style={{ color: C.dim, fontSize: 14, marginBottom: 26 }}>By submitting, you confirm all details above are accurate. Your registration will be marked pending until an organizer approves it.</p>
            <button className="ess-btn ess-btn-primary" disabled={submitting} style={{ padding: "16px 34px", fontSize: 15, width: "100%" }} onClick={submit}>
              {submitting ? "Submitting..." : "Submit Registration"}
            </button>
          </div>
        )}

        {step < 3 && (
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 30 }}>
            <button className="ess-btn ess-btn-ghost" style={{ padding: "13px 20px", fontSize: 13, visibility: step === 0 ? "hidden" : "visible" }} onClick={back}>
              <ChevronLeft size={15} /> Back
            </button>
            <button className="ess-btn ess-btn-primary" style={{ padding: "13px 24px", fontSize: 13 }} onClick={next}>
              {step === 2 ? "Proceed to Submit" : "Continue"} <ChevronRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function CaptainRegister({ captains, setCaptains, push, setPage }) {
  const [data, setData] = useState({ teamName: "", captainUsername: "", retainedUsername: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);

  const set = (k, v) => setData((d) => ({ ...d, [k]: v }));

  const submit = async () => {
    const e = validateCaptain(data);
    if (Object.keys(e).length) { setErrors(e); push("error", "Please fix the highlighted fields before submitting."); return; }

    const dupTeam = captains.some((c) => c.teamName.toLowerCase() === data.teamName.trim().toLowerCase());
    const dupCaptain = captains.some((c) => c.captainUsername.toLowerCase() === data.captainUsername.trim().toLowerCase());
    if (dupTeam) { push("error", "That team name is already registered."); return; }
    if (dupCaptain) { push("error", "That captain username is already registered."); return; }

    setSubmitting(true);
    const regId = genRegId(captains);
    const captain = {
      id: regId,
      regId,
      teamName: data.teamName.trim(),
      captainUsername: data.captainUsername.trim(),
      retainedUsername: data.retainedUsername.trim(),
      status: "pending",
      registeredAt: new Date().toISOString(),
    };
    const updated = [...captains, captain];
    const ok = await saveCaptains(updated);
    setSubmitting(false);
    if (!ok) { push("error", "Could not save your registration. Please try again."); return; }
    setCaptains(updated);
    setSuccess(captain);
    push("success", "Captain registration submitted successfully.");
  };

  if (success) {
    return (
      <div style={{ maxWidth: 640, margin: "0 auto", padding: "40px 22px 100px" }}>
        <div className="ess-glass ess-fadeUp" style={{ padding: "44px 34px", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 18 }}>
            <div style={{ width: 74, height: 74, borderRadius: "50%", background: "rgba(62,230,160,0.14)", border: `1px solid rgba(62,230,160,0.4)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <CheckCircle2 size={38} color={C.success} />
            </div>
          </div>
          <div className="ess-display" style={{ fontSize: 28, fontWeight: 700 }}>Registration Successful!</div>
          <p style={{ color: C.dim, marginTop: 8, fontSize: 14.5 }}>Your team is locked in for Elite Super Smash — Season 2. Details are below.</p>

          <div style={{ textAlign: "left", marginTop: 28, display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              ["Team Name", success.teamName],
              ["Captain Username", success.captainUsername],
              ["Retained Player Username", success.retainedUsername],
              ["Registration ID", success.regId],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: "rgba(255,255,255,0.03)", borderRadius: 10, border: `1px solid ${C.panelBorder}` }}>
                <span style={{ fontSize: 12.5, color: C.dim, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".03em" }}>{k}</span>
                <span style={{ fontWeight: 600, fontSize: 14.5 }}>{v}</span>
              </div>
            ))}
          </div>

          <div className="ess-badge ess-badge-pending" style={{ marginTop: 22 }}>
            <Clock size={13} /> Awaiting Organizer Approval
          </div>

          <div style={{ marginTop: 24, padding: "16px 18px", borderRadius: 12, background: "rgba(155,107,255,0.08)", border: `1px solid rgba(155,107,255,0.3)`, textAlign: "left" }}>
            <div style={{ fontSize: 14, lineHeight: 1.6 }}>
              Thank you for registering in ESS 2. Join our channel for more updates —{" "}
              <a href="https://t.me/elitesupersmash" target="_blank" rel="noopener noreferrer" style={{ color: C.blue, fontWeight: 600, textDecoration: "none" }}>@elitesupersmash on Telegram</a>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 30, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="ess-btn ess-btn-ghost" style={{ padding: "14px 26px", fontSize: 14 }} onClick={() => setPage("home")}>Back to Home</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "20px 22px 100px" }}>
      <div className="ess-glass ess-fadeUp" style={{ padding: "32px 26px" }}>
        <div style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "14px 16px", background: "rgba(242,193,78,0.08)", border: `1px solid rgba(242,193,78,0.3)`, borderRadius: 12, marginBottom: 22 }}>
          <AlertTriangle size={18} color={C.warn} style={{ flexShrink: 0, marginTop: 1 }} />
          <div style={{ fontSize: 13.5, color: C.text, lineHeight: 1.5 }}>
            <strong>Only one retained player is allowed per team.</strong>
          </div>
        </div>

        <Field label="Team Name" error={errors.teamName}>
          <input className={`ess-input ${errors.teamName ? "ess-err" : ""}`} placeholder="e.g. Shadow Reapers" value={data.teamName} onChange={(e) => set("teamName", e.target.value)} />
        </Field>
        <Field label="Captain Username" error={errors.captainUsername}>
          <input className={`ess-input ${errors.captainUsername ? "ess-err" : ""}`} placeholder="e.g. xyz or @xyz" value={data.captainUsername} onChange={(e) => set("captainUsername", e.target.value)} />
        </Field>
        <Field label="Retained Player Username" error={errors.retainedUsername}>
          <input className={`ess-input ${errors.retainedUsername ? "ess-err" : ""}`} placeholder="e.g. xyz or @xyz" value={data.retainedUsername} onChange={(e) => set("retainedUsername", e.target.value)} />
        </Field>

        <button className="ess-btn ess-btn-primary" disabled={submitting} style={{ padding: "16px 34px", fontSize: 15, width: "100%", marginTop: 8 }} onClick={submit}>
          {submitting ? "Submitting..." : "Submit Captain Registration"}
        </button>
      </div>
    </div>
  );
}

function RegisterPage({ players, setPlayers, captains, setCaptains, push, setPage }) {
  const [mode, setMode] = useState("player");
  return (
    <div>
      <div style={{ maxWidth: 640, margin: "0 auto", padding: "56px 22px 0" }}>
        <div style={{ textAlign: "center", marginBottom: 26 }}>
          <div className="ess-display" style={{ fontSize: 30, fontWeight: 700 }}>{mode === "player" ? "Player Registration" : "Captain Registration"}</div>
          <p style={{ color: C.dim, marginTop: 6, fontSize: 14.5 }}>
            {mode === "player" ? "A few quick steps to lock in your spot for Season 2." : "Register your team with a captain and one retained player."}
          </p>
        </div>
        <div className="ess-glass" style={{ display: "inline-flex", padding: 5, borderRadius: 12, margin: "0 auto 8px", position: "relative" }}>
          <div style={{ display: "flex", gap: 4 }}>
            <button
              className="ess-btn"
              style={{ padding: "10px 20px", fontSize: 12.5, background: mode === "player" ? `linear-gradient(135deg, ${C.purple}, ${C.blue})` : "transparent", color: mode === "player" ? "#05050a" : C.dim }}
              onClick={() => setMode("player")}
            >
              Player Registration
            </button>
            <button
              className="ess-btn"
              style={{ padding: "10px 20px", fontSize: 12.5, background: mode === "captain" ? `linear-gradient(135deg, ${C.purple}, ${C.blue})` : "transparent", color: mode === "captain" ? "#05050a" : C.dim }}
              onClick={() => setMode("captain")}
            >
              Captain Registration
            </button>
          </div>
        </div>
      </div>
      {mode === "player"
        ? <PlayerRegister players={players} setPlayers={setPlayers} push={push} setPage={setPage} />
        : <CaptainRegister captains={captains} setCaptains={setCaptains} push={push} setPage={setPage} />}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  PLAYERS PAGE                                                           */
/* ---------------------------------------------------------------------- */
function StatusBadge({ status }) {
  if (status === "approved") return <span className="ess-badge ess-badge-approved"><CheckCircle2 size={12} /> Approved</span>;
  if (status === "rejected") return <span className="ess-badge ess-badge-rejected"><XCircle size={12} /> Rejected</span>;
  return <span className="ess-badge ess-badge-pending"><Clock size={12} /> Pending</span>;
}

function PlayersPage({ players, loading, onRefresh }) {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return players;
    return players.filter((p) => p.playerName.toLowerCase().includes(query) || p.playerUsername.toLowerCase().includes(query));
  }, [q, players]);

  return (
    <div style={{ maxWidth: 1180, margin: "0 auto", padding: "56px 22px 100px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 26 }}>
        <div>
          <div className="ess-display" style={{ fontSize: 30, fontWeight: 700 }}>Registered Players</div>
          <p style={{ color: C.dim, marginTop: 6, fontSize: 14.5 }}>{players.length} player{players.length === 1 ? "" : "s"} locked in for Season 2. Visible to everyone.</p>
        </div>
        <button className="ess-btn ess-btn-ghost" style={{ padding: "11px 18px", fontSize: 13 }} onClick={onRefresh}>
          <RefreshCcw size={15} /> Refresh
        </button>
      </div>

      <div style={{ position: "relative", marginBottom: 30, maxWidth: 460 }}>
        <Search size={17} color={C.dim2} style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)" }} />
        <input className="ess-input" style={{ paddingLeft: 44 }} placeholder="Search by player name or username" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "60px 0", color: C.dim }}>Loading registered players...</div>
      ) : filtered.length === 0 ? (
        <div className="ess-glass" style={{ padding: "60px 24px", textAlign: "center", color: C.dim }}>
          {players.length === 0 ? "No players have registered yet. Be the first to lock in your spot." : "No players match your search."}
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 18 }}>
          {filtered.map((p) => (
            <div key={p.id} className="ess-glass ess-glass-hover" style={{ padding: 22 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                <div className="ess-display" style={{ width: 54, height: 54, borderRadius: "50%", background: "linear-gradient(135deg, rgba(155,107,255,0.25), rgba(55,200,255,0.25))", border: `1px solid ${C.panelBorder}`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 16 }}>
                  #{p.jerseyNumber || "-"}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div className="ess-display" style={{ fontSize: 17, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.playerName}</div>
                  <div style={{ fontSize: 13, color: C.dim2 }}>{p.playerUsername}</div>
                </div>
              </div>
              <StatusBadge status={p.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  RULES PAGE                                                             */
/* ---------------------------------------------------------------------- */
function RulesPage({ rules }) {
  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "56px 22px 100px" }}>
      <div className="ess-display" style={{ fontSize: 30, fontWeight: 700, marginBottom: 8 }}>Tournament Rules</div>
      <p style={{ color: C.dim, marginBottom: 30, fontSize: 14.5 }}>Please read carefully before registering.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {rules.map((r, i) => (
          <div key={r.id} className="ess-glass" style={{ padding: "20px 22px", display: "flex", gap: 16 }}>
            <div className="ess-display" style={{ fontSize: 20, fontWeight: 700, color: C.purple, flexShrink: 0, minWidth: 28 }}>{String(i + 1).padStart(2, "0")}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15.5, marginBottom: 4 }}>{r.title}</div>
              <div style={{ color: C.dim, fontSize: 13.5, lineHeight: 1.6 }}>{r.body}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  CONTACT PAGE                                                           */
/* ---------------------------------------------------------------------- */
function ContactPage() {
  const cards = [
    { icon: <Mail size={20} color={C.purple} />, title: "Registration Support", body: "Questions about signing up or fixing a submitted detail.", value: "register@elitesupersmash" },
    { icon: <ShieldCheck size={20} color={C.blue} />, title: "Organizer Team", body: "General tournament inquiries and partnership requests.", value: "organizers@elitesupersmash" },
    { icon: <MessageSquareText size={20} color={C.gold} />, title: "Community", body: "Live updates and announcements for Season 2.", value: "Follow official tournament channels" },
  ];
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "56px 22px 100px" }}>
      <div className="ess-display" style={{ fontSize: 30, fontWeight: 700, marginBottom: 8 }}>Contact Organizers</div>
      <p style={{ color: C.dim, marginBottom: 30, fontSize: 14.5 }}>Reach out to the Elite Super Smash Season 2 team.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18 }}>
        {cards.map((c, i) => (
          <div key={i} className="ess-glass ess-glass-hover" style={{ padding: 24 }}>
            <div style={{ marginBottom: 14 }}>{c.icon}</div>
            <div style={{ fontWeight: 700, fontSize: 15.5, marginBottom: 6 }}>{c.title}</div>
            <div style={{ color: C.dim, fontSize: 13, lineHeight: 1.6, marginBottom: 12 }}>{c.body}</div>
            <div style={{ fontSize: 13.5, color: C.blue, fontWeight: 600 }}>{c.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  ADMIN PAGE                                                             */
/* ---------------------------------------------------------------------- */
const ADMIN_CODE = "ESSECLIPSE4545";

function AdminLogin({ onUnlock }) {
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  const submit = () => {
    if (code === ADMIN_CODE) { onUnlock(); } else { setErr("Incorrect access code."); }
  };
  return (
    <div style={{ maxWidth: 420, margin: "0 auto", padding: "90px 22px 100px" }}>
      <div className="ess-glass" style={{ padding: "36px 30px", textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
          <div style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(155,107,255,0.12)", border: `1px solid rgba(155,107,255,0.4)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Lock size={26} color={C.purple} />
          </div>
        </div>
        <div className="ess-display" style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Admin Access</div>
        <p style={{ color: C.dim, fontSize: 13.5, marginBottom: 22 }}>Enter the organizer access code to manage registrations.</p>
        <input className={`ess-input ${err ? "ess-err" : ""}`} type="password" placeholder="Access code" value={code} onChange={(e) => { setCode(e.target.value); setErr(""); }} onKeyDown={(e) => e.key === "Enter" && submit()} />
        {err && <div className="ess-errtext" style={{ justifyContent: "center", marginTop: 8 }}><AlertTriangle size={13} /> {err}</div>}
        <button className="ess-btn ess-btn-primary" style={{ width: "100%", padding: "14px", fontSize: 14, marginTop: 18 }} onClick={submit}>Unlock Dashboard</button>
      </div>
    </div>
  );
}

function EditModal({ record, fields, title, onClose, onSave }) {
  const [form, setForm] = useState({ ...record });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  return (
    <div className="ess-modal-backdrop" onClick={onClose}>
      <div className="ess-glass ess-scrollbar" style={{ maxWidth: 480, width: "100%", maxHeight: "88vh", overflowY: "auto", padding: 26 }} onClick={(e) => e.stopPropagation()}>
        <div className="ess-display" style={{ fontSize: 19, fontWeight: 700, marginBottom: 18 }}>{title || "Edit Registration"}</div>
        {fields.map(([label, key]) => (
          <Field key={key} label={label}>
            <input className="ess-input" value={form[key]} onChange={(e) => set(key, e.target.value)} />
          </Field>
        ))}
        <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
          <button className="ess-btn ess-btn-ghost" style={{ flex: 1, padding: "13px", fontSize: 13 }} onClick={onClose}>Cancel</button>
          <button className="ess-btn ess-btn-primary" style={{ flex: 1, padding: "13px", fontSize: 13 }} onClick={() => onSave(form)}>Save Changes</button>
        </div>
      </div>
    </div>
  );
}

function CopyDataModal({ text, count, title, onClose, push }) {
  const textareaRef = { current: null };
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      push("success", "All registration data copied to clipboard.");
    } catch (e) {
      if (textareaRef.current) {
        textareaRef.current.select();
        try { document.execCommand("copy"); push("success", "Copied to clipboard."); }
        catch (e2) { push("error", "Could not copy automatically — select the text manually."); }
      }
    }
  };
  return (
    <div className="ess-modal-backdrop" onClick={onClose}>
      <div className="ess-glass ess-scrollbar" style={{ maxWidth: 640, width: "100%", maxHeight: "85vh", padding: 26, display: "flex", flexDirection: "column" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <div className="ess-display" style={{ fontSize: 19, fontWeight: 700 }}>{title || "All Registered Players"}</div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: C.dim, cursor: "pointer" }}><X size={20} /></button>
        </div>
        <p style={{ color: C.dim, fontSize: 13, marginBottom: 16 }}>{count} entr{count === 1 ? "y" : "ies"} — copy this list to share or paste anywhere.</p>
        <textarea
          ref={(el) => { textareaRef.current = el; }}
          readOnly
          value={text}
          className="ess-input ess-scrollbar"
          style={{ flex: 1, minHeight: 260, fontFamily: "monospace", fontSize: 12.5, lineHeight: 1.6, resize: "vertical" }}
          onFocus={(e) => e.target.select()}
        />
        <button className="ess-btn ess-btn-primary" style={{ marginTop: 16, padding: "13px", fontSize: 13 }} onClick={handleCopy}>
          <Copy size={15} /> Copy All to Clipboard
        </button>
      </div>
    </div>
  );
}

function AdminPanel({ players, setPlayers, captains, setCaptains, push }) {
  const [unlocked, setUnlocked] = useState(false);
  const [tab, setTab] = useState("players");
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [showCopyData, setShowCopyData] = useState(false);

  const filteredPlayers = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return players;
    return players.filter((p) => p.playerName.toLowerCase().includes(query) || p.playerUsername.toLowerCase().includes(query) || p.regId.toLowerCase().includes(query));
  }, [q, players]);

  const filteredCaptains = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return captains;
    return captains.filter((c) => c.teamName.toLowerCase().includes(query) || c.captainUsername.toLowerCase().includes(query) || c.retainedUsername.toLowerCase().includes(query) || c.regId.toLowerCase().includes(query));
  }, [q, captains]);

  const playerCounts = useMemo(() => ({
    total: players.length,
    pending: players.filter((p) => p.status === "pending").length,
    approved: players.filter((p) => p.status === "approved").length,
    rejected: players.filter((p) => p.status === "rejected").length,
  }), [players]);

  const captainCounts = useMemo(() => ({
    total: captains.length,
    pending: captains.filter((c) => c.status === "pending").length,
    approved: captains.filter((c) => c.status === "approved").length,
    rejected: captains.filter((c) => c.status === "rejected").length,
  }), [captains]);

  const persistPlayers = async (next, msg) => {
    const ok = await savePlayers(next);
    if (ok) { setPlayers(next); push("success", msg); } else { push("error", "Save failed. Please try again."); }
  };
  const persistCaptains = async (next, msg) => {
    const ok = await saveCaptains(next);
    if (ok) { setCaptains(next); push("success", msg); } else { push("error", "Save failed. Please try again."); }
  };

  const setPlayerStatus = (id, status) => persistPlayers(players.map((p) => (p.id === id ? { ...p, status } : p)), `Registration marked ${status}.`);
  const setCaptainStatus = (id, status) => persistCaptains(captains.map((c) => (c.id === id ? { ...c, status } : c)), `Registration marked ${status}.`);

  const saveEdit = (form) => {
    if (tab === "players") {
      persistPlayers(players.map((p) => (p.id === form.id ? { ...form } : p)), "Registration updated.");
    } else {
      persistCaptains(captains.map((c) => (c.id === form.id ? { ...form } : c)), "Registration updated.");
    }
    setEditing(null);
  };

  const doDelete = (id) => {
    if (tab === "players") persistPlayers(players.filter((p) => p.id !== id), "Registration deleted.");
    else persistCaptains(captains.filter((c) => c.id !== id), "Registration deleted.");
    setConfirmDelete(null);
  };

  const exportCSV = () => {
    let headers, rows, filename;
    if (tab === "players") {
      headers = ["Registration ID", "Player Name", "Player Username", "Jersey Number", "Status", "Registered At"];
      rows = players.map((p) => [p.regId, p.playerName, p.playerUsername, p.jerseyNumber, p.status, p.registeredAt]);
      filename = "elite-super-smash-players.csv";
    } else {
      headers = ["Registration ID", "Team Name", "Captain Username", "Retained Player Username", "Status", "Registered At"];
      rows = captains.map((c) => [c.regId, c.teamName, c.captainUsername, c.retainedUsername, c.status, c.registeredAt]);
      filename = "elite-super-smash-captains.csv";
    }
    const csv = [headers, ...rows].map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
    push("success", "Export downloaded.");
  };

  const copyText = useMemo(() => {
    if (tab === "players") {
      if (players.length === 0) return "No players registered yet.";
      return players.map((p, i) => `${i + 1}. ${p.playerName} | ${p.playerUsername} | Jersey #${p.jerseyNumber} | ${p.status.toUpperCase()} | ${p.regId}`).join("\n");
    }
    if (captains.length === 0) return "No captains registered yet.";
    return captains.map((c, i) => `${i + 1}. ${c.teamName} | Captain ${c.captainUsername} | Retained ${c.retainedUsername} | ${c.status.toUpperCase()} | ${c.regId}`).join("\n");
  }, [tab, players, captains]);

  if (!unlocked) return <AdminLogin onUnlock={() => setUnlocked(true)} />;

  const list = tab === "players" ? filteredPlayers : filteredCaptains;
  const counts = tab === "players" ? playerCounts : captainCounts;

  return (
    <div style={{ maxWidth: 1180, margin: "0 auto", padding: "48px 22px 100px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 20 }}>
        <div>
          <div className="ess-display" style={{ fontSize: 28, fontWeight: 700 }}>Admin Dashboard</div>
          <p style={{ color: C.dim, fontSize: 13.5, marginTop: 4 }}>Manage every registration for Season 2.</p>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button className="ess-btn ess-btn-ghost" style={{ padding: "11px 18px", fontSize: 13 }} onClick={() => setShowCopyData(true)}><ClipboardList size={15} /> Copy All Data</button>
          <button className="ess-btn ess-btn-ghost" style={{ padding: "11px 18px", fontSize: 13 }} onClick={exportCSV}><Download size={15} /> Export CSV</button>
        </div>
      </div>

      <div className="ess-glass" style={{ display: "inline-flex", padding: 5, borderRadius: 12, marginBottom: 22 }}>
        <div style={{ display: "flex", gap: 4 }}>
          <button
            className="ess-btn"
            style={{ padding: "10px 20px", fontSize: 12.5, background: tab === "players" ? `linear-gradient(135deg, ${C.purple}, ${C.blue})` : "transparent", color: tab === "players" ? "#05050a" : C.dim }}
            onClick={() => { setTab("players"); setQ(""); }}
          >
            Players ({players.length})
          </button>
          <button
            className="ess-btn"
            style={{ padding: "10px 20px", fontSize: 12.5, background: tab === "captains" ? `linear-gradient(135deg, ${C.purple}, ${C.blue})` : "transparent", color: tab === "captains" ? "#05050a" : C.dim }}
            onClick={() => { setTab("captains"); setQ(""); }}
          >
            Captains ({captains.length})
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 14, marginBottom: 26 }}>
        {[
          ["Total", counts.total, C.text], ["Pending", counts.pending, C.warn], ["Approved", counts.approved, C.success], ["Rejected", counts.rejected, C.danger],
        ].map(([label, val, col]) => (
          <div key={label} className="ess-glass" style={{ padding: "16px 18px" }}>
            <div style={{ fontSize: 12, color: C.dim, fontWeight: 600, textTransform: "uppercase" }}>{label}</div>
            <div className="ess-display" style={{ fontSize: 26, fontWeight: 700, color: col }}>{val}</div>
          </div>
        ))}
      </div>

      <div style={{ position: "relative", marginBottom: 22, maxWidth: 420 }}>
        <Search size={16} color={C.dim2} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
        <input className="ess-input" style={{ paddingLeft: 40 }} placeholder={tab === "players" ? "Search by player name, username, or registration ID" : "Search by team, captain, retained player, or registration ID"} value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      {list.length === 0 ? (
        <div className="ess-glass" style={{ padding: "50px 24px", textAlign: "center", color: C.dim }}>No registrations match.</div>
      ) : tab === "players" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {filteredPlayers.map((p) => (
            <div key={p.id} className="ess-glass" style={{ padding: "18px 20px", display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
              <div className="ess-display" style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg, rgba(155,107,255,0.25), rgba(55,200,255,0.25))", border: `1px solid ${C.panelBorder}`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13 }}>
                #{p.jerseyNumber || "-"}
              </div>
              <div style={{ flex: "1 1 200px", minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{p.playerName}</div>
                <div style={{ fontSize: 12.5, color: C.dim2 }}>{p.playerUsername} &nbsp;•&nbsp; {p.regId}</div>
              </div>
              <StatusBadge status={p.status} />
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {p.status !== "approved" && <button className="ess-btn ess-btn-success" style={{ padding: "9px 12px", fontSize: 11.5 }} onClick={() => setPlayerStatus(p.id, "approved")}><CheckCircle2 size={13} /> Approve</button>}
                {p.status !== "rejected" && <button className="ess-btn ess-btn-danger" style={{ padding: "9px 12px", fontSize: 11.5 }} onClick={() => setPlayerStatus(p.id, "rejected")}><XCircle size={13} /> Reject</button>}
                <button className="ess-btn ess-btn-ghost" style={{ padding: "9px 12px", fontSize: 11.5 }} onClick={() => setEditing(p)}><Pencil size={13} /> Edit</button>
                <button className="ess-btn ess-btn-ghost" style={{ padding: "9px 12px", fontSize: 11.5 }} onClick={() => setConfirmDelete(p)}><Trash2 size={13} /> Delete</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {filteredCaptains.map((c) => (
            <div key={c.id} className="ess-glass" style={{ padding: "18px 20px", display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
              <div style={{ flex: "1 1 160px", minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{c.teamName}</div>
                <div style={{ fontSize: 12.5, color: C.dim2 }}>{c.regId}</div>
              </div>
              <div style={{ flex: "1 1 160px", fontSize: 13 }}>
                <div style={{ color: C.dim2 }}>Captain</div>
                <div style={{ fontWeight: 600 }}>{c.captainUsername}</div>
              </div>
              <div style={{ flex: "1 1 160px", fontSize: 13 }}>
                <div style={{ color: C.dim2 }}>Retained Player</div>
                <div style={{ fontWeight: 600 }}>{c.retainedUsername}</div>
              </div>
              <StatusBadge status={c.status} />
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {c.status !== "approved" && <button className="ess-btn ess-btn-success" style={{ padding: "9px 12px", fontSize: 11.5 }} onClick={() => setCaptainStatus(c.id, "approved")}><CheckCircle2 size={13} /> Approve</button>}
                {c.status !== "rejected" && <button className="ess-btn ess-btn-danger" style={{ padding: "9px 12px", fontSize: 11.5 }} onClick={() => setCaptainStatus(c.id, "rejected")}><XCircle size={13} /> Reject</button>}
                <button className="ess-btn ess-btn-ghost" style={{ padding: "9px 12px", fontSize: 11.5 }} onClick={() => setEditing(c)}><Pencil size={13} /> Edit</button>
                <button className="ess-btn ess-btn-ghost" style={{ padding: "9px 12px", fontSize: 11.5 }} onClick={() => setConfirmDelete(c)}><Trash2 size={13} /> Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <EditModal
          record={editing}
          title={tab === "players" ? "Edit Player Registration" : "Edit Captain Registration"}
          fields={tab === "players"
            ? [["Player Name", "playerName"], ["Player Username", "playerUsername"], ["Jersey Number", "jerseyNumber"]]
            : [["Team Name", "teamName"], ["Captain Username", "captainUsername"], ["Retained Player Username", "retainedUsername"]]}
          onClose={() => setEditing(null)}
          onSave={saveEdit}
        />
      )}

      {showCopyData && (
        <CopyDataModal
          text={copyText}
          count={tab === "players" ? players.length : captains.length}
          title={tab === "players" ? "All Registered Players" : "All Registered Captains"}
          onClose={() => setShowCopyData(false)}
          push={push}
        />
      )}

      {confirmDelete && (
        <div className="ess-modal-backdrop" onClick={() => setConfirmDelete(null)}>
          <div className="ess-glass" style={{ maxWidth: 380, width: "100%", padding: 26, textAlign: "center" }} onClick={(e) => e.stopPropagation()}>
            <AlertTriangle size={30} color={C.danger} style={{ margin: "0 auto 12px" }} />
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>Delete this registration?</div>
            <p style={{ color: C.dim, fontSize: 13, marginBottom: 20 }}>{confirmDelete.teamName || confirmDelete.playerName} will be permanently removed. This cannot be undone.</p>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="ess-btn ess-btn-ghost" style={{ flex: 1, padding: "12px", fontSize: 13 }} onClick={() => setConfirmDelete(null)}>Cancel</button>
              <button className="ess-btn ess-btn-danger" style={{ flex: 1, padding: "12px", fontSize: 13 }} onClick={() => doDelete(confirmDelete.id)}>Delete</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  FOOTER                                                                 */
/* ---------------------------------------------------------------------- */
function Footer({ setPage }) {
  return (
    <div style={{ borderTop: `1px solid ${C.panelBorder}`, padding: "30px 22px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 14, alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <TrophyMark size={22} />
          <span style={{ fontSize: 13, color: C.dim2 }}>Elite Super Smash — Season 2</span>
        </div>
        <button onClick={() => setPage("admin")} style={{ background: "none", border: "none", color: C.dim2, fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
          <Lock size={12} /> Organizer Login
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  APP                                                                    */
/* ---------------------------------------------------------------------- */
export default function App() {
  const [page, setPage] = useState("home");
  const [players, setPlayers] = useState([]);
  const [captains, setCaptains] = useState([]);
  const [rules, setRules] = useState(DEFAULT_RULES);
  const [loading, setLoading] = useState(true);
  const { toasts, push } = useToasts();

  const refresh = useCallback(async () => {
    setLoading(true);
    const [p, c, r] = await Promise.all([loadPlayers(), loadCaptains(), loadRules()]);
    setPlayers(p);
    setCaptains(c);
    setRules(r);
    setLoading(false);
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [page]);

  return (
    <div className="ess-root ess-scrollbar">
      <GlobalStyle />
      <div className="ess-bgfx" />
      <div className="ess-grid-overlay" />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Nav page={page} setPage={setPage} />
        {page === "home" && <Home setPage={setPage} playerCount={players.length} />}
        {page === "register" && <RegisterPage players={players} setPlayers={setPlayers} captains={captains} setCaptains={setCaptains} push={push} setPage={setPage} />}
        {page === "players" && <PlayersPage players={players} loading={loading} onRefresh={refresh} />}
        {page === "rules" && <RulesPage rules={rules} />}
        {page === "contact" && <ContactPage />}
        {page === "admin" && <AdminPanel players={players} setPlayers={setPlayers} captains={captains} setCaptains={setCaptains} push={push} />}
        <Footer setPage={setPage} />
      </div>
      <ToastStack toasts={toasts} />
    </div>
  );
}
